class User < ApplicationRecord
  has_secure_password
  has_many :sessions, dependent: :destroy

  has_many :conversation_participants
  has_many :conversations, through: :conversation_participants

  has_many :messages

  has_many :identities, dependent: :destroy

  has_many :friend_requests, foreign_key: :sender_id, dependent: :destroy
  has_many :received_requests, class_name: "FriendRequest", foreign_key: :receiver_id, dependent: :destroy

  has_many :friendships, dependent: :destroy
  has_many :friends, through: :friendships

  has_one  :profile, dependent: :destroy

  normalizes :email_address, with: ->(e) { e.strip.downcase }

  validates :full_name, presence: true
  validates :email_address, presence: true, uniqueness: true

  after_create :create_user_profile

  scope :excluding_current_user, ->(user) {
    where.not(id: user.id) if user.present?
  }
  scope :excluding_friends, ->(user) {
    where.not(id: user.friends.select(:id)) if user.present?
  }
  scope :excluding_sent_requests, ->(user) {
    where.not(id: user.friend_requests.select(:receiver_id)) if user.present?
  }
  scope :excluding_received_requests, ->(user) {
    where.not(id: user.received_requests.select(:sender_id)) if user.present?
  }

  def self.available_for_friendship(user)
    excluding_current_user(user)
      .excluding_friends(user)
      .excluding_sent_requests(user)
      .excluding_received_requests(user)
      .includes(:profile)
      .order(:full_name)
  end

  def self.sent_requests_for(user)
    where(id: user.friend_requests.select(:receiver_id)) if user.present?
  end

  def self.received_requests_for(user)
    where(id: user.received_requests.pending.select(:sender_id)) if user.present?
  end

  def online?
    Rails.cache.read("user:#{id}:connections").to_i > 0
  end

  private

  def create_user_profile
    build_profile.save
  end
end
