class Message < ApplicationRecord
  belongs_to :conversation
  belongs_to :user

  has_many_attached :images

  validates :body, presence: true

  def image_urls
    images.map { |img| Rails.application.routes.url_helpers.url_for(img) }
  end
end
