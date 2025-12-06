class Profile < ApplicationRecord
  belongs_to :user

  before_create :set_defaults

  def image_url
    avatar = Monogram.new(name: user.full_name, shape: 'rounded')
    avatar.data_url
  end

  private

  def set_defaults
    self.bio ||= "Hey there! I'm using Odin Messenger 🚀"
  end
end
