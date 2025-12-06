class FriendRequestSerializer < BaseSerializer
  attributes :id, :status, :can_request_in, :receiver_id
end
