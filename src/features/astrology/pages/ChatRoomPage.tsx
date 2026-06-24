import { useEffect } from 'react';
import ChatRoomHeader from '../components/chat/ChatRoomHeader';
import ChatMessageList from '../components/chat/ChatMessageList';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetConversationsQuery } from '@/store/chat/api/chat-api';
import { useNativeApp } from '@/context/NativeAppContext';
import ChatBg from '@/assets/common/chat-bg.jpg';

export default function ChatRoomPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { id } = useParams();
    const navigate = useNavigate();
    const conversationId = Number(id);
    const { data: conversations } = useGetConversationsQuery();
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

    useEffect(() => {
        if (showPayments === false) {
            navigate('/home', { replace: true });
        }
    }, [showPayments, navigate]);

    // Find the specific conversation to get header details
    const chatDetails = conversations?.find(c => c.id === conversationId);

    if (showPayments === false) return null;
    if (!conversationId) return null;

    return (
        <div className='min-h-[92.5vh] pt-20'
            style={{
                    backgroundImage: `url(${ChatBg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    // height: "100vh",
                }}>
            <ChatRoomHeader
                name={chatDetails?.other_user.name ?? ""}
                subtitle="Astrology Consultation"
                isOnline={false} // Status can be added later via presence
            />
            <main className="flex-1">
                <ChatMessageList conversationId={conversationId} />
            </main>
        </div>
    );
}
