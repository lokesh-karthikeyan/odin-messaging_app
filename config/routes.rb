Rails.application.routes.draw do
  scope module: :v1 do
    get "conversations/direct"
    get "conversations/group",          to: "conversations#group",         as: :group_conversation
    get "conversations/friends",        to: "conversations#friends",       as: :conversation_friends
    post "conversations/create_group",  to: "conversations#create_group",  as: :create_group_chat
    post "conversations/create_direct", to: "conversations#create_direct", as: :create_direct_chat

    resources :conversations, only: [:show] do
      resources :messages, only: [:create]
    end

    get "people/index",                 to: "users#index",                 as: :all_people
    get "people/friends",               to: "users#friends",               as: :friends
    get "people/sent_requests",         to: "users#sent_requests",         as: :sent_requests
    get "people/received_requests",     to: "users#received_requests",     as: :received_requests
    get "profile_settings",             to: "users#edit",                  as: :profile_settings
    post "profile_update",              to: "users#update",                as: :profile_update

    post "friend_requests/add",         to: "friend_requests#add",         as: :add_friend
    post "friend_requests/accept",      to: "friend_requests#accept",      as: :accept_request
    post "friend_requests/reject",      to: "friend_requests#reject",      as: :reject_request

    delete "friendships/:id/unfriend",  to: "friendships#unfriend",        as: :unfriend

    root to: "conversations#direct"
  end
  scope module: :v1 do
    get "accounts/sign_in", as: :sign_in
    get "accounts/sign_up", as: :sign_up
    post "accounts",        to: "accounts#create", as: :accounts
    get "auth/callback",    as: :callback
    post "auth/google",     as: :google_auth
    get  "auth/google",     to: "auth#start",    as: :google_start
  end

  resource :session, only: [:create, :destroy]
  resources :passwords, param: :token

  # Redirect to localhost from 127.0.0.1 to use same IP address with Vite server
  constraints(host: "127.0.0.1") do
    get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
  end

  get "up" => "rails/health#show", as: :rails_health_check
end
