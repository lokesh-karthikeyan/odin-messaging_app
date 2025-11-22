class AuthenticatedConstraint
  def matches?(request)
    user_id = request.session[:user_id]
    user_id.present?
  end
end
