import { useState, useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  useGetPoojaCategoriesQuery,
  useGetPoojasQuery,
} from "@/store/epooja/api/epooja-api";

import EPoojaHeader from "../components/epooja/EPoojaHeader";
import VIPBanner from "../components/epooja/VIPBanner";
import PoojaCategoryFilter from "../components/epooja/PoojaCategoryFilter";
import PoojaGrid from "../components/epooja/PoojaGrid";
import { useNativeApp } from "@/context/NativeAppContext";
import AppBar from "@/features/shared/components/AppBar";
import Banner from "../components/Banner";
import BannerImage from "@/assets/healing/pooja-bg.jpg";
import HealingImage from "@/assets/healing/pooja-bot.png";

export default function EPoojaListPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const { statusBarHeight, isNativeApp } = useNativeApp();

  const { data: categories } = useGetPoojaCategoriesQuery();
  const { data: poojasResponse, isLoading } = useGetPoojasQuery({
    category: selectedCategory || undefined,
    search: searchTerm || undefined,
  });

  const poojas = poojasResponse?.data || [];

  const handleSearch = useCallback((val: string) => {
    setSearchTerm(val);
  }, []);

  return (
    <div
      className="min-h-screen pb-24"
      style={{ paddingTop: isNativeApp ? statusBarHeight + 70 : 100 }}
    >
      <AppBar
        title={t("epooja.vipBanner.title")}
        subtitle={t("wellBeing.header.subtitle")}
        showBackButton
      />

      <div className="px-4">
        {/* <VIPBanner /> */}

        <Banner
          title={t('epooja.vipBanner.title')}
          description={t('epooja.vipBanner.description')}
          bgImage={BannerImage}
          rightImage={HealingImage}
        />

        <PoojaCategoryFilter
          categories={categories || []}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* <div className="flex items-center gap-3 mb-2 px-1">
          <span className="text-[16px] font-heading font-semibold text-gradient whitespace-nowrap">
            {searchTerm
              ? t("epooja.list.searchResults")
              : t("epooja.list.available")}
          </span>
          <div className="h-px flex-1 bg-[#D1197E]" />
        </div> */}

        <PoojaGrid poojas={poojas} isLoading={isLoading} />
      </div>
    </div>
  );
}
