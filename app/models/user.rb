class User < ApplicationRecord
  has_secure_password
  has_many :sessions, dependent: :destroy
  has_many :conversation_participants
  has_many :conversations, through: :conversation_participants
  has_many :messages

  normalizes :email_address, with: ->(e) { e.strip.downcase }

  validates :full_name, presence: true
  validates :email_address, presence: true, uniqueness: true
end
