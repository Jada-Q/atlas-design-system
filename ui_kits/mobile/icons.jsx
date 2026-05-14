/* Lucide-style icons. ATLAS has no icon system of its own —
   these are a flagged substitute (1.5px stroke, currentColor). */

const IconBase = ({ children, size = 20, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="1.5"
       strokeLinecap="round" strokeLinejoin="round" {...rest}>
    {children}
  </svg>
);

const IconList    = (p) => <IconBase {...p}><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><circle cx="4" cy="6" r="0.5"/><circle cx="4" cy="12" r="0.5"/><circle cx="4" cy="18" r="0.5"/></IconBase>;
const IconMap     = (p) => <IconBase {...p}><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14"/><path d="M15 6v14"/></IconBase>;
const IconBars    = (p) => <IconBase {...p}><path d="M3 3v18h18"/><path d="M7 15v4"/><path d="M12 9v10"/><path d="M17 6v13"/></IconBase>;
const IconSearch  = (p) => <IconBase {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></IconBase>;
const IconFilter  = (p) => <IconBase {...p}><path d="M3 6h18"/><path d="M6 12h12"/><path d="M10 18h4"/></IconBase>;
const IconBack    = (p) => <IconBase {...p}><path d="m15 18-6-6 6-6"/></IconBase>;
const IconChev    = (p) => <IconBase {...p} size={14}><path d="m9 18 6-6-6-6"/></IconBase>;
const IconPin     = (p) => <IconBase {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></IconBase>;
const IconShare   = (p) => <IconBase {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/></IconBase>;
const IconTrend  = (p) => <IconBase {...p}><path d="M3 3v18h18"/><path d="M7 17l4-6 4 2 4-7"/></IconBase>;

Object.assign(window, {
  IconList, IconMap, IconBars, IconSearch, IconFilter,
  IconBack, IconChev, IconPin, IconShare, IconTrend
});
