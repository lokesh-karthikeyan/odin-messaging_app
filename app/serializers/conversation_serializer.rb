class ConversationSerializer < BaseSerializer
  attributes :id, :name, :conversation_type

  has_many :users, serializer: UserSerializer
end
