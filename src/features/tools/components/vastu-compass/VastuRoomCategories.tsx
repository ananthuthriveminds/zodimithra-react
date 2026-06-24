import React from 'react';
import type { RoomConfig } from './VastuCompassConfig';
import { useTranslation } from 'react-i18next';

interface VastuRoomCategoriesProps {
    roomsConfig: Record<string, RoomConfig>;
    selectedRoomId: string;
    onSelectRoom: (id: string) => void;
}

export default function VastuRoomCategories({ roomsConfig, selectedRoomId, onSelectRoom }: VastuRoomCategoriesProps) {
    const { t } = useTranslation();

    return (
        <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-8 pb-1 pt-6" style={{ scrollbarWidth: "none" }}>
            {Object.values(roomsConfig).map((room) => {
                const isSelected = selectedRoomId === room.id;
                const label = t(`tools.vastuRooms.${room.id}`, { defaultValue: room.label });
                return (
                    <div
                        key={room.id}
                        onClick={() => onSelectRoom(room.id)}
                        className={`px-4 font-body py-2 border border-[#2D126B] rounded-4xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${isSelected
                            ? 'bg-[#2D126B] text-white'
                            : 'bg-white text-[#2D126B]'
                            }`}
                    >
                        {/* <span className="text-sm">{room.icon}</span> */}
                        {label}
                    </div>
                );
            })}
        </div>
    );
}
