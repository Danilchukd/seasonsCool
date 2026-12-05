import type { Season, SeasonPeriod } from '../types/media';
import { getSceneImage } from '../config/seasonScenes';

interface SeasonWindowProps {
  period: SeasonPeriod;
}

type SeasonalScene = {
  label: string;
  sky: [string, string];
  horizon: string;
  landscape: string;
  light: string;
  skyOrb: string;
  mood: 'night' | 'morning' | 'day' | 'sunset';
};

const SCENES: Record<SeasonPeriod, SeasonalScene> = {
  winter_early: {
    label: 'Ранняя зима: первый снег в тихом городке',
    sky: ['#0f203f', '#657e99'], horizon: '#7c93ad', landscape: '#d8e6f4',
    light: '#ffcb82', skyOrb: '#f1efdf', mood: 'night',
  },
  winter_pre_new_year: {
    label: 'Предновогодняя ночь: каток, нарядная ёлка и огни',
    sky: ['#07152f', '#294e73'], horizon: '#52738d', landscape: '#d2e8f6',
    light: '#ffc36c', skyOrb: '#ffefd4', mood: 'night',
  },
  winter_holidays: {
    label: 'Новогодние праздники: огни, фейерверк и оживлённый каток',
    sky: ['#100f37', '#354c87'], horizon: '#657bb1', landscape: '#e5eafa',
    light: '#ffe084', skyOrb: '#fff2d6', mood: 'night',
  },
  winter_post_new_year: {
    label: 'После праздников: тихий каток и снежный рассвет',
    sky: ['#385a7b', '#a8bed2'], horizon: '#ced9e4', landscape: '#edf2f8',
    light: '#ffe2b5', skyOrb: '#f7d8b8', mood: 'morning',
  },
  spring_early: {
    label: 'Ранняя весна: проталины и первые солнечные лучи',
    sky: ['#839eb8', '#e7d6b3'], horizon: '#a4b9a2', landscape: '#83976d',
    light: '#f9dda4', skyOrb: '#ffe1a1', mood: 'morning',
  },
  spring_bloom: {
    label: 'Цветущая весна: сад в нежно-розовых цветах',
    sky: ['#86bfd2', '#fce1c4'], horizon: '#90c0a2', landscape: '#76a36b',
    light: '#fff2be', skyOrb: '#ffedb9', mood: 'day',
  },
  spring_late: {
    label: 'Поздняя весна: яркий майский парк',
    sky: ['#70b3d3', '#f5e6b8'], horizon: '#91bd88', landscape: '#5d995c',
    light: '#ffeab5', skyOrb: '#fff0bd', mood: 'day',
  },
  summer_early: {
    label: 'Начало лета: зелёные берега и спокойное озеро',
    sky: ['#67b6da', '#daedc0'], horizon: '#87b994', landscape: '#59914b',
    light: '#ffdf86', skyOrb: '#fff0ae', mood: 'day',
  },
  summer_peak: {
    label: 'Разгар лета: солнечный берег и паруса на воде',
    sky: ['#459ad0', '#f9dca0'], horizon: '#70b3a5', landscape: '#4c935c',
    light: '#fadb8e', skyOrb: '#fff5c3', mood: 'day',
  },
  summer_late: {
    label: 'Конец лета: тёплый закат над озером',
    sky: ['#755a83', '#f2b17b'], horizon: '#d39182', landscape: '#6f8e54',
    light: '#ffc381', skyOrb: '#ffd7aa', mood: 'sunset',
  },
  autumn_early: {
    label: 'Ранняя осень: парк в первых золотых красках',
    sky: ['#71879b', '#efd0a0'], horizon: '#b2a57a', landscape: '#a27d48',
    light: '#ffc88b', skyOrb: '#ffdda3', mood: 'sunset',
  },
  autumn_golden: {
    label: 'Золотая осень: фонари, листья и тыквы',
    sky: ['#3d3650', '#d48553'], horizon: '#b77559', landscape: '#8b5a3d',
    light: '#ffb864', skyOrb: '#ffd5ab', mood: 'sunset',
  },
  autumn_late: {
    label: 'Поздняя осень: дождливый вечер и тёплые окна',
    sky: ['#1e2b40', '#65717b'], horizon: '#777980', landscape: '#615848',
    light: '#ffb36b', skyOrb: '#c4b8ac', mood: 'night',
  },
};

