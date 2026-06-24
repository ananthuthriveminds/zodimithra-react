import { ChevronLeft, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ChatRoomHeaderProps {
    name: string;
    subtitle: string;
    isOnline?: boolean;
}

export default function ChatRoomHeader({ name, subtitle, isOnline }: ChatRoomHeaderProps) {
    const navigate = useNavigate();

    return (
        <header className="flex justify-between items-center p-4 bg-white z-10 fixed top-0 right-0 left-0">
            <div className="flex items-center">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center justify-center p-2 rounded-full"
                >
                    <ChevronLeft size={28} className="text-[#D1197E]" />
                </button>

                <div className="flex items-center gap-3 ml-1">
                    <div className="relative">
                        <div className="w-10 h-10 bg-[#d1d5db] rounded-xl s flex items-center justify-center shadow-sm">
                            <span className="opacity-0">42</span>
                        </div>
                        {isOnline && (
                            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#21C55D] border-2 border-[#F5ECE4] rounded-full translate-x-0.5 translate-y-0.5"></div>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[16px] font-bold text-[#0A0A0A] font-header">{name}</span>
                        <span className="text-[11px] text-[#A29489] font-header">{subtitle}</span>
                    </div>
                </div>
            </div>

            <button className="flex items-center justify-center p-3 mr-2 rounded-full hover:bg-black/5 transition-colors">
                <Phone size={22} className="text-[#2D126B]" />
            </button>
        </header>
    );
}
