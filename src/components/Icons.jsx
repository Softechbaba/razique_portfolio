const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const Arrow = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const ArrowUp = () => (
  <svg viewBox="0 0 24 24" {...s} width="16" height="16"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
)
export const Download = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M12 4v12M6 11l6 6 6-6M5 20h14" /></svg>
)
export const Sun = () => (
  <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
)
export const Moon = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
)
export const Menu = ({ open }) => (
  <svg viewBox="0 0 24 24" {...s}>{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
)
export const Quote = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M8 7H5v5h3v5H5M19 7h-3v5h3v5h-3" /></svg>
)
export const External = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
)
export const Plus = ({ open }) => (
  <svg viewBox="0 0 24 24" {...s}><path d="M5 12h14" />{!open && <path d="M12 5v14" />}</svg>
)
export const Copy = () => (
  <svg viewBox="0 0 24 24" {...s}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></svg>
)
export const Check = () => (
  <svg viewBox="0 0 24 24" {...s} width="16" height="16"><path d="M5 12l5 5 9-10" /></svg>
)
export const LinkedIn = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM10 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21H10z" /></svg>
)
export const Mail = () => (
  <svg viewBox="0 0 24 24" {...s}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
)
export const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 7.3H22l-6.3 4.6 2.4 7.4L12 16.8l-6.1 4.5 2.4-7.4L2 9.3h7.8z" /></svg>
)
export const Medal = () => (
  <svg className="medal" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="24" cy="29" r="11" /><circle cx="24" cy="29" r="6.5" strokeDasharray="2 2" /><path d="M17 19L12 4h8l4 9 4-9h8l-5 15" /></svg>
)
