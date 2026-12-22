export type TechItem = {
  id: string;
  label: string;
  accent: string;
  glow: string;
  icon: React.ReactNode;
};

export const TECH_STACK: TechItem[] = [
  {
    id: "js",
    label: "JavaScript",
    accent: "#f7df1e",
    glow: "rgba(247,223,30,0.28)",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#f7df1e" />
        <path
          d="M13.2 16.9c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.2 0-1.1.8-1.9 2.1-1.9.9 0 1.6.3 2 1.1l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6.9.9l.4.2c1.3.5 2 1.1 2 2.3 0 1.3-1 2.1-2.4 2.1-1.3 0-2.2-.6-2.6-1.5l1.2-.7Zm-4.6.1c.2.4.4.7.9.7.5 0 .8-.2.8-.9v-4.8h1.5v4.8c0 1.5-.9 2.1-2.1 2.1-1.1 0-1.8-.6-2.2-1.3l1.1-.6Z"
          fill="#0b151b"
        />
      </svg>
    ),
  },
  {
    id: "ts",
    label: "TypeScript",
    accent: "#3178c6",
    glow: "rgba(49,120,198,0.34)",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178c6" />
        <path
          d="M11.6 12.1H9.4v5.7H7.9v-5.7H5.7v-1.3h5.9v1.3Zm1.7 4.4c.4.2.9.4 1.5.4.6 0 .9-.2.9-.6 0-.3-.2-.5-.9-.8-.9-.3-1.6-.8-1.6-1.8 0-1.1.9-1.9 2.3-1.9.6 0 1.2.1 1.6.3l-.4 1.2c-.3-.2-.7-.3-1.2-.3-.5 0-.8.2-.8.5 0 .3.3.5 1 .8 1 .4 1.5.9 1.5 1.8 0 1.1-.9 1.9-2.4 1.9-.7 0-1.4-.2-1.8-.4l.3-1.1Z"
          fill="#eef8fb"
        />
      </svg>
    ),
  },
  {
    id: "next",
    label: "Next.js",
    accent: "#eef8fb",
    glow: "rgba(238,248,251,0.28)",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#0b151b" stroke="#eef8fb" strokeWidth="1.4" />
        <path d="M9 16.2V8.2l7.9 10.1" stroke="#eef8fb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.2 8.2v4.6" stroke="#eef8fb" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "react",
    label: "React",
    accent: "#34dbe6",
    glow: "rgba(52,219,230,0.36)",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="#34dbe6" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#34dbe6" strokeWidth="1.35" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#34dbe6" strokeWidth="1.35" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#34dbe6" strokeWidth="1.35" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: "node",
    label: "Node.js",
    accent: "#68a063",
    glow: "rgba(104,160,99,0.34)",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
        <path
          d="M12 2.4 20.3 7.2v9.6L12 21.6l-8.3-4.8V7.2L12 2.4Z"
          fill="rgba(104,160,99,0.18)"
          stroke="#68a063"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M10.2 15.2v-5l3.8 4.4v-4.4"
          stroke="#9ee098"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "nest",
    label: "NestJS",
    accent: "#e0234e",
    glow: "rgba(224,35,78,0.32)",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
        <path
          d="M12 2.8c4.9 0 8.9 3.6 9.3 8.3.2 2.5-.7 4.9-2.4 6.7-1.7 1.8-4.1 2.9-6.9 2.9-4.1 0-7.7-2.4-9-6.1 1.6.9 3.6.8 5.1-.2-.8-1.4-.9-3.1-.1-4.5.9-1.6 2.6-2.5 4.4-2.4-1-.9-2.3-1.4-3.7-1.3 1-1.8 2.1-3.4 3.3-3.4Z"
          fill="rgba(224,35,78,0.22)"
          stroke="#e0234e"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="14.2" cy="11.2" r="1.3" fill="#ff6b8b" />
      </svg>
    ),
  },
];
