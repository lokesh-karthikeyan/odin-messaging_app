class V1::FriendRequestsController < InertiaController
  def add
    sender   = Current.user
    receiver = User.find(params[:receiver_id])
    page   = "v1/users/Index/Index"

    unless sender && receiver
      errors = { sender: "Unable to find Sender" } if sender.blank?
      errors = { receiver: "Unable to find Receiver" } if receiver.blank?
      return inertia_response(props: { errors: errors }, page: page, status: :unprocessable_entity)
    end

    friend_request = FriendRequest.new(sender: sender, receiver: receiver, status: 0)

    if friend_request.save
      flash = { success: "Friend request sent!" }
      return inertia_response(props: { flash: flash }, page: page, status: :ok)
    else
      errors = friend_request.errors.full_messages
      return inertia_response(props: { errors: errors }, page: page, status: :unprocessable_entity)
    end
  end

  def accept
    sender   = User.find(params[:id])
    receiver = Current.user
    page     = "v1/users/ReceivedRequests/ReceivedRequests"

    unless sender && receiver
      errors = { sender: "Unable to find Sender" } if sender.blank?
      errors = { receiver: "Unable to find Receiver" } if receiver.blank?
      return inertia_response(props: { errors: errors }, page: page, status: :unprocessable_entity)
    end

    friend_request = FriendRequest.find_by(sender: sender, receiver: receiver, status: 0)

    if friend_request&.update(status: 1)
      Friendship.create_between(sender, receiver)

      flash = { success: "Friend Request accepted!" }
      return inertia_response(props: { flash: flash }, page: page, status: :ok)
    else
      errors = friend_request ? friend_request.errors.full_messages : ["Friend request not found"]
      return inertia_response(props: { errors: errors }, page: page, status: :unprocessable_entity)
    end
  end

  def reject
    sender   = User.find(params[:id])
    receiver = Current.user
    page     = "v1/users/ReceivedRequests/ReceivedRequests"

    unless sender && receiver
      errors = { sender: "Unable to find Sender" } if sender.blank?
      errors = { receiver: "Unable to find Receiver" } if receiver.blank?
      return inertia_response(props: { errors: errors }, page: page, status: :unprocessable_entity)
    end

    friend_request = FriendRequest.find_by(sender: sender, receiver: receiver, status: 0)

    if friend_request&.update(status: 2)
      flash = { success: "Friend Request rejected!" }
      return inertia_response(props: { flash: flash }, page: page, status: :ok)
    else
      errors = friend_request ? friend_request.errors.full_messages : ["Friend request not found"]
      return inertia_response(props: { errors: errors }, page: page, status: :unprocessable_entity)
    end
  end

  private

  def inertia_response(props: props, page: page, status: status)
    render inertia: page, props: props, status: status
  end
end
