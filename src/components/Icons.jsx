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
export const Phone = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
)
export const WhatsApp = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.5 5.1 5.3-1.4A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.2 8.2 0 1 1 7 3.9zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.03 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.47-.29z" /></svg>
)
