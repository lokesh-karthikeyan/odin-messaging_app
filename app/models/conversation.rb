class Conversation < ApplicationRecord
  has_many :conversation_participants
  has_many :users, through: :conversation_participants
  has_many :messages

  enum :conversation_type, { direct: 0, group_chat: 1 }

  scope :direct, -> { where(conversation_type: :direct) }
  scope :group_chat,  -> { where(conversation_type: :group_chat) }

  validates :conversation_type, presence: true
  validates :name, presence: true, if: -> { group_chat? }
  validate :unique_direct_conversation, if: -> { direct? }

  def group_image_url
    return nil unless group_chat?

    avatar = Monogram.new(name: name, shape: 'rounded')
    avatar.data_url
  end

  private

  def unique_direct_conversation
    if users.size == 2
      existing = Conversation.direct
        .joins(:conversation_participants)
        .where(conversation_participants: { user_id: users.pluck(:id) })
        .where.not(id: id)
        .distinct

      if existing.exists?
        errors.add(:base, "Direct conversation between these users already exists")
      end
    end
  end
end
