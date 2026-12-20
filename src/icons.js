/* Hand-drawn icon set: [soft fill layer, line layer] on a 24px grid */
const P={
home:['M5 10.5L12 5l7 5.5V20H5z','M3 11l9-7.5 9 7.5M5 10v10h5v-5.5h4V20h5V10'],
book:['M12 7c-2.500-2-6-2-8.500-1v12c2.500-1 6-1 8.500 1z','M12 7c-2.5-2-6-2-8.5-1v12c2.5-1 6-1 8.5 1 2.500-2 6-2 8.500-1V6C18 5 14.500 5 12 7v12'],
compass:['M16 8l-2.300 5.700L8 16l2.300-5.700z','M12 3a9 9 0 100 18 9 9 0 000-18zM16 8l-2.3 5.7L8 16l2.3-5.7z'],
beads:['M12 2.500a2.200 2.200 0 110 4.400 2.200 2.200 0 010-4.400z','M12 2.7a2 2 0 110 4 2 2 0 010-4zM18 6.5a2 2 0 110 4 2 2 0 010-4zM17 13a2 2 0 110 4 2 2 0 010-4zM7 13a2 2 0 110 4 2 2 0 010-4zM6 6.5a2 2 0 110 4 2 2 0 010-4zM12 16.5V19M10 22l2-3 2 3'],
grid:['M4 4h7v7H4zM13 13h7v7h-7z','M5.5 4h4A1.5 1.5 0 0111 5.5v4A1.5 1.5 0 019.5 11h-4A1.5 1.5 0 014 9.500v-4A1.500 1.500 0 015.500 4zM17 4a3.500 3.500 0 110 7 3.500 3.500 0 010-7zM7.500 13a3.500 3.500 0 110 7 3.500 3.500 0 010-7zM14.500 13h4a1.500 1.500 0 011.500 1.500v4a1.500 1.500 0 01-1.500 1.500h-4a1.500 1.500 0 01-1.500-1.500v-4a1.500 1.500 0 011.500-1.500z'],
mosque:['M6 12c0-3.500 4-4.500 6-7 2 2.500 6 3.500 6 7z','M6 12c0-3.5 4-4.5 6-7 2 2.5 6 3.5 6 7M5 12h14v9H5zM10 21v-3a2 2 0 014 0v3M12 5V2.5M2.5 21V9M21.5 21V9'],
moon:['M20 14.500A8.500 8.500 0 019.500 4 8.500 8.500 0 1020 14.500z','M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5zM17 3v4M15 5h4'],
sun:['M12 8a4 4 0 110 8 4 4 0 010-8z','M12 8a4 4 0 110 8 4 4 0 010-8zM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.8 1.8M17.2 17.2L19 19M5 19l1.8-1.8M17.2 6.8L19 5'],
dawn:['M7 17a5 5 0 0110 0z','M3 17h18M7 17a5 5 0 0110 0M12 4v5M9.5 6.5L12 4l2.500 2.500M4.500 11l1.800 1.500M19.500 11l-1.800 1.500M7 21h10'],
hands:['M5 11l4 4v5H6l-3-5z','M10 21v-5l-3-3V6a1.5 1.5 0 013 0v5M14 21v-5l3-3V6a1.5 1.5 0 00-3 0v5M10 21l-4-1-3-5V9M14 21l4-1 3-5V9'],
coins:['M5 7c0-1.700 2.200-3 5-3s5 1.300 5 3-2.200 3-5 3-5-1.300-5-3z','M5 7c0-1.7 2.2-3 5-3s5 1.3 5 3-2.2 3-5 3-5-1.3-5-3zM5 7v5c0 1.7 2.2 3 5 3M5 12v5c0 1.7 2.2 3 5 3M15 7v3M15 12a4.5 4.5 0 110 9 4.5 4.5 0 010-9z'],
check:['M4 4h16v16H4z','M7 3.5h10A3.5 3.5 0 0120.500 7v10a3.500 3.500 0 01-3.500 3.500H7A3.500 3.500 0 013.500 17V7A3.500 3.500 0 017 3.500zM8 12.500l2.800 2.800L16.500 9.500'],
bulb:['M12 3a6 6 0 013.500 11v3h-7v-3A6 6 0 0112 3z','M12 3a6 6 0 013.5 11v3h-7v-3A6 6 0 0112 3zM9.5 20.5h5'],
gear:['M12 9a3 3 0 110 6 3 3 0 010-6z','M4 7h10M18 7h2M4 17h2M10 17h10M16 4.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM8 14.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5z'],
palette:['M12 3a9 9 0 000 18c3 0 1-3 2.500-4.500S21 16 21 12a9 9 0 00-9-9z','M12 3a9 9 0 000 18c3 0 1-3 2.5-4.5S21 16 21 12a9 9 0 00-9-9zM7.5 11h.01M10 7.5h.01M14.500 7.500h.01M17 11h.01'],
globe:['M12 3c5 5 5 13 0 18-5-5-5-13 0-18z','M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18z'],
pin:['M12 3a7 7 0 017 7c0 5-7 11-7 11S5 15 5 10a7 7 0 017-7z','M12 3a7 7 0 017 7c0 5-7 11-7 11S5 15 5 10a7 7 0 017-7zM12 7.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5z'],
bell:['M6 17v-6a6 6 0 0112 0v6z','M6 17v-6a6 6 0 0112 0v6l2 1H4zM10 21h4'],
mic:['M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3z','M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5.5 11a6.5 6.5 0 0013 0M12 17.5V21'],
phone:['M6 3h3l2 5-2.500 1.500a11 11 0 006 6L16 13l5 2v3a3 3 0 01-3 3A15 15 0 013 6a3 3 0 013-3z','M6 3h3l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v3a3 3 0 01-3 3A15 15 0 013 6a3 3 0 013-3z'],
calendar:['M4 5h16v5H4z','M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2zM4 10h16M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01'],
pen:['M4 20l1-5L16 4l4 4L9 19z','M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4'],
cloud:['M7 18a4.500 4.500 0 010-9 5.500 5.500 0 0110.500 1.500A3.800 3.800 0 0117 18z','M7 18a4.5 4.5 0 010-9 5.5 5.5 0 0110.5 1.5A3.8 3.8 0 0117 18zM9 21h.01M13 21h.01'],
kaaba:['M4 8l8-4 8 4v4H4z','M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9M4 11.500l8 4 8-4'],
heart:['M12 20S4 15 4 9.500A4.300 4.300 0 0112 7a4.300 4.300 0 018 2.500C20 15 12 20 12 20z','M12 20S4 15 4 9.5A4.3 4.3 0 0112 7a4.3 4.3 0 018 2.5C20 15 12 20 12 20z'],
star:['M12 6l1.800 4.200L18 12l-4.200 1.800L12 18l-1.800-4.200L6 12l4.200-1.800z','M6 6h12v12H6zM12 3.500L20.500 12 12 20.500 3.500 12z'],
users:['M9 5a3.500 3.500 0 110 7 3.500 3.500 0 010-7z','M9 5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM3 20a6 6 0 0112 0M16 5.5a3 3 0 010 6M17 14.5a5.500 5.500 0 014 5.500'],
play:['M8 5l11 7-11 7z','M8 5l11 7-11 7z'],
shield:['M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z','M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-4.5'],
bag:['M5 8h14l1 13H4z','M5 8h14l1 13H4zM8.500 10V7a3.500 3.500 0 017 0v3'],
leaf:['M5 19C4 9 11 4 20 4c0 9-5 16-15 15z','M5 19C4 9 11 4 20 4c0 9-5 16-15 15zM4 21c3-7 7-9 11-11'],
back:['','M15 5l-7 7 7 7'],next:['','M9 5l7 7-7 7'],close:['','M6 6l12 12M18 6L6 18'],plus:['','M12 5v14M5 12h14'],
search:['M11 4a7 7 0 110 14 7 7 0 010-14z','M11 4a7 7 0 110 14 7 7 0 010-14zM16 16l5 5'],
mark:['M6 3h12v18l-6-4-6 4z','M6 3h12v18l-6-4-6 4z'],share:['','M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1'],reset:['','M4 12a8 8 0 102.5-5.800M4 3v4h4']};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path class="f" d="${P[n][0]}"/><path class="l" d="${P[n][1]}"/></svg>`;
const gem=(n,c='')=>`<span class="gem ${c}">${ic(n)}</span>`;
const LOGO=`<svg viewBox="0 0 100 100" aria-label="Logo"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46d68a"/><stop offset="1" stop-color="#0b6b3c"/></linearGradient><linearGradient id="au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#d9a93d"/><stop offset="1" stop-color="#f6dc8a"/></linearGradient></defs><path d="M50 24c5 9 27 17 27 39H23c0-22 22-30 27-39z" fill="url(#lg)" stroke="url(#au)" stroke-width="2"/><path d="M50 26v36M38 36c-6 8-7 17-6 26M62 36c6 8 7 17 6 26" stroke="url(#au)" stroke-width="1.3" fill="none" opacity=".7"/><rect x="18" y="63" width="64" height="7" rx="2" fill="url(#au)"/><path d="M25 70h50v18H62v-8a5 5 0 00-10 0v8h-4v-8a5 5 0 00-10 0v8H25z" fill="url(#au)"/><path d="M53 4a10 10 0 106 15 8 8 0 11-6-15z" fill="url(#au)"/></svg>`;
const SKY=`<svg class="sky" viewBox="0 0 360 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 90V70h30V40l5-10 5 10v30h30V58h20c0-14 18-18 24-30 6 12 24 16 24 30h10V50c0-20 26-24 32-42 6 18 32 22 32 42v8h10c0-14 18-18 24-30 6 12 24 16 24 30h20v12h30V40l5-10 5 10v30h30v20z"/></svg>`;
const CATIC=[[/quran|tafs|kanzul/i,'book'],[/kitab|book|library|blog|dictionary|fatawa|hadith|arabi/i,'book'],[/namaz|masjid|azan/i,'mosque'],[/tasbeeh|zikr|durood/i,'beads'],[/dua|walidain/i,'hands'],[/qibla|naqsha|travel/i,'compass'],[/hajj/i,'kaaba'],[/roza|ramzan|muharram|eid|khwaab|milad/i,'moon'],[/zakat|finance|sadqa|currency|business|virasat|job/i,'coins'],[/shop|food|pro$/i,'bag'],[/calendar|planner|routine|event/i,'calendar'],[/quiz|science|university|madrasa|course|ai |technology/i,'bulb'],[/naat|video|live|podcast|radio|tv|ringtone|stream/i,'play'],[/family|nikah|bach|khawateen|social|forum|rishta|parosi|sahaba|aulia|silsila|mentor|counsel|ulama/i,'users'],[/emergency/i,'phone'],[/security|setting|data/i,'shield'],[/sehat|mahol|sukoon/i,'leaf'],[/weather/i,'cloud'],[/journal|art|diary/i,'pen']];
const catIcon=n=>(CATIC.find(c=>c[0].test(n))||[0,'star'])[1];
