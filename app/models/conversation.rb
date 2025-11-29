class Conversation < ApplicationRecord
  has_many :conversation_participants
  has_many :users, through: :conversation_participants
  has_many :messages

  enum conversation_type: { direct: 0, group: 1 }
end
