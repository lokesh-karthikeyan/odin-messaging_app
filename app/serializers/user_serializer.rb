class UserSerializer < BaseSerializer
  attributes :id, :full_name

  has_one :profile, serializer: ProfileSerializer
end
