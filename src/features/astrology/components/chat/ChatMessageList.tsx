import { useState, useEffect, useRef } from 'react';
import { useGetMessagesQuery, useSendMessageMutation, useMarkMessagesReadMutation } from '@/store/chat/api/chat-api';
import { useChatSocket } from '@/hooks/useChatSocket';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { Send } from 'lucide-react';
import { GlobalLoader } from '@/components/common/GlobalLoader';

interface ChatMessageListProps {
    conversationId: number;
}

export default function ChatMessageList({ conversationId }: ChatMessageListProps) {
    const [messageText, setMessageText] = useState('');
    const { data: messages, isLoading } = useGetMessagesQuery(conversationId);
    const [sendMessage] = useSendMessageMutation();
    const [markAsRead] = useMarkMessagesReadMutation();
    const currentUser = useSelector((state: RootState) => state.auth.user);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Pre-fill from Muhurth Finder if available
    useEffect(() => {
        const prefill = sessionStorage.getItem('muhurth_prefill');
        if (prefill) {
            setMessageText(prefill);
            sessionStorage.removeItem('muhurth_prefill');
        }
    }, []);

    // Subscribe to real-time updates
    useChatSocket(conversationId);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    // Mark as read on mount/update
    useEffect(() => {
        if (conversationId) {
            markAsRead(conversationId);
        }
    }, [conversationId, messages?.length, markAsRead]);

    const handleSend = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!messageText.trim()) return;

        const text = messageText;
        setMessageText('');
        try {
            await sendMessage({ conversationId, message: text }).unwrap();
        } catch (err) {
            console.error('Failed to send message:', err);
            setMessageText(text); // Restore on failure
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-100">
                <GlobalLoader fullScreen={false} />
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full relative">
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-5 py-6 gap-6 flex flex-col pb-32 no-scrollbar"
            >
                {messages?.map((msg) => {
                    const isSender = msg.sender_id === currentUser?.id;
                    const time = new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                    return (
                        <div key={msg.id} className="flex flex-col">
                            <div className={`flex ${isSender ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`px-4 py-3 rounded-t-md bg-white max-w-[85%] ${isSender
                                        ? 'rounded-bl-md'
                                        : 'rounded-br-md'
                                        }`}
                                >
                                    <p className="leading-5 font-header text-sm text-[#0A0A0A]">{msg.message}</p>
                                </div>
                            </div>
                            <div className={`mt-1.5 ${isSender ? 'text-right' : 'text-left'}`}>
                                <span className="text-xs font-header text-white font-light tracking-wide">{time}</span>
                            </div>
                        </div>
                    );
                })}
                {(!messages || messages.length === 0) && (
                    <div className="flex flex-col items-center justify-center py-10 opacity-40">
                        <p className="text-sm font-light italic">No messages yet. Say hi!</p>
                    </div>
                )}
            </div>

            {/* Input container pinned to bottom */}
            <div className="fixed bottom-18 left-0 right-0 mx-4">
                <form
                    onSubmit={handleSend}
                    className="bg-white w-full flex justify-between items-center px-4 py-2 rounded-4xl max-h-20"
                >
                    <div className='w-[90%]'>
                    <input
                        type="text"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        placeholder="Type a message..."
                        className="placeholder-[#0A0A0A]/30 placeholder:text-sm font-medium text-[#0A0A0A] text-sm outline-none"
                    />
                    </div>
                    <div className='w-[10%]'>
                    <button
                        type="submit"
                        disabled={!messageText.trim()}
                        className="flex justify-center items-center w-10 h-10 bg-[#2D126B] rounded-full  disabled:bg-[#ABA0C4]"
                    >
                        <Send size={18} color='white' />
                    </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
