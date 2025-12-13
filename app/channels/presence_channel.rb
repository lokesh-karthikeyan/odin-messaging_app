class PresenceChannel < ApplicationCable::Channel
  def subscribed
    stream_from "presence_channel"

    Rails.cache.increment("user:#{current_user.id}:connections", 1, raw: true)
    ActionCable.server.broadcast("presence_channel", { user_id: current_user.id, online: true })
  end

  def unsubscribed
    remaining = Rails.cache.decrement("user:#{current_user.id}:connections", 1, raw: true)

    if remaining <= 0
      Rails.cache.delete("user:#{current_user.id}:connections")
      ActionCable.server.broadcast("presence_channel", { user_id: current_user.id, online: false })
    end
  end
end
