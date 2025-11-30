class V1::AuthController < InertiaController
  allow_unauthenticated_access only: %i[start callback google]
  skip_before_action :verify_authenticity_token, only: [:google]

  def start
    redirect_to google_oauth_url, allow_other_host: true
  end

  def callback
    render inertia: "v1/auths/Callback", props: {
      code: params[:code]
    }
  end

  def google
    begin
      token_response = exchange_code_for_tokens(params[:code])

      jwt    = verify_id_token(token_response["id_token"])
      claims = extract_claims(jwt)

      user = find_or_create_user(claims)
      link_identity(user, claims, jwt)

      start_new_session_for(user)

      render json: { success: true, redirect: after_authentication_url }
    rescue => e
      handle_failure(e)
    end
  end

  private

  def google_oauth_url
    params = {
      client_id: ENV["GOOGLE_CLIENT_ID"],
      redirect_uri: ENV["GOOGLE_REDIRECT_URI"],
      response_type: "code",
      scope: "openid profile email",
      access_type: "offline",
      prompt: "consent"
    }

    "https://accounts.google.com/o/oauth2/v2/auth?#{params.to_query}"
  end

  def exchange_code_for_tokens(code)
    uri = URI("https://oauth2.googleapis.com/token")

    res = Net::HTTP.post_form(uri, {
      code: code,
      client_id: ENV["GOOGLE_CLIENT_ID"],
      client_secret: ENV["GOOGLE_CLIENT_SECRET"],
      redirect_uri: ENV["GOOGLE_REDIRECT_URI"],
      grant_type: "authorization_code"
    })

    raise "Token exchange failed: #{res.body}" unless res.is_a?(Net::HTTPSuccess)
    JSON.parse(res.body)
  end

  def verify_id_token(id_token)
    config = OpenIDConnect::Discovery::Provider::Config.discover!("https://accounts.google.com")
    jwt    = JSON::JWT.decode(id_token, config.jwks)
    jwt.verify!(config.jwks)
    jwt
  end

  def extract_claims(jwt)
    {
      email: jwt[:email],
      name:  jwt[:name],
      sub:   jwt[:sub]
    }
  end

  def find_or_create_user(claims)
    User.find_or_create_by!(email_address: claims[:email]) do |u|
      u.full_name = claims[:name]
      u.password_digest = BCrypt::Password.create(SecureRandom.hex(16))
    end
  end

  def link_identity(user, claims, jwt)
    Identity.find_or_create_by!(provider: "google", uid: claims[:sub], user: user) do |identity|
      identity.data = jwt
    end
  end

  def handle_failure(error)
    Rails.logger.error("Google sign-in failed: #{error.message}")
    redirect_to sign_up_path
  end
end
