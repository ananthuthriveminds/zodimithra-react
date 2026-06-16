import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetVastuDetailsQuery } from "@/store/vastu/api/vastu-api";

import VastuHeader from "../components/vastu/VastuHeader";
import VastuDetailBanner from "../components/vastu/VastuDetailBanner";
import VastuInfoBar from "../components/vastu/VastuInfoBar";
import VastuAbout from "../components/vastu/VastuAbout";
import VastuExpertCard from "../components/vastu/VastuExpertCard";
import VastuBenefits from "../components/vastu/VastuBenefits";
import VastuIncluded from "../components/vastu/VastuIncluded";
import VastuBookingBar from "../components/vastu/VastuBookingBar";
import { useNativeApp } from "@/context/NativeAppContext";
import AppBar from "@/features/shared/components/AppBar";
import { useTranslation } from "react-i18next";

export default function VastuDetailPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { statusBarHeight, isNativeApp } = useNativeApp();

  const { data: vastu, isLoading } = useGetVastuDetailsQuery(Number(id), {
    skip: !id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center text-text-primary">
        Loading...
      </div>
    );
  }

  if (!vastu) {
    return (
      <div className="p-8 text-center bg-bg-primary">
        Vastu service not found.
      </div>
    );
  }

  const expert = vastu.pandits?.[0];

  return (
    <div
      className="min-h-screen pb-10 relative"
      style={{
        paddingTop: isNativeApp ? statusBarHeight + 70 : 100,
      }}
    >
      <AppBar
        title={t("vastu.header.title")}
        subtitle={t("vastu.header.subtitle")}
        showBackButton
      />

      <div className="w-full px-4">
        <VastuDetailBanner
          image={vastu.image}
          name={vastu.name}
          ratingAvg={vastu.rating_avg}
          ratingCount={vastu.rating_count}
          totalBookings={vastu.total_bookings}
        />

        <VastuInfoBar duration={vastu.duration} price={vastu.price} />

        <VastuAbout description={vastu.description} />
        <VastuExpertCard pandit={expert} />
        <VastuBenefits benefits={vastu.benefits} />
        <VastuIncluded includes={vastu.includes} />

      <VastuBookingBar
        price={vastu.price}
        onBook={() => navigate(`/well-being/book/vastu/${vastu.id}`)}
        isBooking={false}
        hasBooked={vastu?.has_booked}
      />
      </div>
    </div>
  );
}
