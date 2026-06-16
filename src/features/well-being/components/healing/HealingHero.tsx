import BannerImage from "@/assets/healing/healing-banner.jpg";
import HealingImage from "@/assets/healing/healing.png";
import { useTranslation } from "react-i18next";

const HealingHero = () => {
  const { t } = useTranslation();

  return (
    <div
      className="relative flex items-center justify-between rounded-4xl px-5 py-4 min-h-30 bg-cover bg-center"
      style={{
        backgroundImage: `url(${BannerImage})`,
      }}
    >
      {/* Content */}
      <div className="z-10 max-w-[60%]">
        <h2 className="text-lg font-header text-white font-semibold">
          Heal yourself
        </h2>

        <p className="mt-3 text-xs font-header text-white/90 leading-5">
          {t("wellBeing.healingPage.hero.description")}
        </p>
      </div>

      {/* Illustration */}
      <div className="absolute right-2 -top-6">
        <img
          src={HealingImage}
          alt="Healing"
          className="w-36 h-36 object-contain md:w-36 md:h-36"
        />
      </div>
    </div>
  );
};

export default HealingHero;