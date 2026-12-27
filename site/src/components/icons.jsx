const Svg = ({ size = 24, children, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
    {children}
  </svg>
);

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const SearchIcon = ({ size = 24 }) => (
  <Svg size={size} {...stroke}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5L21 21" />
  </Svg>
);

export const InstagramIcon = ({ size }) => (
  <Svg size={size} {...stroke}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
  </Svg>
);

export const YouTubeIcon = ({ size }) => (
  <Svg size={size}>
    <rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="currentColor" />
    <path d="M10 9v6l5.2-3z" fill="#fff" />
  </Svg>
);

export const SpotifyIcon = ({ size }) => (
  <Svg size={size}>
    <circle cx="12" cy="12" r="11" fill="currentColor" />
    <g fill="none" stroke="#fff" strokeLinecap="round">
      <path d="M6.5 9.2c3.8-1.1 8-.8 11.2 1" strokeWidth="1.9" />
      <path d="M7.2 12.4c3.1-.9 6.4-.6 9.1.9" strokeWidth="1.7" />
      <path d="M7.8 15.4c2.4-.6 4.9-.4 7 .7" strokeWidth="1.5" />
    </g>
  </Svg>
);

export const ArrowRight = ({ size = 18 }) => (
  <Svg size={size} {...stroke}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </Svg>
);

export const ExternalIcon = ({ size = 14 }) => (
  <Svg size={size} {...stroke}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </Svg>
);

export const StarIcon = ({ size = 22 }) => (
  <Svg size={size}>
    <path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z" fill="var(--yellow)" stroke="var(--yellow-deep)" strokeWidth="1" strokeLinejoin="round" />
  </Svg>
);

export const TvIcon = ({ size = 44 }) => (
  <Svg size={size} {...stroke} strokeWidth="1.8">
    <rect x="2.5" y="6.5" width="19" height="13.5" rx="2" />
    <path d="M8 2.5l4 4 4-4" />
    <path d="M10 10.5v5.5l4.6-2.75z" fill="currentColor" />
    <path d="M5.5 22h2M16.5 22h2" />
  </Svg>
);

export const MusicIcon = ({ size = 44 }) => (
  <Svg size={size}>
    <path d="M9 17.5V5.2l11-2.2v12.2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M9 8.2l11-2.2" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <ellipse cx="6" cy="17.8" rx="3.4" ry="2.7" fill="currentColor" />
    <ellipse cx="17" cy="15.4" rx="3.4" ry="2.7" fill="currentColor" />
  </Svg>
);

export const CalendarIcon = ({ size = 104 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="var(--ink)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
    <g transform="rotate(-10 32 34)">
      <rect x="8" y="12" width="48" height="44" rx="6" fill="#fff" />
      <path d="M8 24h48" />
      <path d="M20 6v11M44 6v11" />
      {[0, 1, 2, 3].map((c) =>
        [0, 1, 2].map((r) => (
          <rect key={`${c}${r}`} x={14 + c * 10} y={30 + r * 8} width="6" height="4.5" rx="1" fill="var(--ink)" stroke="none" />
        )),
      )}
    </g>
  </svg>
);

export const SocialLinks = ({ links, size = 30, className = 'social' }) => (
  <div className={className}>
    <a href={links.instagram} target="_blank" rel="noopener" aria-label="Instagram">
      <InstagramIcon size={size} />
    </a>
    <a href={links.spotify} target="_blank" rel="noopener" aria-label="Spotify">
      <SpotifyIcon size={size} />
    </a>
  </div>
);
