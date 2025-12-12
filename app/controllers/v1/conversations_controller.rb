class V1::ConversationsController < InertiaController
  def friends
    friends = Current.user.friends
      .includes(:profile)

    render inertia: "v1/conversations/Friends/Friends", props: {
      friends: UserSerializer.render(friends)
    }
  end

  def direct
    conversations = Current.user.conversations.direct.includes(:users, :messages)

    render inertia: "v1/conversations/Direct/Direct", props: {
      conversations: ConversationSerializer.render(conversations)
    }
  end

  def group
    conversations = Current.user.conversations.group_chat.includes(:users, :messages)
    friends = Current.user.friends
      .includes(:profile)

    render inertia: "v1/conversations/Group/Group", props: {
      conversations: ConversationSerializer.render(conversations),
      friends: UserSerializer.render(friends)
    }
  end

  def create_group
    conversation = Conversation.new(
      name: params[:name],
      conversation_type: :group_chat
    )
    conversation.users << Current.user
    conversation.users << User.where(id: params[:participants])

    conversations = Current.user.conversations.group_chat.includes(:users, :messages)
    friends = Current.user.friends
      .includes(:profile)

    if conversation.save
      redirect_to conversation_path(conversation.id)
    else
      render inertia: "v1/conversations/Group/Group", props: {
        errors: conversation.errors.full_messages,
        conversations: ConversationSerializer.render(conversations),
        friends: UserSerializer.render(friends)
      }
    end
  end

  def create_direct
    friend = User.find(params[:friend_id])
    conversation = Current.user.conversations.direct
      .joins(:users)
      .where(users: { id: friend.id })
      .first_or_initialize

    if conversation.new_record?
      conversation.conversation_type = :direct
      conversation.users << Current.user
      conversation.users << friend
      conversation.save!
    end

    if conversation.persisted?
      redirect_to conversation_path(conversation.id)
    else
      friends = Current.user.friends
        .includes(:profile)

      render inertia: "v1/conversations/Friends/Friends", props: {
        friends: UserSerializer.render(friends)
      }
    end
  end

  def show
    conversation = Current.user.conversations
      .includes(:users, :messages)
      .find(params[:id])

    conversation_messages = conversation.messages.order(:created_at)

    friends = Current.user.friends
      .includes(:profile)

    render inertia: "v1/conversations/Show/Show",
      props: {
        conversation: ConversationSerializer.render(conversation),
        messages: MessageSerializer.render(conversation_messages),
        friends: UserSerializer.render(friends)
      }
  end
end
