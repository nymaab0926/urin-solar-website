// Labelled illustrations used when the owner has not supplied a photograph.
const defs = `<defs>
 <linearGradient id="glass" x2="0.85" y2="1"><stop stop-color="#455875"/><stop offset=".38" stop-color="#16283d"/><stop offset=".55" stop-color="#2b405b"/><stop offset="1" stop-color="#0d1d2b"/></linearGradient>
 <pattern id="cells" width="38" height="19" patternUnits="userSpaceOnUse"><rect x=".4" y=".35" width="37.2" height="18.3" rx="1.6" fill="none" stroke="#90a5bd" stroke-width=".58"/><path d="M2 5h34M2 10h34M2 15h34" stroke="#9ab2cf" opacity=".17" stroke-width=".5"/></pattern>
 <linearGradient id="case" x1="0" x2=".82" y2="1"><stop stop-color="white"/><stop offset=".59" stop-color="#f8fafc"/><stop offset="1" stop-color="#d8e1eb"/></linearGradient>
 <linearGradient id="side"><stop stop-color="#c1ccda"/><stop offset=".8" stop-color="#9daebf"/><stop offset="1" stop-color="#8696a9"/></linearGradient>
 <linearGradient id="metal" x2="0.3" y2="1"><stop stop-color="#fcfcfc"/><stop offset=".46" stop-color="#d2dce5"/><stop offset="1" stop-color="#99adbc"/></linearGradient>
 <linearGradient id="sun" x2=".15" y2="1"><stop stop-color="#ffbf3e"/><stop offset="1" stop-color="#ffe2a9" stop-opacity=".1"/></linearGradient>
 <linearGradient id="shine" x2="1" y2="1"><stop stop-color="white" stop-opacity=".32"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
 <filter id="shadow" x="-60%" y="-70%" width="220%" height="260%"><feGaussianBlur stdDeviation="9"/></filter>
 </defs>`;
const panel = `<path d="M3 0H238L246 6V448L238 454H0Z" fill="#62778d"/><rect width="238" height="454" rx="2" fill="url(#metal)"/><rect x="4" y="4" width="230" height="446" fill="#112438"/><g transform="translate(5 6)"><rect width="228" height="442" fill="url(#glass)"/><rect width="228" height="442" fill="url(#cells)"/><path d="M0 221h228" stroke="#a3b6c8" stroke-width="2"/><path d="M0 0h228v82L0 375Z" fill="url(#shine)" opacity=".55"/></g>`;
function inverter(brand) {
  const dark = brand === 'SOLIS';
  const accent =
    brand === 'SUNGROW'
      ? '#f68d23'
      : brand === 'DEYE'
        ? '#278ad3'
        : brand === 'SOLIS'
          ? '#ff8b21'
          : '#205680';
  return `<g fill="#273748">${[20, 45, 77, 122, 158, 181].map((x) => `<rect x="${x}" y="218" width="14" height="25" rx="4"/><rect x="${x - 2}" y="225" width="18" height="9" rx="2" fill="#536679"/>`).join('')}</g>
 <rect x="15" y="5" width="233" height="216" rx="19" fill="url(#side)"/><path d="M230 32v159" stroke="#65798b" stroke-width="23" stroke-dasharray="2 4"/>
 <rect width="219" height="225" rx="18" fill="url(#case)" stroke="#d3dde6"/><path d="M7 190H210" stroke="#c3cfda"/><path d="M2 18Q2 2 21 2H199" stroke="white" stroke-width="3" fill="none"/>
 <rect x="${dark ? 0 : 68}" y="${dark ? 62 : 58}" width="${dark ? 219 : 83}" height="${dark ? 85 : 106}" rx="${dark ? 0 : 14}" fill="#192b3a"/>
 <rect x="80" y="79" width="59" height="33" rx="3" fill="#0b1821" stroke="#506375"/>
 <path d="M87 101l9-10 8 6 8-8 9 10 10-5" fill="none" stroke="#5ed5de" stroke-width="1.5"/>
 <circle cx="110" cy="130" r="6" stroke="${accent}" stroke-width="2.5" fill="none"/>
 <text x="109" y="36" text-anchor="middle" fill="${accent}" font-family="Arial,sans-serif" font-weight="bold" font-size="12" letter-spacing="1">${brand}</text>
 <circle cx="27" cy="207" r="3" fill="#59ba90"/><circle cx="38" cy="207" r="3" fill="#95a7b3"/>`;
}
const battery = `<rect x="14" y="9" width="225" height="250" rx="12" fill="url(#side)"/><rect x="9" y="248" width="218" height="16" rx="3" fill="#203044"/>
 ${[0, 64, 128, 192].map((y) => `<rect y="${y}" width="212" height="63" rx="7" fill="url(#case)" stroke="#c8d3df"/><path d="M212 ${y + 59}l27 4" stroke="#8395a6"/>`).join('')}
 <rect x="13" y="16" width="183" height="32" rx="6" fill="#1b2b38"/><path d="M29 32h39" stroke="#9de7aa" stroke-dasharray="5 3" stroke-width="4"/><circle cx="178" cy="32" r="6" stroke="#f6b533" fill="none" stroke-width="2"/>`;
