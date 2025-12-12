class MessageSerializer < BaseSerializer
  attributes :id, :body, :image_urls

  belongs_to :user, serializer: UserSerializer
end
