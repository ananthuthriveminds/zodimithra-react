import { useState, useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  useGetVastuCategoriesQuery,
  useGetVastusQuery,
} from "@/store/vastu/api/vastu-api";

import VastuHeader from "../components/vastu/VastuHeader";
import VastuVIPBanner from "../components/vastu/VastuVIPBanner";
import VastuCategoryFilter from "../components/vastu/VastuCategoryFilter";
import VastuGrid from "../components/vastu/VastuGrid";
import VastuCategoryGrid from "../components/vastu/VastuCategoryGrid";
import { useNativeApp } from "@/context/NativeAppContext";
import AppBar from "@/features/shared/components/AppBar";
import Banner from "../components/Banner";
import BannerImage from "@/assets/healing/healing-banner.jpg";
import HealingImage from "@/assets/healing/vashtu-shastra.png";

export default function VastuListPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const { statusBarHeight, isNativeApp } = useNativeApp();

  const { data: categories } = useGetVastuCategoriesQuery();
  const { data: vastusResponse, isLoading } = useGetVastusQuery({
    category: selectedCategory || undefined,
    search: searchTerm || undefined,
  });

  const vastus = vastusResponse?.data || [];

  const handleSearch = useCallback((val: string) => {
    setSearchTerm(val);
  }, []);

  // Filter categories for display (6 shown in grid, others can be in filter)
  const displayCategories = categories || [];

  return (
    <div
      className="min-h-screen pb-24"
      style={{
        paddingTop: isNativeApp ? statusBarHeight + 65 : 80,
      }}
    >
      <AppBar
        title={t("vastu.header.title")}
        subtitle={t("wellBeing.header.subtitle")}
        showBackButton
      />

      <div className="px-4 mt-2 mb-20">
        <Banner
          title={t("vastu.vipBanner.title")}
          description={t("vastu.vipBanner.description")}
          bgImage={BannerImage}
          rightImage={HealingImage}
        />

        {/* {!searchTerm && (
          <VastuCategoryGrid
            categories={displayCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )} */}

        <VastuCategoryFilter
          categories={displayCategories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div className="flex items-center gap-3 mb-6 px-1">
          <span className="text-[16px] font-heading font-semibold text-gradient whitespace-nowrap">
            {searchTerm
              ? t("vastu.list.searchResults")
              : t("vastu.list.available")}
          </span>
          <div className="h-px flex-1 bg-[#D1197E]" />
        </div>

        <VastuGrid vastus={vastus} isLoading={isLoading} />
      </div>
    </div>
  );
}
