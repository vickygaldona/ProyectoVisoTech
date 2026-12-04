export const GLOBAL_CSS = `
:root{--aurora-color1:rgba(18,168,242,0.28);--aurora-color2:rgba(47,91,240,0.28)}
html{scroll-behavior:smooth;background:#050d24}
@keyframes vt-pulse{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.7;transform:scale(1.05)}}
@keyframes vt-wave{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@keyframes vt-twinkle{0%,100%{opacity:0}50%{opacity:var(--peak,.6)}}
@keyframes vt-fade{from{opacity:0}to{opacity:1}}
.vt-pulse{animation:vt-pulse var(--vt-dur,10s) infinite}
.vt-star{opacity:0;animation:vt-twinkle var(--vt-dur,3s) ease-in-out var(--vt-delay,0s) infinite}
.vt-wave-a{animation:vt-wave 40s linear infinite reverse;will-change:transform}
.vt-wave-b{animation:vt-wave 28s linear infinite;will-change:transform}
.vt-fade-in{animation:vt-fade 1.2s ease-out both}
.vt-paused,.vt-paused *{animation-play-state:paused !important}
html.vt-cursor,html.vt-cursor *{cursor:none !important}
html.vt-cursor input,html.vt-cursor textarea{cursor:text !important}html.vt-cursor select{cursor:pointer !important}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .vt-pulse,.vt-wave-a,.vt-wave-b{animation:none}
  .vt-fade-in{animation:none}
  .vt-star{animation:none;opacity:.35}
}
`;
