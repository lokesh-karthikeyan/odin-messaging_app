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

  def edit
    user = Current.user

    render inertia: "v1/users/Edit/Edit", props: {
      user: UserSerializer.render(user)
    }
  end

  def update
    user = Current.user

    user.update(full_name: user_profile_params[:full_name]) if user.full_name != user_profile_params[:full_name]

    profile_attrs = user_profile_params.slice(:bio, :profile_picture)
    changes = profile_attrs.select do |key, value|
      if key.to_s == "profile_picture"
        value.present?
      else
        user.profile.send(key) != value
      end
    end

    if changes.present? && !user.profile.update(changes)
      return render inertia: "v1/users/Edit/Edit",
                    props: { user: UserSerializer.render(user), errors: user.profile.errors.to_hash(true) },
                    status: :unprocessable_entity
    end

    render inertia: "v1/users/Edit/Edit", props: {
      user: UserSerializer.render(user)
    }
  end

  private

  def user_profile_params
    params.permit(:full_name, :bio, :profile_picture)
  end
end