export function resolveScenePeriod(
  season: Season,
  isCurrentSeason: boolean,
): SeasonPeriod {
  if (!isCurrentSeason) {
    switch (season) {
      case 'winter': return 'winter_pre_new_year';
      case 'spring': return 'spring_bloom';
      case 'summer': return 'summer_peak';
      case 'autumn': return 'autumn_golden';
    }
  }

  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  if (season === 'winter') {
    if (month === 11) return day <= 3 ? 'winter_early' : 'winter_pre_new_year';
    if (month === 0) return day <= 8 ? 'winter_holidays' : 'winter_post_new_year';
    return 'winter_post_new_year';
  }
  if (season === 'spring') {
    return month === 2 ? 'spring_early' : month === 3 ? 'spring_bloom' : 'spring_late';
  }
  if (season === 'summer') {
    return month === 5 ? 'summer_early' : month === 6 ? 'summer_peak' : 'summer_late';
  }
  return month === 8 ? 'autumn_early' : month === 9 ? 'autumn_golden' : 'autumn_late';
}

const STARS = Array.from({ length: 42 }, (_, index) => ({
  x: (index * 127 + 17) % 740 + 10,
  y: (index * 73 + 29) % 185 + 13,
  size: index % 5 === 0 ? 2 : 1,
}));

const SNOW = Array.from({ length: 65 }, (_, index) => ({
  x: (index * 139 + 51) % 760,
  y: (index * 87 + 9) % 465,
  size: 0.9 + (index % 4) * 0.4,
}));

const RINK_CROWD = Array.from({ length: 24 }, (_, index) => ({
  x: 95 + (index * 79) % 530,
  y: 352 + (index * 37) % 73,
  size: .58 + (index % 5) * .095,
  coat: ['#bd4750', '#326689', '#b77b35', '#477b65', '#81659a'][index % 5],
}));

const TREE_LIGHTS = Array.from({ length: 27 }, (_, index) => {
  const y = 182 + (index * 41) % 125;
  const halfWidth = Math.min(64, 13 + (y - 160) * .34);
  const x = 561 + (((index * 61) % 100) / 50 - 1) * halfWidth;
  return {
    x,
    y,
    color: ['#ffe28a', '#f79870', '#9fdde1'][index % 3],
  };
});

