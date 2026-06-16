import { ChevronLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useGetDhyanaConfigQuery } from '@/store/well-being/api/dhyana-api';
import { useDhyanaPlayer } from '../hooks/useDhyanaPlayer';
import GuidedToggle from '../components/dyaan/GuidedToggle';
import DhyanaDescription from '../components/dyaan/DhyanaDescription';
import DurationSelector from '../components/dyaan/DurationSelector';
import BackgroundMusicGrid from '../components/dyaan/BackgroundMusicGrid';
import DhyanaPlayer from '../components/dyaan/DhyanaPlayer';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { useNativeApp } from '@/context/NativeAppContext';
import WellbeingBg from "@/assets/love-calculator/lovecalculatorback.png";
import AppBar from "@/features/shared/components/AppBar";

const DyaansPage = () => {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { data: configData, isLoading } = useGetDhyanaConfigQuery();
    const config = configData?.data;

    const [mode, setMode] = useState<'guided' | 'unguided'>('guided');
    const [musicOverride, setMusicOverride] = useState<number | null>(null);
    const [durationOverride, setDurationOverride] = useState<number | null>(null);

    const filteredMusic = config?.bg_music.filter((m) => !m.category || m.category === mode) ?? [];
    const durations = config?.durations ?? [];

    const selectedMusicId = musicOverride ?? filteredMusic[0]?.id ?? null;
    const duration = durationOverride ?? durations[2] ?? durations[0] ?? 15;

    const selectedMusic = filteredMusic.find((m) => m.id === selectedMusicId) ?? null;

    const handleModeChange = (newMode: 'guided' | 'unguided') => {
        setMode(newMode);
        setMusicOverride(null);
    };

    const { isPlaying, isMuted, progress, toggle, toggleMute, seek } = useDhyanaPlayer({
        mode,
        bgMusicId: selectedMusicId,
        bgMusicUrl: selectedMusic?.audio_url ?? null,
        vocalGuideUrl: mode === 'guided' ? (config?.vocal_guide?.audio_url ?? null) : null,
        durationMinutes: duration,
    });

    const { statusBarHeight, isNativeApp } = useNativeApp();


    return (
        <div className="min-h-screen pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight + 70 : 100 }}>
            <AppBar
                title={t('dhyana.header')}
                subtitle={t('wellBeing.header.subtitle')}
                showBackButton={true}
            />

            <div className="">
                <GuidedToggle mode={mode} onChange={handleModeChange} />
                <DhyanaDescription mode={mode} />

                {isLoading ? (
                    <GlobalLoader fullScreen />
                ) : (
                    <>
                        {durations.length > 0 ? (
                            <DurationSelector
                                durations={durations}
                                selected={duration}
                                onChange={setDurationOverride}
                            />
                        ) : (
                            <div className="px-5 mt-8">
                                <p className="text-[17px] font-serif font-bold text-[#301F17] mb-3">{t('dhyana.labels.duration')}</p>
                                <p className="text-[14px] text-[#9C8578]">{t('dhyana.messages.noDurations')}</p>
                            </div>
                        )}

                        {filteredMusic.length > 0 ? (
                            <BackgroundMusicGrid
                                options={filteredMusic}
                                selected={selectedMusicId}
                                onChange={setMusicOverride}
                            />
                        ) : (
                            <div className="px-5 mt-8">
                                <p className="text-[16px] font-header font-semibold text-[#0A0A0A] mb-3">{t('dhyana.labels.backgroundMusic')}</p>
                                <p className="text-xs text-center text-[#0A0A0A] font-header">
                                    {t('dhyana.messages.noBgMusic', { mode: t(`dhyana.modes.${mode}`).toLowerCase() })}
                                </p>
                            </div>
                        )}
                    </>
                )}

                {filteredMusic.length > 0 ?
                    <DhyanaPlayer
                        isPlaying={isPlaying}
                        isMuted={isMuted}
                        progress={progress}
                        onToggle={toggle}
                        onMuteToggle={toggleMute}
                        onSeek={seek}
                    /> : null}

            </div>
        </div>
    );
};

export default DyaansPage;
