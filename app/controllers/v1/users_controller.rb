class V1::UsersController < InertiaController
  def index
    user = Current.user
    users = User.available_for_friendship(user)

    render inertia: "v1/users/Index/Index", props: {
      users: UserSerializer.render(users)
    }
  end

  def friends
    friends = Current.user.friends
      .includes(:profile)

    render inertia: "v1/users/Friends/Friends", props: {
      friends: UserSerializer.render(friends)
    }
  end

  def sent_requests
    accounts = User.sent_requests_for(Current.user)
      .includes(:profile)

    render inertia: "v1/users/SentRequests/SentRequests", props: {
      accounts: UserSerializer.render(accounts),
      requests: FriendRequestSerializer.render(Current.user.friend_requests)
    }
  end

  def received_requests
    accounts = User.received_requests_for(Current.user)
      .includes(:profile)

    render inertia: "v1/users/ReceivedRequests/ReceivedRequests", props: {
      accounts: UserSerializer.render(accounts)
    }
  end
end
