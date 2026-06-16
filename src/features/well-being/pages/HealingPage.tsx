import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Search, X } from "lucide-react";
import HealingHero from "../components/healing/HealingHero";
import HealingFilters from "../components/healing/HealingFilters";
import HealerCard from "../components/healing/HealerCard";
import {
  useGetHealingServicesQuery,
  useGetHealersQuery,
} from "@/store/well-being/api/well-being-api";
import { GlobalLoader } from "@/components/common/GlobalLoader";
import { useNativeApp } from "@/context/NativeAppContext";
import { useTranslation } from "react-i18next";
import AppBar from "@/features/shared/components/AppBar";
import WellbeingBg from "@/assets/well-being/wellbeing-bg.png";
import BannerImage from "@/assets/healing/healing-banner.jpg";
import HealingImage from "@/assets/healing/healing.png";
import Banner from "../components/Banner";

export default function HealingPage() {
  const { t } = useTranslation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();
  const { statusBarHeight, isNativeApp } = useNativeApp();
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(
    null,
  );
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Fetch master services list
  const { data: services = [], isLoading: isLoadingServices } =
    useGetHealingServicesQuery();

  // Fetch healers based on current filter & debounced search
  const { data: healers = [], isLoading } = useGetHealersQuery({
    service_id: selectedServiceId ?? undefined,
    search: debouncedSearch || undefined,
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF9] pb-10">
      <AppBar
        title={t("wellBeing.healingPage.title")}
        subtitle={t("wellBeing.healingPage.subtitle")}
        image={WellbeingBg}
        showBackButton
      />

      {/* Main Content */}
      <main
        className={`flex-1 px-4 animate-fade-in-up ${isNativeApp ? "pt-[110px]" : "pt-[100px]"}`}
      >
        {!isSearching && (
          <Banner
            title={"Heal yourself"}
            description={t("wellBeing.healingPage.hero.description")}
            bgImage={BannerImage}
            rightImage={HealingImage}
          />
        )}

        {/* Filters */}
        <HealingFilters
          services={services}
          activeId={selectedServiceId}
          onFilterChange={setSelectedServiceId}
        />

        {/* List Section */}
        <div className={`${isSearching ? "mt-2" : "mt-6"}`}>
          <div className="flex items-center gap-3 mb-6 px-4">
            <span className="text-[16px] font-heading font-semibold text-gradient whitespace-nowrap">
              {isSearching
                ? t("wellBeing.healingPage.searchResults", {
                    count: healers.length,
                  })
                : t("wellBeing.healingPage.mostPopular")}
            </span>
            <div className="h-px flex-1 bg-[#D1197E]" />
          </div>

          {isLoading || isLoadingServices ? (
            <div className="flex flex-col gap-6 mt-6 py-20">
              <GlobalLoader fullScreen={false} />
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {healers.length > 0 ? (
                healers.map((healer) => (
                  <HealerCard key={healer.id} healer={healer} />
                ))
              ) : (
                <div className="text-center py-24 text-[#9CA3AF] animate-in zoom-in duration-300">
                  <p className="font-light text-sm">
                    {t("wellBeing.healingPage.noResults")}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
