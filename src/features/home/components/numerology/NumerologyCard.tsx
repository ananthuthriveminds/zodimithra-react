import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MEDIA_URL } from '@/config/api';

interface NumerologyCardProps {
    service: any;
}

export default function NumerologyCard({ service }: NumerologyCardProps) {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div
            className="h-31 card-shadow rounded-3xl overflow-hidden flex"
            onClick={() => navigate(`/well-being/book/numerology/${service.id}`, { state: { service } })}
        >
            {/* Image */}
            <div className="w-28 shrink-0 relative">
                {service.image ? (
                    <img
                        src={`${MEDIA_URL}/${service.image}`}
                        alt={service.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full bg-linear-to-br from-[#3C2116] to-[#683F27]" />
                )}
                {service.is_popular && (
                    <div className="bg-linear-to-r from-[#683F27] to-[#C7A88A] absolute top-2 left-2 text-white text-[9px] font-bold px-2 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
                        <span>★</span>
                        <span>{t('numerology.card.popular')}</span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex-1 p-3.5 flex flex-col justify-between">
                <div className="flex flex-col gap-1">
                    <h3 className="font-semibold text-md font-body text-[#2C1911] line-clamp-1">
                        {service.name}
                    </h3>
                    {service.description && (
                        <p className="text-xs text-[#0A0A0A] font-body-content line-clamp-2">
                            {service.description}
                        </p>
                    )}
                </div>
                <div>
                    <p className="text-md font-bold font-body-content text-[#0A0A0A]">
                        {t('numerology.card.startingFrom', { price: Number(service.price).toLocaleString('en-IN') })}
                    </p>
                </div>
            </div>
        </div>
    );
}