const scene = `
 <circle cx="452" cy="215" r="195" fill="url(#sun)"/>
 <g stroke="#fff" fill="none" opacity=".84"><circle cx="452" cy="215" r="218"/><circle cx="452" cy="215" r="245"/></g>
 <ellipse cx="361" cy="458" rx="296" ry="22" fill="#22364c" filter="url(#shadow)" opacity=".22"/>
 <path d="M68 409v35q0 45 300 45t300-45v-35" fill="url(#metal)"/>
 <ellipse cx="368" cy="410" rx="300" ry="46" fill="#f8fbff"/>
 <ellipse cx="363" cy="411" rx="240" ry="23" fill="#233750" filter="url(#shadow)" opacity=".33"/>
 <g transform="matrix(.92 .035 -.19 .79 200 47)">${panel}</g>
 <g transform="matrix(.9 -.035 .02 .87 385 173)">${battery}</g>
 <ellipse cx="307" cy="433" rx="117" ry="13" filter="url(#shadow)" fill="#22303d" opacity=".4"/>
 <g transform="matrix(.88 -.01 0 .84 212 231)">${inverter('SUNGROW')}</g>
 <g fill="#fff"><path d="M159 69l4 15 15 4-15 4-4 15-4-15-15-4 15-4zM616 113l3 11 11 3-11 3-3 11-3-11-11-3 11-3z"/></g>`;
const house = `<path d="M20 220l109-109 109 109v58H20" fill="#bed4e0"/><circle cx="212" cy="80" r="38" fill="#f5ba4a"/><path d="M1 222l128-124 126 124" stroke="#526778" stroke-width="16" fill="none"/><rect x="90" y="204" width="60" height="74" fill="#f5fafc"/><path d="M19 157L96 78h106l-75 79z" fill="url(#glass)" stroke="#8195a6" stroke-width="5"/><path d="M56 157l77-79M94 157l77-79M58 119h105" stroke="#b3cbd6" stroke-width="2"/>`;
const mount = `<path d="M44 255L197 62V255M65 225h165M26 271h198" fill="none" stroke="#5a7281" stroke-width="14"/><path d="M40 251L193 58V251M65 221h165M26 267h198" fill="none" stroke="#c7d4da" stroke-width="10"/>`;
const heater = `<rect x="10" y="60" width="238" height="175" rx="16" fill="url(#case)" stroke="#acc1ce"/><path d="M40 80v126M65 80v126M90 80v126M115 80v126M140 80v126M165 80v126M190 80v126" stroke="#becdd6" stroke-width="10"/><circle cx="220" cy="104" r="10" fill="#e99c30"/>`;
export function illustration(stem) {
  const main = stem === 'hero';
  const drawing = main
    ? scene
    : stem.startsWith('inverter-')
      ? `<g transform="translate(6 32)">${inverter(stem.split('-')[1].toUpperCase())}</g>`
      : stem.startsWith('battery-') || stem.startsWith('sbdu')
        ? `<g transform="translate(10 20)">${battery}</g>`
        : stem.startsWith('longi')
          ? `<g transform="translate(70 12) skewX(-5) scale(.61)">${panel}</g>`
          : stem.startsWith('mount')
            ? mount
            : stem.startsWith('heat')
              ? heater
              : house;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${main ? '720 516' : '260 310'}">${defs}${main ? '' : '<ellipse cx="130" cy="282" rx="106" ry="10" opacity=".22" fill="#213747" filter="url(#shadow)"/>'}${drawing}</svg>`;
}
