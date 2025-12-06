class Friendship < ApplicationRecord
  belongs_to :user
  belongs_to :friend, class_name: "User"

  validates :user, presence: true, uniqueness: { scope: :friend }
  validates :friend, presence: true

  def self.create_between(user, friend)
    begin
      transaction do
        create!(user: user, friend: friend)
        create!(user: friend, friend: user)
      end
    rescue ActiveRecord::RecordInvalid => e
      Rails.logger.error("Friendship creation failed: #{e.message}")
    end
  end
end
