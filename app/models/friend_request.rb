class FriendRequest < ApplicationRecord
  belongs_to :sender, class_name: "User"
  belongs_to :receiver, class_name: "User"

  enum :status, { pending: 0, accepted: 1, rejected: 2 }

  validates :sender, presence: true
  validates :receiver, presence: true
  validates :status, presence: true
  validates :receiver, uniqueness: { scope: :sender, message: "already requested" }
  validate :sender_and_receiver_cannot_be_same

  after_initialize :set_default_status, if: :new_record?
  after_update :cleanup_opposite_request, if: -> { accepted? || rejected? }

  def can_request?
    return true unless rejected?
    updated_at <= 10.days.ago
  end

  def can_request_in
    return 0 unless rejected?

    days_passed = (Time.current.to_date - updated_at.to_date).to_i
    remaining   = 10 - days_passed

    remaining.positive? ? remaining : 0
  end

  private

  def set_default_status
    self.status ||= :pending
  end

  def sender_and_receiver_cannot_be_same
    errors.add(:receiver, "cannot be the same as sender") if sender_id == receiver_id
  end

  def cleanup_opposite_request
    opposite = FriendRequest.find_by(sender_id: receiver_id, receiver_id: sender_id)
    opposite&.destroy
  end
end
