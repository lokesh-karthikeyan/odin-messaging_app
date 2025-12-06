class V1::FriendshipsController < InertiaController
  def unfriend
    user   = Current.user
    friend = User.find(params[:id])
    page   = "v1/users/Friends/Friends"

    unless user && friend
      errors = { user: "Unable to find Sender" } if sender.blank?
      errors = { friend: "Unable to find Receiver" } if receiver.blank?
      return inertia_response(props: { errors: errors }, page: page, status: :unprocessable_entity)
    end

    begin
      Friendship.transaction do
        Friendship.where(user: user, friend: friend).destroy_all
        Friendship.where(user: friend, friend: user).destroy_all

        FriendRequest.where(sender: user, receiver: friend).destroy_all
        FriendRequest.where(sender: friend, receiver: user).destroy_all
      end

      flash = { success: "Unfriended successfully!" }
      inertia_response(props: { flash: flash }, page: page, status: :ok)
    rescue => e
      errors = { unfriend: "Unfriend failed: #{e.message}" }
      inertia_response(props: { errors: errors }, page: page, status: :unprocessable_entity)
    end
  end

  private

  def inertia_response(props: props, page: page, status: status)
    render inertia: page, props: props, status: status
  end
end
