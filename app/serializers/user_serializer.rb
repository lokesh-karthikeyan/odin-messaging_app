class UserSerializer < BaseSerializer
  attributes :id, :full_name, :online?

  has_one :profile, serializer: ProfileSerializer
end
