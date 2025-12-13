import { useEffect, useState } from "react";
import consumer from '../utils/cable';

export default function usePresenceChannel(userId) {
  const [online, setOnline] = useState(false);

  useEffect(() => {
    const subscription = consumer.subscriptions.create("PresenceChannel", {
      received(data) {
        if (data.user_id === userId) {
          setOnline(data.online);
        }
      }
    });

    return () => {
      consumer.subscriptions.remove(subscription);
    };
  }, [userId]);

  return online;
}
