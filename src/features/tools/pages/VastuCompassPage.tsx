import React, { useState, useEffect } from "react";
import {
  VASTU_ROOMS,
  getVastuStatusAndMessage,
  buildVastuRoomsFromApi,
} from "../components/vastu-compass/VastuCompassConfig";
import VastuCompassDial from "../components/vastu-compass/VastuCompassDial";
import { useGetVastuRulesQuery } from "@/store/vastu/api/vastu-api";

import AppBar from "@/features/shared/components/AppBar";
import VastuBg from "@/assets/profile/vastu.png";
import { Search, X } from "lucide-react";
import VastuCompassBanner from "../components/vastu-compass/VastuCompassBanner";
import VastuRoomCategories from "../components/vastu-compass/VastuRoomCategories";
import VastuCompassStatus from "../components/vastu-compass/VastuCompassStatus";
import VastuDirectionGuide from "../components/vastu-compass/VastuDirectionGuide";
import VastuTipCard from "../components/vastu-compass/VastuTipCard";
import { useNativeApp } from "@/context/NativeAppContext";
import { Trans, useTranslation } from "react-i18next";
import BannerImage from "@/assets/tools/bg-banner.jpg";
import RightImage from "@/assets/tools/mangal-dosh.png";
import Banner from '@/features/well-being/components/Banner';

export default function VastuCompassPage() {
  const { t } = useTranslation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { statusBarHeight, isNativeApp } = useNativeApp();
  const { data: rulesData } = useGetVastuRulesQuery(searchTerm || undefined);

  // Debounce search term
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchTerm(searchQuery);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const [selectedRoomId, setSelectedRoomId] = useState<string>("bedroom");
  const [degree, setDegree] = useState<number>(0);

  const roomsConfig = React.useMemo(() => {
    if (rulesData && rulesData.length > 0) {
      return buildVastuRoomsFromApi(rulesData, !!searchTerm);
    }
    if (searchTerm) return {}; // If searching but no results
    return VASTU_ROOMS;
  }, [rulesData, searchTerm]);

  const activeRoom =
    roomsConfig[selectedRoomId] ||
    Object.values(roomsConfig)[0] ||
    VASTU_ROOMS["bedroom"];

  // Update selected Room ID if the active one changes due to filter
  React.useEffect(() => {
    if (activeRoom && activeRoom.id !== selectedRoomId) {
      setSelectedRoomId(activeRoom.id);
    }
  }, [activeRoom, selectedRoomId]);

  const { status, message, tip } = getVastuStatusAndMessage(activeRoom, degree);

  return (
    <div className="min-h-screen flex flex-col pb-10">
      <AppBar
        title={t("tools.vastuCompassBanner.title")}
        subtitle={t("tools.vastuCompassBanner.label")}
        image={VastuBg}
        showBackButton
      />

      <main className={`px-4 flex-1 font-body mt-6 ${isNativeApp ? "pt-22" : "pt-20"}`}>
        {/* <VastuCompassBanner /> */}

        <Banner
            title={t('tools.vastuCompassBanner.title')}
            bgImage={BannerImage}
            rightImage={RightImage}
        />
        <VastuRoomCategories
          roomsConfig={roomsConfig}
          selectedRoomId={selectedRoomId}
          onSelectRoom={setSelectedRoomId}
        />

        <div className="flex flex-col items-center">
          <div className="font-normal text-[11px] leading-4 text-black text-center">
            <Trans
              i18nKey="tools.vastuCompassPage.directionPrompt"
              t={t}
              values={{ room: activeRoom.label }}
              components={{
                room: <span className="font-semibold text-[#854F0B]" />,
              }}
            />
          </div>
        </div>

        <VastuCompassDial degree={degree} onDegreeChange={setDegree} />

        <div className="card-shadow rounded-4xl p-4">
          <VastuCompassStatus status={status} message={message} />

          <VastuDirectionGuide activeRoom={activeRoom} />

          <VastuTipCard roomId={activeRoom.id} tip={tip} />
        </div>
      </main>
    </div>
  );
}
