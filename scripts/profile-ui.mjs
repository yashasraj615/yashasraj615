import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const themes = {
  dark: { bg:'#0C121A', panel:'#131E2B', card:'#192A38', line:'#2B4353', ink:'#ECF3F5', muted:'#A3B9C5', teal:'#73E2C4', blue:'#81B6F6', soft:'#112D30' },
  light: { bg:'#F4F8FA', panel:'#FFFFFF', card:'#ECF3F7', line:'#C5D5DF', ink:'#152C3E', muted:'#486273', teal:'#087F6C', blue:'#2869B3', soft:'#E0F2EC' },
}
const sans = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif"
const mono = "ui-monospace,'Cascadia Code',Consolas,monospace"

function header(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="350" viewBox="0 0 960 350" role="img" aria-labelledby="title description">
<title id="title">Yashas Raj S — Software Developer</title>
<desc id="description">Web, Android, desktop, and interactive worlds. An original illustration connects a browser interface, a phone, and a developer terminal.</desc>
<defs>
  <linearGradient id="surface" x2="1" y2="1"><stop stop-color="${t.bg}"/><stop offset="1" stop-color="${t.soft}"/></linearGradient>
  <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".65" fill="${t.line}"/></pattern>
</defs>
<style>
text{font-family:${sans}}.mono{font-family:${mono}}
.flow{stroke-dasharray:4 7;animation:travel 7s linear infinite}
@keyframes travel{to{stroke-dashoffset:-110}}
@media(prefers-reduced-motion:reduce){.flow{animation:none}}
</style>
<rect x=".5" y=".5" width="959" height="349" rx="20" fill="url(#surface)" stroke="${t.line}"/>
<rect x="555" y="1" width="380" height="348" fill="url(#grid)"/>
<rect x="40" y="42" width="4" height="22" rx="2" fill="${t.teal}"/>
<text class="mono" x="58" y="58" font-size="13" letter-spacing="1.5" fill="${t.muted}">YASHASRAJ.COM</text>
<text x="40" y="124" font-size="49" font-weight="700" letter-spacing="-1.7" fill="${t.ink}">Yashas Raj S</text>
<text x="42" y="166" font-size="24" fill="${t.teal}">Software developer.</text>
<text x="42" y="208" font-size="17" fill="${t.muted}">From an idea to an app you can use.</text>
<line x1="42" y1="242" x2="460" y2="242" stroke="${t.line}"/>
<text x="42" y="277" font-size="16" font-weight="600" fill="${t.ink}">Web</text>
<circle cx="89" cy="272" r="2" fill="${t.teal}"/>
<text x="105" y="277" font-size="16" font-weight="600" fill="${t.ink}">Android</text>
<circle cx="183" cy="272" r="2" fill="${t.teal}"/>
<text x="199" y="277" font-size="16" font-weight="600" fill="${t.ink}">Desktop</text>
<circle cx="280" cy="272" r="2" fill="${t.teal}"/>
<text x="296" y="277" font-size="16" font-weight="600" fill="${t.ink}">Game development</text>
<path class="flow" d="M720 148H860V260H744" fill="none" stroke="${t.blue}" stroke-width="1.5"/>
<path class="flow" d="M580 140V285H672" fill="none" stroke="${t.teal}" stroke-width="1.5"/>
<g transform="translate(558 47)">
  <rect width="255" height="165" rx="12" fill="${t.panel}" stroke="${t.line}"/>
  <path d="M0 30H255" stroke="${t.line}"/>
  <circle cx="16" cy="15" r="3" fill="${t.teal}"/><circle cx="27" cy="15" r="3" fill="${t.blue}"/><circle cx="38" cy="15" r="3" fill="${t.muted}" opacity=".5"/>
  <rect x="68" y="11" width="128" height="8" rx="4" fill="${t.card}"/>
  <rect x="15" y="46" width="53" height="103" rx="5" fill="${t.card}"/>
  <path d="M26 60h30M26 72h22M26 84h26" stroke="${t.muted}" opacity=".55" stroke-width="3" stroke-linecap="round"/>
  <rect x="81" y="46" width="157" height="55" rx="6" fill="${t.soft}"/>
  <path d="m94 84 24-14 23 7 22-15 24 7 23-15" stroke="${t.teal}" stroke-width="2" fill="none"/>
  <rect x="81" y="113" width="71" height="36" rx="6" fill="${t.card}"/><rect x="164" y="113" width="74" height="36" rx="6" fill="${t.card}"/>
  <path d="M93 125h32M93 136h44M177 125h42M177 136h26" stroke="${t.muted}" opacity=".45" stroke-width="3" stroke-linecap="round"/>
</g>
<g transform="translate(644 191)">
  <rect width="192" height="114" rx="10" fill="${t.panel}" stroke="${t.line}"/>
  <path d="M0 27H192" stroke="${t.line}"/>
  <text class="mono" x="13" y="18" font-size="10" fill="${t.muted}">~/workspace</text>
  <path d="m15 46 5 4-5 4" stroke="${t.teal}" fill="none" stroke-width="2"/>
  <text class="mono" x="30" y="54" font-size="11" fill="${t.ink}">build · test · ship</text>
  <path d="M16 73h105M16 85h145M16 97h82" stroke="${t.blue}" opacity=".5" stroke-width="3" stroke-linecap="round"/>
</g>
<g transform="translate(820 103)">
  <rect width="89" height="153" rx="15" fill="${t.panel}" stroke="${t.line}" stroke-width="2"/>
  <rect x="28" y="9" width="33" height="5" rx="2.5" fill="${t.line}"/>
  <circle cx="20" cy="34" r="6" fill="${t.teal}" opacity=".85"/>
  <path d="M34 32h35M34 38h20" stroke="${t.muted}" stroke-width="2" stroke-linecap="round"/>
  <rect x="11" y="53" width="56" height="24" rx="6" fill="${t.card}"/><path d="M18 62h37M18 69h24" stroke="${t.muted}" stroke-width="2" stroke-linecap="round"/>
  <rect x="25" y="85" width="53" height="24" rx="6" fill="${t.soft}"/><path d="M33 94h34M33 101h23" stroke="${t.teal}" stroke-width="2" stroke-linecap="round"/>
  <rect x="11" y="119" width="67" height="18" rx="9" fill="${t.card}"/><circle cx="67" cy="128" r="4" fill="${t.blue}"/>
</g>
</svg>\n`
}

for (const [mode, theme] of Object.entries(themes)) {
  writeFileSync(join(root, 'assets', `profile-header-${mode}.svg`), header(theme))
}
