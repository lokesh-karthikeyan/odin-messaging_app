class CreateConversations < ActiveRecord::Migration[8.1]
  def change
    create_table :conversations do |t|
      t.integer :conversation_type, default: 0, null: false

      t.timestamps
    end
  end
end