function VillageScene({
  period,
  scene,
}: {
  period: SeasonPeriod;
  scene: SeasonalScene;
}) {
  const holiday = period === 'winter_holidays';
  const festive = period === 'winter_pre_new_year' || holiday;
  const late = period === 'winter_post_new_year';
  const early = period === 'winter_early';

  return (
    <>
      <g className="scene-distant-village">
        <path d="M0 279 L55 226 112 278 148 246 208 286 295 235 360 281 441 231 509 278 570 247 650 280 713 234 760 278 V350 H0Z" fill="#26394c" opacity=".8" />
        <path d="M0 310 L0 246 48 246 48 218 93 218 93 303 123 303 123 254 163 254 163 220 202 220 202 306 245 306 245 251 291 251 291 303 360 303 360 259 411 259 411 301 458 301 458 241 504 241 504 308 760 308 V359 H0Z" fill="#33465d" />
        <path d="M-10 246 L49 201 107 246Z M111 254 L163 211 214 254Z M234 251 L290 214 345 251Z M439 243 L480 206 523 243Z" fill="#dde2e8" />
        {Array.from({ length: 19 }, (_, i) => (
          <rect key={i} x={12 + i * 38} y={257 + (i % 3) * 11} width="10" height="16" rx="2" fill={scene.light} opacity={i % 4 === 0 && late ? .22 : .8} />
        ))}
      </g>
      <path d="M0 308 Q123 283 243 309 T497 303 T760 305 V470 H0Z" fill={scene.horizon} />
      <path d="M0 336 Q186 304 355 337 T760 318 V470 H0Z" fill={scene.landscape} />

      <g className="scene-fir-woods">
        {[34, 71, 232, 276, 695, 738].map((x, i) => {
          const y = 316 + (i % 3) * 9;
          const size = i % 2 === 0 ? 1 : .75;
          return (
            <g key={x} transform={'translate(' + x + ' ' + y + ') scale(' + size + ')'}>
              <rect x="-4" y="-7" width="8" height="25" fill="#5c4a3e" />
              <path d="M0 -120 -42 -32 -28 -34 -53 3 48 3 29 -33 42 -32Z" fill="#1e4c4a" />
              <path d="M0 -120 -21 -78 19 -78Z M-34 -46 -46 -19 40 -19Z M-47 -4 48 3 -48 3Z" fill="#e1eff5" opacity=".86" />
            </g>
          );
        })}
      </g>

      <g className="scene-ice-rink">
        <ellipse cx="371" cy="388" rx="298" ry="70" fill="#9dbbc9" opacity=".95" stroke="#fcf3dc" strokeWidth="6" />
        <ellipse cx="370" cy="392" rx="280" ry="55" fill="#b8dce8" opacity=".75" />
        <path d="M128 389 Q339 341 595 397 M170 410 Q385 361 563 424 M274 351 Q313 407 379 447" fill="none" stroke="#e9f4f4" strokeWidth="2" opacity=".55" />
      </g>
      {RINK_CROWD.filter((_, index) => !late || index % 3 === 0).filter((_, index) => !early || index % 2 === 0).map((person, i) => (
        <g key={i} transform={'translate(' + person.x + ' ' + person.y + ') scale(' + person.size + ')'} className="scene-skater">
          <ellipse cx="0" cy="12" rx="8" ry="2" fill="#789faf" opacity=".45" />
          <path d="M-5 0 L-8 12 M5 0 L9 12" fill="none" stroke="#29394e" strokeWidth="3" strokeLinecap="round" />
          <path d="M-7 -16 L-14 -7 M7 -16 L13 -6" stroke={person.coat} strokeWidth="4" strokeLinecap="round" />
          <rect x="-7" y="-18" width="14" height="18" rx="4" fill={person.coat} />
          <circle cx="0" cy="-24" r="6.3" fill="#efb994" />
          <path d="M-7 -27 Q0 -37 7 -27" fill="none" stroke="#71537a" strokeWidth="6" strokeLinecap="round" />
          <path d="M-12 12 L-5 12 M7 12 L14 12" stroke="#ecf1f3" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}

      <g className="scene-christmas-tree">
        <rect x="554" y="302" width="13" height="35" rx="4" fill="#66503d" />
        <path d="M561 136 510 224 529 222 485 290 504 289 473 318 650 318 620 288 638 290 595 221 614 223Z" fill={late ? '#27545d' : '#1a6255'} />
        <path d="M561 136 530 197 548 189 520 230 538 222 509 275 531 268 491 311 629 311 590 269 611 276 585 223 600 229 574 190 589 197Z" fill="#2b7567" opacity=".8" />
        <path d="M535 193 561 137 586 193 M511 244 Q563 252 609 244 M495 295 Q561 308 628 295" fill="none" stroke="#dbe9df" strokeWidth="5" opacity=".75" />
        {festive && (
          <>
            <path d="M538 202 Q561 213 588 203 M514 245 Q560 270 610 243 M494 294 Q564 322 627 294" fill="none" stroke="#f8d182" strokeWidth="3.5" />
            {TREE_LIGHTS.map((light, i) => (
              <circle key={i} cx={light.x} cy={light.y} r={i % 3 === 0 ? 4 : 3} fill={light.color} className="scene-tree-light" style={{ animationDelay: '-' + (i % 7) + 's' }} />
            ))}
            <path d="m561 121 4 11 12 .2-9.5 7 3.5 12-10-7-10 7 3.5-12-9.5-7 12-.2Z" fill="#ffe698" className="scene-tree-light" />
          </>
        )}
        {holiday && <path d="M474 321 H645 M487 329 H633" stroke="#ffdda5" strokeWidth="4" strokeDasharray="9 8" />}
      </g>
      {festive && (
        <g className="scene-light-garland">
          <path d="M0 215 Q240 263 489 211" fill="none" stroke="#ad936c" strokeWidth="2.5" />
          {Array.from({ length: 20 }, (_, i) => (
            <circle key={i} cx={15 + i * 24} cy={217 + Math.sin(i / 19 * Math.PI) * 22} r="3.7" fill={i % 3 === 0 ? '#f3a75c' : '#ffe4a0'} className="scene-tree-light" />
          ))}
        </g>
      )}
      {holiday && (
        <g className="scene-fireworks" fill="none" stroke="#ffd394" strokeWidth="2.4">
          {[130, 365].map((x, i) => (
            <g key={x} transform={'translate(' + x + ' ' + (110 + i * 27) + ')'}>
              {Array.from({ length: 10 }, (_, n) => {
                const a = n * Math.PI / 5;
                return <path key={n} d={'M' + (Math.cos(a) * 10) + ' ' + (Math.sin(a) * 10) + ' L' + (Math.cos(a) * 32) + ' ' + (Math.sin(a) * 32)} />;
              })}
            </g>
          ))}
        </g>
      )}
    </>
  );
}

function SpringScene({ period }: { period: SeasonPeriod }) {
  const early = period === 'spring_early';
  const bloom = period === 'spring_bloom';
  const colors = early ? ['#9ca98b', '#b0b3a3'] : bloom ? ['#f3adc2', '#ffe1dd'] : ['#a7d47c', '#ecdf8e'];
  return (
    <>
      <path d="M0 270 Q140 215 295 266 T610 250 T760 253 V470 H0Z" fill="#698575" />
      <path d="M0 310 Q170 262 358 312 T760 281 V470 H0Z" fill={early ? '#81937d' : '#619766'} />
      <path d="M0 402 Q153 332 314 374 T760 345 V470 H0Z" fill={early ? '#8a9779' : '#80ae6e'} />
      <path d="M259 470 Q380 382 760 358 L760 470Z" fill="#d0b38b" opacity=".66" />
      <path d="M340 470 Q399 381 510 346" fill="none" stroke="#f5ddaf" strokeWidth="8" opacity=".6" />
      {[125, 548, 686].map((x, i) => (
        <g key={i} transform={'translate(' + x + ' ' + (355 - i * 10) + ')'}>
          <path d="M0 55 Q-6 -38 0 -99 M-1 -47 -48 -76 M2 -66 43 -100 M-2 -18 50 -48" fill="none" stroke="#69543f" strokeWidth="12" strokeLinecap="round" />
          {(early ? [0, 3] : Array.from({ length: 14 }, (_, n) => n)).map((n) => (
            <circle key={n} cx={((n * 37) % 122) - 60} cy={-55 - ((n * 31) % 75)} r={early ? 7 : 12 + n % 4} fill={colors[n % colors.length]} opacity={early ? .7 : .93} />
          ))}
        </g>
      ))}
      {!early && Array.from({ length: 45 }, (_, i) => (
        <g key={i} transform={'translate(' + ((i * 73) % 760) + ' ' + (363 + ((i * 23) % 105)) + ')'}>
          <path d="M0 0 V-10" stroke="#417342" strokeWidth="2" />
          <circle cy="-12" r="4" fill={i % 4 === 0 ? '#fae5a5' : '#f5d0ca'} />
        </g>
      ))}
      {early && <path d="M9 406 Q94 402 137 419 M571 419 Q656 408 743 432" fill="none" stroke="#f1f5ee" strokeWidth="9" opacity=".8" />}
      <g fill="#4a5853" opacity=".9">
        {Array.from({ length: 5 }, (_, i) => (
          <path key={i} d={'M' + (302 + i * 29) + ' ' + (126 + i * 9) + ' q8 -10 15 0 q8 -10 15 0'} fill="none" stroke="#4a5853" strokeWidth="2" />
        ))}
      </g>
    </>
  );
}

function SummerScene({ period }: { period: SeasonPeriod }) {
  const late = period === 'summer_late';
  const peak = period === 'summer_peak';
  return (
    <>
      <path d="M0 250 Q153 180 309 252 T635 237 T760 252 V470 H0Z" fill="#4c8069" />
      <path d="M0 294 Q201 254 383 296 T760 271 V470 H0Z" fill="#639d70" />
      <path d="M0 316 Q246 305 456 305 T760 320 V470 H0Z" fill={late ? '#a57b6b' : '#6fa6a7'} />
      <path d="M0 349 Q178 322 378 357 T760 352 V470 H0Z" fill={late ? '#d9ac8c' : '#93cdce'} />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={'M' + (i * 66) + ' ' + (355 + i % 3 * 20) + ' q31 -7 57 0'} fill="none" stroke="#d7f0d7" strokeWidth="2.5" opacity=".5" />
      ))}
      <path d="M0 368 Q150 359 249 395 T509 448 T760 447 V470 H0Z" fill="#668e4c" />
      <path d="M0 415 Q148 390 260 423 T523 457 T760 465 V470 H0Z" fill="#90aa59" />
      <g>
        <rect x="92" y="345" width="6" height="58" fill="#68472d" />
        <path d="M99 344 L147 372 99 372Z" fill={peak ? '#fff1c7' : '#f7e4c4'} />
        <path d="M96 341 L54 368 96 368Z" fill="#dc9966" />
      </g>
      {[660, 704].map((x, i) => (
        <g key={x} transform={'translate(' + x + ' ' + (378 + i * 7) + ')'}>
          <path d="M0 34 L0 -74" stroke="#5b6540" strokeWidth="8" />
          <path d="M0 -78 Q-62 -141 -114 -77 Q-59 -98 0 -78 Q44 -141 97 -82 Q50 -102 0 -78Z" fill="#4c8c52" />
        </g>
      ))}
      <g className="scene-boat">
        <path d="M365 341 L465 341 450 354 384 354Z" fill="#80563f" />
        <path d="M418 343 V283" stroke="#604635" strokeWidth="4" />
        <path d="M414 285 L366 330 414 330Z" fill="#faf0d5" />
      </g>
      {late && Array.from({ length: 15 }, (_, i) => (
        <circle key={i} cx={100 + (i * 59) % 560} cy={280 + (i * 47) % 146} r={i % 3 === 0 ? 3 : 1.8} fill="#fbe4a7" className="scene-firefly" style={{ animationDelay: '-' + i % 6 + 's' }} />
      ))}
      {!late && (
        <g className="scene-kite">
          <path d="M200 86 220 107 200 129 179 107Z" fill="#eab46b" stroke="#f4dcaa" strokeWidth="2" />
          <path d="M200 128 Q237 162 212 198 T248 239" fill="none" stroke="#fff4e0" strokeWidth="2" strokeDasharray="4 5" />
        </g>
      )}
    </>
  );
}

