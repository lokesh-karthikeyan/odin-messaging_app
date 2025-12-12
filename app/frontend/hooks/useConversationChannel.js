import { useEffect } from "react";
import cable from "../utils/cable";

const useConversationChannel = (conversationId, onReceived) => {
  useEffect(() => {
    if (!conversationId) return;

    const subscription = cable.subscriptions.create(
      { channel: "ConversationChannel", id: conversationId },
      {
        received(data) { onReceived(data) }
      }
    );

    return () => {
      cable.subscriptions.remove(subscription);
    }
  }, [conversationId])
}

export default useConversationChannel;
