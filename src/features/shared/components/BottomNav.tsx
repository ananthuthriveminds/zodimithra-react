import AstrologyIcon from "@/assets/common/astrology.png";
import CalendarIcon from "@/assets/common/calendar.png";
import ExploreIcon from "@/assets/common/explore.png";
import HomeIcon from "@/assets/common/home.png";
import WellbeingIcon from "@/assets/common/wellbeing.png";
import WaveIcon from "@/assets/common/bend-icon.png";
import { useNativeApp } from "@/context/NativeAppContext";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";

const BottomNav = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const { showPayments } = useNativeApp();

  const navItems = [
    { path: "/home", label: t("common.home"), icon: HomeIcon },
    { path: "/calendar", label: t("common.calendar"), icon: CalendarIcon },
    { path: "/astrology", label: t("common.astrology"), icon: AstrologyIcon },
    { path: "/tools", label: t("common.explore"), icon: ExploreIcon },
    { path: "/well-being", label: t("common.wellBeing"), icon: WellbeingIcon },
  ].filter((item) => !(item.path === "/astrology" && !showPayments));

  const activeIndex = navItems.findIndex(
    (item) => item.path === location.pathname
  );

  return (
    <div className="bg-[#2D126B] h-16 px-4">
      <ul className="relative flex justify-between items-center h-full">
        {/* Active Circle */}
        {activeIndex >= 0 && (
          <img
          src={WaveIcon}
            className="absolute top-0 h-7.5 w-30  bg-[#2D126B] transition-all duration-500"
            style={{
              left: `calc(${(activeIndex * 100) / navItems.length}% + ${
                50 / navItems.length
              }% - 60px)`,
            }}
            />
        )}

        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <li key={item.path} className="flex-1">
              <Link
                to={item.path}
                className="flex w-full flex-col items-center justify-center"
              >
                <span
                  className={`transition-all duration-500 flex justify-center items-center bg-[#2D126B] w-12 h-12 rounded-full ${
                    isActive ? "-translate-y-6" : ""
                  }`}
                >
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="h-6 w-6"
                  />
                </span>

                <span
                  className={`text-[10px] text-white uppercase transition-all duration-500 ${
                    isActive
                      ? "-translate-y-3 opacity-100"
                      : "translate-y-6 opacity-0"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default BottomNav;