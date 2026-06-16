import { useTranslation } from 'react-i18next';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface DhyanaPlayerProps {
    isPlaying: boolean;
    isMuted: boolean;
    progress: number;
    onToggle: () => void;
    onMuteToggle: () => void;
    onSeek: (value: number) => void;
}


export default function DhyanaPlayer({ isPlaying, isMuted, progress, onToggle, onMuteToggle, onSeek }: DhyanaPlayerProps) {
    const { t } = useTranslation();
    return (
        <div className="w-full px-5 pt-10 pb-8 flex flex-col items-center gap-6">
            <div className="w-full flex items-center gap-3">
                <button onClick={onMuteToggle} className="shrink-0">
                    {isMuted
                        ? <VolumeX size={20} className="text-[#0A0A0A]" strokeWidth={1.5} />
                        : <Volume2 size={20} className="text-[#0A0A0A]" strokeWidth={1.5} />
                    }
                </button>
                <div className="relative flex-1 flex items-center h-4">
                    <input
                        type="range"
                        min={0}
                        max={100}
                        value={progress}
                        onChange={(e) => onSeek(Number(e.target.value))}
                        className="w-full appearance-none h-2 rounded-full outline-none cursor-pointer
                            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 
                            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#ececec] 
                            [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-[#0A0A0A] [&::-webkit-slider-thumb]:cursor-pointer
                            [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full 
                            [&::-moz-range-thumb]:bg-[#ececec] [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-[#0A0A0A] [&::-moz-range-thumb]:cursor-pointer"
                        style={{
                            background: `linear-gradient(to right, #D1197E ${progress}%, #0A0A0A ${progress}%)`
                        }}
                    />
                </div>
                <span className="text-xs font-header font-medium text-[#D1197E] shrink-0 w-8 text-right">{progress}%</span>
            </div>

            <div className="flex flex-col items-center gap-2">
                <button
                    onClick={onToggle}
                    className="w-20 h-20 rounded-full bg-white card-shadow flex items-center justify-center"
                >
                    {isPlaying ? (
                        <Pause size={32} className="text-[#0A0A0A]" fill="#0A0A0A" strokeWidth={0} />
                    ) : (
                        <Play size={32} className="text-[#0A0A0A] ml-1" fill="#0A0A0A" strokeWidth={0} />
                    )}
                </button>
                <p className="text-xs text-[#0A0A0A] font-header font-light text-center">
                    {t('dhyana.messages.tapToBegin')}
                </p>
            </div>
        </div>
    );
}
