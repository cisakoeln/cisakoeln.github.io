#!/bin/sh
# usage: make.sh <variant a|b> <out.png>
cat > /tmp/yalda-$1.html <<HTML
<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: N; src: url(file://$PWD/node_modules/@fontsource/noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-700-normal.woff2) format("woff2"); }
html,body{margin:0;width:1200px;height:1200px;background:#fff;overflow:hidden}
.w{position:absolute;inset:0;display:grid;place-items:center;transform:translateY(-130px)}
span{font-family:N;font-size:430px;color:#8e1b2c;line-height:1;direction:rtl}
svg{position:absolute;left:0;top:0;transform:translateY(-130px)}
</style></head><body>
<div class="w"><span>&#x649;لدا</span></div>
<svg width="1200" height="1200" viewBox="0 0 1200 1200">
  <defs>
    <radialGradient id="seed" cx="38%" cy="32%" r="75%">
      <stop offset="0" stop-color="#e0485f"/><stop offset=".55" stop-color="#b0162f"/><stop offset="1" stop-color="#7a0d20"/>
    </radialGradient>
  </defs>
  <!-- two pomegranate seeds instead of the dots of the ye -->
  <g transform="translate(774 944) rotate(-28) scale(.92)">
    <path d="M0,-36 C20,-30 26,-6 22,12 C18,30 -18,30 -22,12 C-26,-6 -20,-30 0,-36Z" fill="url(#seed)"/>
    <ellipse cx="-7" cy="-14" rx="5" ry="9" fill="#fff" opacity=".55" transform="rotate(20)"/>
  </g>
  <g transform="translate(840 938) rotate(22) scale(.92)">
    <path d="M0,-36 C20,-30 26,-6 22,12 C18,30 -18,30 -22,12 C-26,-6 -20,-30 0,-36Z" fill="url(#seed)"/>
    <ellipse cx="-7" cy="-14" rx="5" ry="9" fill="#fff" opacity=".55" transform="rotate(20)"/>
  </g>
  $( [ "$1" = b ] && cat <<'CROWN'
  <!-- small pomegranate crown on the top of the lam -->
  <g transform="translate(748 462) rotate(14)" fill="#8e1b2c">
    <path d="M-30,6 L-26,-26 L-14,-6 L-6,-34 L0,-8 L6,-34 L14,-6 L26,-26 L30,6 Z"/>
  </g>
CROWN
)
</svg></body></html>
HTML
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=1200,1200 --virtual-time-budget=3000 --screenshot=$PWD/$2 file:///tmp/yalda-$1.html 2>/dev/null
