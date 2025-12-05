class V1::AccountsController < InertiaController
  allow_unauthenticated_access only: %i[ sign_in sign_up create ]
  before_action :resume_session
  before_action :redirect_if_authenticated, only: %i[ sign_in sign_up ]

  def sign_in
    render inertia: "v1/accounts/SignIn/SignIn"
  end

  def sign_up
    render inertia: "v1/accounts/SignUp/SignUp"
  end

  def create
    user = User.new(account_params)

    if user.save
      start_new_session_for(user)
      redirect_to after_authentication_url
    else
      redirect_to sign_up_path, inertia: { errors: user.errors.messages }
    end
  end

  private

  def redirect_if_authenticated
    redirect_to after_authentication_url if current_user.present?
  end

  def account_params = params.permit(:full_name, :email_address, :password, :confirm_password)
end
