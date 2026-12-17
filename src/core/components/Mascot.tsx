export type MascotMood = "tenang" | "senang" | "waspada" | "sedih";

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  /** Ganti warna bulu agar selaras dengan modul (default: hangat cokelat). */
  fur?: string;
  className?: string;
}

const FUR_DEFAULT = "#C98A5B";
const FUR_DARK = "#A86B40";
const MUZZLE = "#FBEBD8";

/**
 * Maskot beruang PausePay, digambar sendiri dengan SVG.
 * Empat ekspresi: tenang, senang, waspada, sedih lembut.
 */
export function Mascot({
  mood = "tenang",
  size = 120,
  fur = FUR_DEFAULT,
  className = "",
}: MascotProps) {
  const dark = mood === "sedih" ? FUR_DARK : FUR_DARK;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      role="img"
      aria-label={`Maskot PausePay: ${mood}`}
      className={className}
    >
      {/* Telinga */}
      <circle cx="42" cy="42" r="24" fill={fur} />
      <circle cx="118" cy="42" r="24" fill={fur} />
      <circle cx="42" cy="42" r="12" fill={dark} />
      <circle cx="118" cy="42" r="12" fill={dark} />

      {/* Kepala */}
      <ellipse cx="80" cy="86" rx="58" ry="55" fill={fur} />
      {/* Pipi */}
      <ellipse cx="80" cy="102" rx="32" ry="26" fill={MUZZLE} />

      {/* Pipi merona */}
      <ellipse
        cx="36"
        cy="100"
        rx="10"
        ry="6"
        fill="#F28A7A"
        opacity={mood === "senang" ? 0.55 : 0.3}
      />
      <ellipse
        cx="124"
        cy="100"
        rx="10"
        ry="6"
        fill="#F28A7A"
        opacity={mood === "senang" ? 0.55 : 0.3}
      />

      {mood === "tenang" && (
        <g>
          <circle cx="58" cy="82" r="7" fill="#2B2320" />
          <circle cx="102" cy="82" r="7" fill="#2B2320" />
          <circle cx="60.5" cy="79.5" r="2.2" fill="#fff" />
          <circle cx="104.5" cy="79.5" r="2.2" fill="#fff" />
          <ellipse cx="80" cy="102" rx="9" ry="6.5" fill="#2B2320" />
          <path
            d="M72 112 Q80 119 88 112"
            stroke="#2B2320"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )}

      {mood === "senang" && (
        <g>
          <path
            d="M49 84 Q58 73 67 84"
            stroke="#2B2320"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M93 84 Q102 73 111 84"
            stroke="#2B2320"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="80" cy="102" rx="9" ry="6.5" fill="#2B2320" />
          <path
            d="M66 110 Q80 128 94 110 Z"
            fill="#2B2320"
          />
          <path
            d="M73 118 Q80 123 87 118 Q80 126 73 118 Z"
            fill="#F28A7A"
          />
        </g>
      )}

      {mood === "waspada" && (
        <g>
          <path
            d="M48 70 L67 78"
            stroke="#2B2320"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M112 70 L93 78"
            stroke="#2B2320"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="58" cy="86" r="7.5" fill="#fff" />
          <circle cx="102" cy="86" r="7.5" fill="#fff" />
          <circle cx="58" cy="86" r="4.5" fill="#2B2320" />
          <circle cx="102" cy="86" r="4.5" fill="#2B2320" />
          <ellipse cx="80" cy="102" rx="9" ry="6.5" fill="#2B2320" />
          <path
            d="M72 117 Q80 112 88 117"
            stroke="#2B2320"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Keringat kecil */}
          <path
            d="M126 60 Q132 70 126 74 Q120 70 126 60 Z"
            fill="#8FD3F4"
          />
        </g>
      )}

      {mood === "sedih" && (
        <g>
          <path
            d="M48 84 Q58 90 68 84"
            stroke="#2B2320"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M92 84 Q102 90 112 84"
            stroke="#2B2320"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="58" cy="92" r="4" fill="#2B2320" />
          <circle cx="102" cy="92" r="4" fill="#2B2320" />
          <ellipse cx="80" cy="102" rx="9" ry="6.5" fill="#2B2320" />
          <path
            d="M73 118 Q80 111 87 118"
            stroke="#2B2320"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Air mata */}
          <path
            d="M48 100 Q52 108 48 111 Q44 108 48 100 Z"
            fill="#8FD3F4"
          />
        </g>
      )}
    </svg>
  );
}

/** Petakan status kesehatan keuangan ke ekspresi maskot. */
export function moodFromStatus(status: "aman" | "waspada" | "bahaya"): MascotMood {
  if (status === "aman") return "senang";
  if (status === "waspada") return "waspada";
  return "sedih";
}