function AutumnScene({ period, light }: { period: SeasonPeriod; light: string }) {
  const rainy = period === 'autumn_late';
  const golden = period === 'autumn_golden';
  return (
    <>
      <path d="M0 270 Q159 235 320 271 T610 259 T760 257 V470 H0Z" fill="#594e49" />
      <path d="M0 334 Q180 296 372 321 T760 310 V470 H0Z" fill="#786347" />
      <path d="M0 414 Q270 353 478 385 T760 372 V470 H0Z" fill={rainy ? '#514f4d' : '#8c643f'} />
      <path d="M253 470 Q362 382 571 350 L760 470Z" fill={rainy ? '#929297' : '#b28e65'} opacity=".68" />
      {[77, 255, 651].map((x, i) => (
        <g key={x} transform={'translate(' + x + ' ' + (350 - i % 2 * 22) + ')'}>
          <path d="M0 50 L0 -150 M0 -100 L-61 -148 M0 -76 L66 -135 M0 -41 L-49 -76" stroke="#4c3025" strokeWidth="13" strokeLinecap="round" fill="none" />
          {!rainy && Array.from({ length: 16 }, (_, n) => (
            <circle key={n} cx={(n * 47) % 144 - 72} cy={-132 + (n * 29) % 95} r={11 + n % 7} fill={n % 3 === 0 ? '#f0a94e' : n % 3 === 1 ? '#c16c39' : '#a15d3a'} opacity=".9" />
          ))}
        </g>
      ))}
      <g className="scene-lamppost">
        <path d="M507 378 V213" stroke="#242526" strokeWidth="8" />
        <path d="M479 216 Q508 191 533 216Z" fill="#25272a" />
        <rect x="492" y="214" width="31" height="34" rx="3" fill={light} opacity=".92" className="scene-lamp" />
        <path d="M484 250 H529 M501 210 V248 M515 210 V248" stroke="#292527" strokeWidth="5" />
        <ellipse cx="507" cy="375" rx="59" ry="15" fill={light} opacity=".21" />
      </g>
      <g className="scene-park-bench" stroke="#3d2c25" strokeWidth="5" fill="#7a5035">
        <rect x="333" y="355" width="100" height="14" rx="3" />
        <rect x="338" y="335" width="90" height="15" rx="3" />
        <path d="M350 368 L341 394 M416 368 L426 394" />
      </g>
      {golden && (
        <g>
          {[316, 338, 360].map((x, i) => (
            <ellipse key={x} cx={x} cy={401 - i % 2 * 3} rx="13" ry="11" fill="#dd803d" stroke="#89532e" strokeWidth="2" />
          ))}
        </g>
      )}
      {rainy ? (
        <g>
          {Array.from({ length: 58 }, (_, i) => (
            <path key={i} d={'M' + (i * 59 % 760) + ' ' + (i * 101 % 440) + ' l-9 22'} stroke="#d4d7da" strokeWidth="1.5" opacity=".47" className="scene-rain" />
          ))}
          <path d="M550 379 V340 M525 346 Q551 312 579 345Z" fill="#a75b53" stroke="#362f32" strokeWidth="3" />
        </g>
      ) : (
        <>
          {Array.from({ length: 24 }, (_, i) => (
            <ellipse key={i} cx={i * 47 % 750} cy={170 + i * 59 % 250} rx="6" ry="3" transform={'rotate(' + (i * 19) + ' ' + (i * 47 % 750) + ' ' + (170 + i * 59 % 250) + ')'} fill={i % 2 ? '#f2ae54' : '#cb7542'} opacity=".8" className="scene-leaf" />
          ))}
        </>
      )}
    </>
  );
}

