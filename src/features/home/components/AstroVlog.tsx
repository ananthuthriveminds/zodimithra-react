import astroImg from '@/assets/home/astro.png';
import night from '@/assets/home/night.png';
import { useGetAstrovlogsQuery } from '@/store/home/api/home-api';
import { Eye, Play, ThumbsUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function AstroVlog() {
    const { t } = useTranslation();
    const { data: astrovlogs, isLoading } = useGetAstrovlogsQuery();
    const navigate = useNavigate();

    if (isLoading) return null;
    if (!astrovlogs || astrovlogs.length === 0) return null;

    const featuredVlog = astrovlogs[0];

    const handleNavigate = () => {
        navigate('/home/astrovlogs');
    };

    return (
        <section
            onClick={handleNavigate}
            className=" cursor-pointer group font-body"
        >
            <div className="relative w-full rounded-4xl overflow-hidden h-60">
                <img
                    src={featuredVlog?.thumbnail || astroImg}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-all duration-500" />

                {/* Play Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <Play
                        size={48}
                        className="text-white fill-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                </div>

                <div className="absolute inset-0 p-4 flex flex-col justify-between">
                    {/* Top Pill */}
                    <div className="self-start">
                        <span className="border border-white/80 text-white text-[10px] font-medium px-2 py-1 rounded-xl">
                            {t('home.vlog.pill')}
                        </span>
                    </div>

                    <div className="text-white space-y-1">
                        <h1 className="text-lg font-bold font-body">{featuredVlog?.title || t('home.vlog.defaultTitle')}</h1>
                        <div className="flex w-full items-center gap-4 text-[10px] font-medium text-white/90 pb-1">
                            <span className="flex items-center gap-1.5">
                                <ThumbsUp size={12} className="stroke-2" />
                                10k
                            </span>
                            <span className="flex flex-1 whitespace-nowrap items-center gap-1.5">
                                <Eye size={12} className="stroke-2" />
                                {t('home.vlog.viewsCount', { count: '21000' })}
                            </span>
                        </div>
                        <button className="bg-[#FF0000] font-body shadow-[0_2px_10_rgba(0,0,0,0.6)] hover:bg-red-700 text-white text-[10px] font-medium px-2 py-1.5 rounded-md transition-colors mt-1">
                            {t('home.vlog.watchNow')}
                        </button>
                    </div>

                    <div className="flex gap-1.5">
                        <div className="w-12 h-9 rounded-md border-[1.5px] border-white/80 overflow-hidden relative shadow-sm" />
                        <div className="w-12 h-9 rounded-md overflow-hidden flex items-center justify-center shadow-sm">
                            <img src={night} className="w-full h-full object-cover " />
                        </div>
                        <div className="w-12 h-9 rounded-md overflow-hidden relative bg-[#071B3A] shadow-sm">
                            <img src={astroImg} className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-40" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
