import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { useNativeApp } from '@/context/NativeAppContext';
import OrderCard from '../components/OrderCard';
import { useGetMyOrdersQuery } from '@/store/orders/api/orders-api';
import type { ApiOrder } from '../types/order-types';
import AppBar from "@/features/shared/components/AppBar";
import CalendarBg from "@/assets/love-calculator/lovecalculatorback.png";
import { useTranslation } from 'react-i18next';

function SectionLabel({ label, accent }: { label: string; accent: boolean }) {
  const color = accent ? 'rgba(138,99,21,0.3)' : 'rgba(224,212,194,0.6)';
  const textColor = accent ? '#8a6315' : '#6b6157';
  return (
    <div className="flex items-center gap-0 py-1">
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${color} 0%, rgba(0,0,0,0) 100%)` }} />
      <span className="px-3 font-sans font-bold text-[9.7px] tracking-[1.2px] uppercase" style={{ color: textColor }}>
        {label}
      </span>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(270deg, ${color} 0%, rgba(0,0,0,0) 100%)` }} />
    </div>
  );
}

function isRecent(order: ApiOrder): boolean {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 30);
  return new Date(order.created_at) >= cutoff;
}

function matchesQuery(order: ApiOrder, query: string): boolean {
  const q = query.toLowerCase().trim();
  return (
    (order.title?.toLowerCase().includes(q) ?? false) ||
    (order.subtitle?.toLowerCase().includes(q) ?? false) ||
    (order.type?.toLowerCase().includes(q) ?? false) ||
    (order.status?.toLowerCase().includes(q) ?? false)
  );
}

export default function OrderHistoryPage() {
  const { t } = useTranslation();
  const { statusBarHeight, isNativeApp } = useNativeApp();
  const { data: orders = [], isLoading } = useGetMyOrdersQuery(undefined, { refetchOnMountOrArgChange: true });

  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = searchQuery.trim()
    ? orders.filter((o) => matchesQuery(o, searchQuery))
    : orders;

  const recent = filteredOrders.filter(isRecent);
  const past = filteredOrders.filter((o) => !isRecent(o));

  const handleCancelSearch = () => {
    setIsSearching(false);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 70 }}>
        <AppBar
          title={t('orders.title')}
          subtitle={t('orders.subtitle')}
          showBackButton={true}
        />

      <div className="px-4 space-y-3">
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <div className="w-6 h-6 border-2 border-[#2D126B] border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* No orders at all */}
        {!isLoading && orders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 gap-2">
            <p className="font-sans text-[14px] text-[#6b6157]">{t('orders.noOrdersYet')}</p>
          </div>
        )}

        {/* No search results */}
        {!isLoading && orders.length > 0 && searchQuery.trim() && filteredOrders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Search size={28} className="text-[#c9b99a]" />
            <p className="font-sans text-[14px] text-[#6b6157]">{t('orders.noOrdersMatch', { query: searchQuery })}</p>
          </div>
        )}

        {/* Recent */}
        {!isLoading && recent.length > 0 && (
          <>
            {!searchQuery.trim() && <SectionLabel label={t('orders.recent')} accent />}
            {recent.map((order) => (
              <OrderCard key={`${order.type}-${order.id}`} order={order} />
            ))}
          </>
        )}

        {/* Past */}
        {!isLoading && past.length > 0 && (
          <>
            {!searchQuery.trim() && <SectionLabel label={t('orders.past')} accent={false} />}
            {past.map((order) => (
              <OrderCard key={`${order.type}-${order.id}`} order={order} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
