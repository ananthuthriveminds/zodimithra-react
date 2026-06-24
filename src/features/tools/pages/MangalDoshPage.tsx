import { useNativeApp } from "@/context/NativeAppContext";
import AppBar from "@/features/shared/components/AppBar";
import { useGetMangalDoshMutation } from "@/store/tools/api/tools-api";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import type { MangalDoshFormData } from "../components/mangal-dosh/MangalDoshForm";
import MangalDoshForm from "../components/mangal-dosh/MangalDoshForm";
import MangalDoshResult from "../components/mangal-dosh/MangalDoshResult";
import BannerImage from "@/assets/tools/bg-banner.jpg";
import RightImage from "@/assets/tools/mangal-dosh.png";
import Banner from "@/features/well-being/components/Banner";

function getBrowserTimezone(): string {
  const offsetMin = new Date().getTimezoneOffset();
  const sign = offsetMin <= 0 ? "+" : "-";
  const abs = Math.abs(offsetMin);
  const hh = String(Math.floor(abs / 60)).padStart(2, "0");
  const mm = String(abs % 60).padStart(2, "0");
  return `${sign}${hh}:${mm}`;
}

const MangalDoshPage = () => {
  const { t } = useTranslation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();
  const { statusBarHeight, isNativeApp } = useNativeApp();
  const [getMangalDosh, { isLoading }] = useGetMangalDoshMutation();
  const [resultData, setResultData] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (form: MangalDoshFormData) => {
    try {
      setErrorMsg("");
      const res = await getMangalDosh({
        datetime: `${form.date}T${form.time}:00`,
        latitude: Number(form.locationLat),
        longitude: Number(form.locationLon),
        timezone: getBrowserTimezone(),
      }).unwrap();
      setResultData(res);
    } catch (error: any) {
      setErrorMsg(
        error?.data?.message || t("tools.mangalDoshPage.genericError"),
      );
    }
  };

  return (
    <div
      className="flex flex-col min-h-screen pb-10"
      style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 80 }}
    >
      <AppBar
        title={t("tools.mangalDoshPage.title")}
        subtitle={t("tools.mangalDosh.title2")}
        showBackButton={true}
      />

      {resultData ? (
        <MangalDoshResult data={resultData} />
      ) : (
        <>
          <div className="p-4 pt-6">
            <Banner
              title={t("tools.mangalDoshPage.title")}
              description={t("tools.mangalDosh.whatIsDesc")}
              bgImage={BannerImage}
              rightImage={RightImage}
            />
          </div>
          <MangalDoshForm
            onSubmit={handleSubmit}
            isLoading={isLoading}
            errorMsg={errorMsg}
          />
        </>
      )}
    </div>
  );
};

export default MangalDoshPage;
