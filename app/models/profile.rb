class Profile < ApplicationRecord
  include Rails.application.routes.url_helpers

  belongs_to :user

  has_one_attached :profile_picture

  validates :user, presence: true
  validates :bio, length: { maximum: 300 }
  validates :profile_picture,
            content_type: ['image/png', 'image/svg+xml', 'image/jpeg'],
            size: { less_than: 5.megabytes, message: 'is too large (max 5 MB)' },
            if: -> { profile_picture.attached? }

  before_create :set_defaults

  def image_url
    return rails_blob_path(profile_picture, only_path: true) if profile_picture.attached?

    avatar = Monogram.new(name: user.full_name, shape: 'rounded')
    avatar.data_url
  end

  private

  def set_defaults
    self.bio ||= "Hey there! I'm using Odin Messenger 🚀"
  end
end
