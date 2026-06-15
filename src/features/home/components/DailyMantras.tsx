import Ohm from '@/assets/home/ohm.png';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { useGetDailyMantraQuery } from '@/store/home/api/home-api';
import { Pause, Play, Repeat2, Shuffle, SkipBack, SkipForward } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function DailyMantras() {
    const { t } = useTranslation();
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const prevMantraIdRef = useRef<number | string | null>(null);
    const navigate = useNavigate();

    const {
        data: mantraResponse,
        isLoading,
        isError,
    } = useGetDailyMantraQuery();

    const mantra = mantraResponse?.data;

    // Stable play/pause handler
    const handlePlayPause = useCallback(() => {
        const audio = audioRef.current;
        if (!audio || !mantra?.audio_url) return;

        if (isPlaying) {
            audio.pause();
        } else {
            // ✅ Read from audio.currentTime directly — state may lag on mobile
            audio.play().catch(err => console.error("Playback failed:", err));
        }
        setIsPlaying(!isPlaying);
    }, [isPlaying, mantra?.audio_url]);

    const formatTime = (time: number) => {
        if (isNaN(time)) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    // Update progress as audio plays
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateProgress = () => {
            if (!isDragging) {
                setCurrentTime(audio.currentTime);
            }
            if (audio.duration && !isNaN(audio.duration)) {
                setDuration(audio.duration);
            }
        };

        const handleLoadedMetadata = () => {
            if (audio.duration && !isNaN(audio.duration)) {
                setDuration(audio.duration);
            }
        };

        const handleEnded = () => {
            setIsPlaying(false);
            setCurrentTime(0);
        };

        audio.addEventListener('timeupdate', updateProgress);
        audio.addEventListener('loadedmetadata', handleLoadedMetadata);
        audio.addEventListener('ended', handleEnded);

        return () => {
            audio.removeEventListener('timeupdate', updateProgress);
            audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
            audio.removeEventListener('ended', handleEnded);
        };
    }, [mantra?.audio_url, isDragging]);

    // Reset state only when mantra ID actually changes
    useEffect(() => {
        if (mantra?.id && mantra.id !== prevMantraIdRef.current) {
            setIsPlaying(false);
            setCurrentTime(0);
            if (audioRef.current) {
                audioRef.current.currentTime = 0;
            }
            prevMantraIdRef.current = mantra.id;
        }
    }, [mantra?.id]);

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const time = parseFloat(e.target.value);
        if (!isNaN(time) && isFinite(time)) {
            setCurrentTime(time);
            if (audioRef.current && isFinite(audioRef.current.duration)) {
                audioRef.current.currentTime = Math.min(time, audioRef.current.duration);
            }
        }
    };

    const handleDragStart = () => {
        setIsDragging(true);
    };

    const handleDragEnd = () => {
        setIsDragging(false);
    };
    if (isLoading) {
        return (
            <div className="py-12 flex justify-center">
                <GlobalLoader fullScreen={false} />
            </div>
        );
    }

    if (isError || !mantra) {
        return null;
    }

    return (
        <section className="mb-8">
            <h1 className="text-lg font-body pb-2 font-extrabold text-gradient">
                {t('home.mantras.title')}
            </h1>

            <div className="bg-[#EFEFEF] p-4 rounded-4xl flex justify-start items-center">
                <div className="w-[30%]">
                    <img
                        src={mantra.thumbnail}
                        alt={mantra.title}
                        className="w-24 h-24 rounded-full object-cover"
                    />
                </div>

                <div className="text-center w-[70%]">
                    <div className="flex items-center justify-center gap-2">
                        <img src={Ohm} alt="" className='h-4 w-4' />
                        <p className="text-sm font-body-content font-bold text-[#4F4F4F]">
                            {mantra.title}
                        </p>
                    </div>
                    <p className="text-[#4F4F4F] font-body text-xs font-normal">
                        {mantra.description}
                    </p>

                    <audio
                        key={mantra.id}
                        ref={audioRef}
                        src={mantra.audio_url}
                        preload="metadata"
                    />
                    <div className="w-full px-4 pt-2">
                        <div className="relative group flex items-center">
                            <input
                                type="range"
                                min="0"
                                max={duration || 100}
                                value={currentTime}
                                onMouseDown={handleDragStart}
                                onMouseUp={handleDragEnd}
                                onTouchStart={handleDragStart}
                                onTouchEnd={handleDragEnd}
                                onChange={handleSeek}
                                step="0.1"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                            />
                            <div className="h-1 w-full bg-[#EFE5D5] rounded-full overflow-hidden relative z-10">
                                <div
                                    className="absolute top-0 left-0 h-full bg-[#CD9E47] transition-all duration-75 rounded-full"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                        <div className="flex justify-between text-[14px] font-body text-[#4C4C4C] pt-2 font-normal">
                            <span>{formatTime(currentTime)}</span>
                            <span>{formatTime(duration)}</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between w-full px-4 pt-2">
                        <button className="text-[#4C4C4C] transition-colors">
                            <Shuffle size={18} strokeWidth={2} />
                        </button>
                        <button className="text-[#4C4C4C] transition-colors">
                            <SkipBack size={18} strokeWidth={2} />
                        </button>
                        <button
                            onClick={handlePlayPause}
                        >
                            {isPlaying ? (
                                <Pause size={18} color={"#4C4C4C"} strokeWidth={2} />
                            ) : (
                                <Play size={18} color={"#4C4C4C"} strokeWidth={2} />
                            )}
                        </button>
                        <button className="text-[#4C4C4C] transition-colors">
                            <SkipForward size={18} strokeWidth={2} />
                        </button>
                        <button className="text-[#4C4C4C] transition-colors">
                            <Repeat2 size={18} strokeWidth={2} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
