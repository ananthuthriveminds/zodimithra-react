import { useTranslation } from "react-i18next";
import { CheckCircle2, AlertTriangle } from "lucide-react";

const HOUSE_KEY_MAP = [
  "lagna",
  "dhana",
  "sahaja",
  "sukha",
  "putra",
  "ari",
  "kalatra",
  "mrityu",
  "dharma",
  "karma",
  "labha",
  "vyaya",
] as const;

const ORDINAL_KEYS = [
  "first",
  "second",
  "third",
  "fourth",
  "fifth",
  "sixth",
  "seventh",
  "eighth",
  "ninth",
  "tenth",
  "eleventh",
  "twelfth",
] as const;

const REMEDY_LABEL_KEYS: Record<string, string> = {
  "health & genes": "tools.mangalDoshResult.remedies.healthAndGenes",
  "recite hanuman chalisa daily":
    "tools.mangalDoshResult.remedies.reciteHanumanChalisaDaily",
  "observe fast on tuesdays":
    "tools.mangalDoshResult.remedies.observeFastOnTuesdays",
  "donate red items (lentils, cloth) on tuesdays":
    "tools.mangalDoshResult.remedies.donateRedItemsOnTuesdays",
  "worship lord hanuman or kartikeya":
    "tools.mangalDoshResult.remedies.worshipLordHanumanOrKartikeya",
  "wear coral gemstone (after consulting astrologer)":
    "tools.mangalDoshResult.remedies.wearCoralGemstone",
};

const SEVERITY_KEYS: Record<string, string> = {
  low: "tools.mangalDoshResult.severity.low",
  moderate: "tools.mangalDoshResult.severity.moderate",
  medium: "tools.mangalDoshResult.severity.moderate",
  high: "tools.mangalDoshResult.severity.high",
};

const normalizeText = (value: string) =>
  value.trim().toLowerCase().replace(/\s+/g, " ");

interface Props {
  data: any;
}

export default function MangalDoshResult({ data }: Props) {
  const { t } = useTranslation();
  const d = data?.data ?? {};
  const hasDosh: boolean = d?.has_dosha ?? false;
  const marsHouse: number = d?.mars?.house ?? 1;
  const severity: string | null = d?.severity ?? null;
  const remedies: string[] = d?.remedies ?? [];
  const marsSign: string = d?.mars?.sign ?? "";
  const marsSignKey = marsSign ? `zodiac.${marsSign}` : "";
  const marsSignLabel = marsSignKey ? t(marsSignKey) : "";
  const marsSignPart =
    marsSignLabel && marsSignLabel !== `zodiac.${marsSign}`
      ? ` · ${marsSignLabel}`
      : marsSign
        ? ` · ${marsSign}`
        : "";
  const severityKey = severity
    ? SEVERITY_KEYS[normalizeText(severity)]
    : undefined;
  const localizedRemedies = remedies.map((remedy) => ({
    raw: remedy,
    key: REMEDY_LABEL_KEYS[normalizeText(remedy)],
  }));
  const houseNames = HOUSE_KEY_MAP.map((key) =>
    t(`tools.mangalDoshResult.houses.${key}`),
  );
  const ordinals = ORDINAL_KEYS.map((key) =>
    t(`tools.mangalDoshResult.ordinals.${key}`),
  );

  return (
    <div className="px-4 flex flex-col gap-4 pb-6">
      {/* Status Card */}
      <div
        className={`rounded-[22px] px-6 py-8 flex flex-col items-center gap-3 ${hasDosh ? "bg-white card-shadow" : "bg-[#D6EBDD]"}`}
      >
        {hasDosh ? (
          <AlertTriangle size={44} className="text-[#D1197E]" />
        ) : (
          <CheckCircle2 size={44} className="text-[#166534]" />
        )}

        <h2
          className={`text-lg font-medium text-center leading-snug ${hasDosh ? "text-[#0A0A0A]" : "text-[#166534]"}`}
        >
          {hasDosh
            ? t("tools.mangalDoshResult.status.detected")
            : t("tools.mangalDoshResult.status.clear")}
        </h2>

        {hasDosh && severity && (
          <span className="px-5 py-2 rounded-full bg-[#D1197E] text-white text-[13px] font-semibold tracking-wide">
            {severityKey
              ? t(severityKey)
              : t("tools.mangalDoshResult.severityLabel", { severity })}
          </span>
        )}

        <p className="text-[13px] text-[#0A0A0A] text-center mt-1">
          {t("tools.mangalDoshResult.marsInHouse", {
            ordinal: ordinals[marsHouse - 1],
            house: houseNames[marsHouse - 1],
            sign: marsSignLabel || marsSign,
            signPart: marsSignPart,
          })}
        </p>
      </div>

      {/* Birth Chart Houses — standalone section, no white card wrapper */}
      <div className="flex flex-col gap-3">
        <p className="text-md font-bold text-[#0A0A0A] px-1">
          {t("tools.mangalDoshResult.birthChartTitle")}
        </p>
        <div className="grid grid-cols-4 gap-2">
          {houseNames.map((name, i) => {
            const houseNum = i + 1;
            const isMars = houseNum === marsHouse;

            let marsClass = "";

            if (isMars) {
                marsClass = "border border-[#D1197E] rounded-md"
            }

            return (
              <div
                key={i}
                className={`rounded-[14px] flex flex-col items-center justify-center p-2 min-h-[76px] gap-0.5 ${marsClass} `}
              >
                <span
                  className={`text-[15px] font-serif font-bold leading-none`}
                >
                  {houseNum}
                </span>
                <span
                  className={`text-[11px] font-medium text-center leading-tight mt-0.5`}
                >
                  {name}
                </span>
                {isMars && (
                  <span className="text-[10px] font-bold text-[#D1197E] leading-none mt-1">
                    {t("tools.mangalDoshResult.marsTag")}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Remedies — sits on page bg */}
      {remedies.length > 0 && (
        <div className="px-5 py-5">
          <p className="text-[17px] text-center pb-2 font-serif font-bold text-text-primary">
            {t("tools.mangalDoshResult.remediesTitle")}
          </p>
          <div className="flex flex-col gap-3">
            {localizedRemedies.map((remedy, i) => (
              <div key={i} className="flex gap-3 items-center">
                <div className="w-5 h-5 rounded-full bg-[#0A0A0A] flex items-center justify-center shrink-0">
                  <span className="text-white text-[11px] font-bold">
                    {i + 1}
                  </span>
                </div>
                <p className="text-xs text-[#0A0A0A] font-medium leading-relaxed pt-1">
                  {remedy.key ? t(remedy.key) : remedy.raw}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