export default function SeasonWindow({ period }: SeasonWindowProps) {
  const season = period.split('_')[0] as Season;
  const scene = SCENES[period];
  const isWinter = season === 'winter';
  const isNight = scene.mood === 'night';
  const isRain = period === 'autumn_late';
  const illustratedBackground = getSceneImage(period);

  return (
    <div className={'season-window season-window--' + season} data-period={period}>
      <div className="season-window-scenery">
        {illustratedBackground ? (
          <img
            className="season-window-artwork"
            src={illustratedBackground}
            alt={scene.label}
          />
        ) : (
        <svg viewBox="0 0 760 470" role="img" aria-label={scene.label} preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={scene.sky[0]} />
              <stop offset="100%" stopColor={scene.sky[1]} />
            </linearGradient>
            <radialGradient id="scene-glow">
              <stop offset="0%" stopColor={scene.light} stopOpacity=".5" />
              <stop offset="100%" stopColor={scene.light} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="scene-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity=".11" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity=".08" />
            </linearGradient>
          </defs>
          <rect width="760" height="470" fill="url(#scene-sky)" />
          <circle cx={isWinter ? 629 : 597} cy={isWinter ? 80 : 95} r="115" fill="url(#scene-glow)" />
          <circle cx={isWinter ? 629 : 597} cy={isWinter ? 80 : 95} r={isWinter ? 30 : 39} fill={scene.skyOrb} opacity=".95" />

          {(isNight || isWinter) && STARS.map((star, i) => (
            <circle key={i} cx={star.x} cy={star.y} r={star.size} fill="#fff5df" opacity={i % 4 === 0 ? .9 : .5} className="scene-star" />
          ))}

          {season === 'winter' && <VillageScene period={period} scene={scene} />}
          {season === 'spring' && <SpringScene period={period} />}
          {season === 'summer' && <SummerScene period={period} />}
          {season === 'autumn' && <AutumnScene period={period} light={scene.light} />}

          {isWinter && SNOW.map((flake, i) => (
            <circle key={i} cx={flake.x} cy={flake.y} r={flake.size} fill="#fffaf0" opacity={i % 4 === 0 ? .85 : .55} className="scene-snowflake" style={{ animationDelay: '-' + i % 9 + 's' }} />
          ))}
          <rect width="760" height="470" fill="url(#scene-glass)" />
        </svg>
        )}
      </div>
      <div className="season-window-frame" aria-hidden="true">
        <div className="season-window-cross-vertical" />
        <div className="season-window-cross-horizontal" />
        <div className="season-window-frost season-window-frost--left" />
        <div className="season-window-frost season-window-frost--right" />
      </div>
      <div className="season-window-curtain season-window-curtain--left" aria-hidden="true" />
      <div className="season-window-curtain season-window-curtain--right" aria-hidden="true" />
      <div className="season-window-sill" aria-hidden="true">
        <span className="season-window-candle">✦</span>
      </div>
      <div className="season-window-caption" aria-hidden="true">
        {isRain ? '☂' : isWinter ? '❄' : season === 'spring' ? '✿' : season === 'summer' ? '☀' : '🍂'}
      </div>
    </div>
  );
}
