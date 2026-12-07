export function GraduationCapIllustration({ className = 'w-16 h-16' }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft halo */}
      <circle cx="40" cy="40" r="34" fill="#FCE7F0" fillOpacity="0.85" />
      <circle
        cx="40"
        cy="40"
        r="30"
        stroke="#D4A853"
        strokeOpacity="0.35"
        strokeDasharray="3 4"
        strokeWidth="1.2"
      />
      {/* Cap base */}
      <path
        d="M23 39V49.5C23 53.5 30.6 57 40 57C49.4 57 57 53.5 57 49.5V39"
        fill="#E5D4F9"
        stroke="#9B7BC7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cap top diamond */}
      <path
        d="M40 23L65 34.5L40 46L15 34.5L40 23Z"
        fill="#F3B8D1"
        stroke="#C4648F"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Tassel */}
      <path
        d="M40 34.5L58 40V52"
        stroke="#D4A853"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="58" cy="54" r="3" fill="#D4A853" />
      <circle cx="40" cy="34.5" r="2.2" fill="#D4A853" />
      {/* Tiny sparkles */}
      <path
        d="M19 20L20.3 23.2L23.5 24.5L20.3 25.8L19 29L17.7 25.8L14.5 24.5L17.7 23.2L19 20Z"
        fill="#D4A853"
        fillOpacity="0.8"
      />
      <path
        d="M62 18L63 20.4L65.4 21.4L63 22.4L62 24.8L61 22.4L58.6 21.4L61 20.4L62 18Z"
        fill="#D977A0"
        fillOpacity="0.7"
      />
    </svg>
  )
}

export function EnvelopeHeartIllustration({ className = 'w-20 h-20' }) {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="44" cy="44" r="38" fill="#FCE7F0" fillOpacity="0.9" />
      {/* Envelope body */}
      <rect
        x="18"
        y="30"
        width="52"
        height="34"
        rx="7"
        fill="#FFFFFF"
        stroke="#E49AB9"
        strokeWidth="2.2"
      />
      {/* Envelope flap */}
      <path
        d="M20 33L44 50L68 33"
        stroke="#E49AB9"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Heart seal */}
      <path
        d="M44 52.5C44 52.5 36.5 47.4 36.5 42.3C36.5 39.7 38.5 37.8 40.9 37.8C42.3 37.8 43.4 38.5 44 39.6C44.6 38.5 45.7 37.8 47.1 37.8C49.5 37.8 51.5 39.7 51.5 42.3C51.5 47.4 44 52.5 44 52.5Z"
        fill="#D977A0"
      />
      {/* Sparkles */}
      <path
        d="M24 21L25.2 24L28.2 25.2L25.2 26.4L24 29.4L22.8 26.4L19.8 25.2L22.8 24L24 21Z"
        fill="#D4A853"
      />
      <path
        d="M66 19L67 21.5L69.5 22.5L67 23.5L66 26L65 23.5L62.5 22.5L65 21.5L66 19Z"
        fill="#9B7BC7"
      />
    </svg>
  )
}

export function FloatingDoodles() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* Top-left flower */}
      <svg
        className="absolute top-6 left-4 sm:left-10 w-10 h-10 text-rose-soft/65 animate-float-slow"
        viewBox="0 0 40 40"
        fill="currentColor"
      >
        <circle cx="20" cy="11" r="6" />
        <circle cx="29" cy="20" r="6" />
        <circle cx="20" cy="29" r="6" />
        <circle cx="11" cy="20" r="6" />
        <circle cx="20" cy="20" r="4.5" fill="#F4E4C1" />
      </svg>

      {/* Top-right sparkle */}
      <svg
        className="absolute top-12 right-6 sm:right-14 w-7 h-7 text-gold/65 animate-float-gentle"
        viewBox="0 0 28 28"
        fill="currentColor"
      >
        <path d="M14 2L16.5 11.5L26 14L16.5 16.5L14 26L11.5 16.5L2 14L11.5 11.5L14 2Z" />
      </svg>

      {/* Mid-left heart */}
      <svg
        className="absolute top-1/2 -left-1 sm:left-8 w-8 h-8 text-lilac/55 animate-float-gentle"
        viewBox="0 0 32 32"
        fill="currentColor"
      >
        <path d="M16 27C16 27 5 19.8 5 12.2C5 8.5 7.9 5.5 11.5 5.5C13.6 5.5 15.3 6.5 16 8.1C16.7 6.5 18.4 5.5 20.5 5.5C24.1 5.5 27 8.5 27 12.2C27 19.8 16 27 16 27Z" />
      </svg>

      {/* Bottom-right flower */}
      <svg
        className="absolute bottom-10 right-5 sm:right-12 w-11 h-11 text-lilac/50 animate-float-slow"
        viewBox="0 0 40 40"
        fill="currentColor"
      >
        <circle cx="20" cy="11" r="5.5" />
        <circle cx="29" cy="20" r="5.5" />
        <circle cx="20" cy="29" r="5.5" />
        <circle cx="11" cy="20" r="5.5" />
        <circle cx="20" cy="20" r="4" fill="#FCE7F0" />
      </svg>

      {/* Bottom-left sparkle */}
      <svg
        className="absolute bottom-16 left-7 sm:left-16 w-6 h-6 text-gold/55 animate-float-slow"
        viewBox="0 0 28 28"
        fill="currentColor"
      >
        <path d="M14 2L16.2 11.8L26 14L16.2 16.2L14 26L11.8 16.2L2 14L11.8 11.8L14 2Z" />
      </svg>
    </div>
  )
}
