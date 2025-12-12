class ConversationSerializer < BaseSerializer
  attributes :id, :name, :conversation_type, :group_image_url

  has_many :users, serializer: UserSerializer

  attribute :last_message do
    conversation.messages.last&.body
  end

  attribute :last_message_time do
    conversation.messages.last&.created_at
  end

  attribute :last_message_sender_id do
    conversation.messages.last&.user_id
  end

  attribute :last_message_sender_name do
    conversation.messages.last&.user&.full_name
  end

  attribute :display_name do
    conversation.group_chat? ? conversation.name : nil
  end

  attribute :other_user do
    if conversation.direct?
      other_user = conversation.users.where.not(id: Current.user.id).first
      other_user && UserSerializer.one(other_user)
    else
      nil
    end
  end
end
