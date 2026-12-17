import { useEffect, useRef, useState } from 'react';
import { listenToChats, listenToMessages, getOlderMessages } from '@/services';

//conversation list
export const useChat = () => {
  const [chats, setChats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    let unsubscribe: (() => void) | undefined;

    try {
      unsubscribe = listenToChats(
        data => {
          setChats(data);
          setLoading(false);
        },
        error => {
          setError(error.message);
          setLoading(false);
        }
      );
    } catch (error: any) {
      setError(error.message);
      setLoading(false);
    }

    return () => unsubscribe?.();
  }, []);

  return { chats, loading, error };
};

// Chat messages
export const useChatMessages = (chatId: string) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState('');
  const [oldestDocument, setOldestDocument] = useState<any>(null);

  // Tracks whether the first messages snapshot has arrived
  const initialPageReceived = useRef(false);

  useEffect(() => {
    setMessages([]);
    setLoading(true);
    setLoadingOlder(false);
    setHasMore(true);
    setError('');
    setOldestDocument(null);
    initialPageReceived.current = false;

    if (!chatId) {
      setLoading(false);
      setError('Chat ID is missing');
      return;
    }

    let unsubscribe: (() => void) | undefined;

    try {
      unsubscribe = listenToMessages(chatId,(newMessages, firstDocument, hasInitialPage) => {
          // Add new messages without removing older messages
          setMessages((previous: any[]) => {
            const combined = new Map();
            previous.forEach(message => {combined.set(message.id, message)});
            newMessages.forEach(message => {combined.set(message.id, message)});

            return Array.from(combined.values()).sort((a: any, b: any) => {
                const timeA = a.timestamp?.toDate?.()?.getTime() || 0;
                const timeB = b.timestamp?.toDate?.()?.getTime() || 0;
                return timeA - timeB;
              }
            );
          });

          // Save the first message document as pagination cursor
          setOldestDocument((current: any) => { return current || firstDocument});

          // Set hasMore only when the first snapshot arrives
          if (!initialPageReceived.current) {
            setHasMore(hasInitialPage);
            initialPageReceived.current = true;
          }

          setLoading(false);
          setError('');
        },
        error => {
          setError(error.message);
          setLoading(false);
        }
      );
    } catch (error: any) {
      setError(error.message);
      setLoading(false);
    }

    return () => unsubscribe?.();
  }, [chatId]);

  // Load previous 20 messages
  const loadOlder = async () => {
    if (loadingOlder || !hasMore ||!oldestDocument || !chatId) {
      return;
    }

    try {
      setLoadingOlder(true);
      setError('');

      const result = await getOlderMessages(chatId,oldestDocument);

      if (result.messages.length === 0) {
        setHasMore(false);
        return;
      }

      // Add older messages to the existing messages
      setMessages((previous: any[]) => {
        const combined = new Map();
        [...result.messages, ...previous].forEach(message => {
          combined.set(message.id, message);
        });

        return Array.from(combined.values()).sort((a: any, b: any) => {
            const timeA = a.timestamp?.toDate?.()?.getTime() || 0;
            const timeB = b.timestamp?.toDate?.()?.getTime() || 0;
            return timeA - timeB;
          }
        );
      });

      // Update cursor for the next older page
      setOldestDocument(result.oldestDocument);

      if (result.messages.length < 20) {
        setHasMore(false);
      }
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoadingOlder(false);
    }
  };

  return {
    messages,
    loading,
    loadingOlder,
    hasMore,
    error,
    loadOlder,
  };
};
