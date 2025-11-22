Rails.application.routes.draw do
  scope module: :v1 do
    get "accounts/sign_in", as: :new_session
    get "accounts/sign_up", as: :new_registration
  end

  constraints UnauthenticatedConstraint.new do
    root "v1/accounts#sign_in", as: :unauthenticated_root
  end

  resource :session, only: [:create, :destroy]
  resources :passwords, param: :token

  # Redirect to localhost from 127.0.0.1 to use same IP address with Vite server
  constraints(host: "127.0.0.1") do
    get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
  end

  get "up" => "rails/health#show", as: :rails_health_check
end
