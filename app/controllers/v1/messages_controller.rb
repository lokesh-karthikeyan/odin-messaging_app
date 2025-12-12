class V1::MessagesController < ApplicationController
  def create
    conversation = Current.user.conversations.find(params[:conversation_id])

    message = conversation.messages.new(
      user: Current.user,
      body: params[:body],
    )

    if message_params[:images].present?
      message.images.attach(message_params[:images].values)
    end

    if message.save
      ConversationChannel.broadcast_to(
        conversation,
        MessageSerializer.render(message)
      )

      redirect_to conversation_path(conversation.id)
    else
      redirect_back fallback_location: conversation_path(conversation.id),
        inertia: { errors: message.errors.full_messages }
    end
  end

  private

  def message_params
    params.permit(:body, images: {})
  end
end
