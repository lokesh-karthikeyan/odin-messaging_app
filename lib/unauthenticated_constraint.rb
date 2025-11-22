class UnauthenticatedConstraint
  def matches?(request)
    user_id = request.session[:user_id]
    user_id.blank?
  end
end
