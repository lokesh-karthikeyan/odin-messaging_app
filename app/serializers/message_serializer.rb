class MessageSerializer < BaseSerializer
  attributes :id, :body, :image_urls, :created_at

  belongs_to :user, serializer: UserSerializer
end
