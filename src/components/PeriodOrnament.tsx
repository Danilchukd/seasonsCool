import type { Season, SeasonPeriod } from '../types/media';

interface PeriodOrnamentProps {
  period: SeasonPeriod;
  location?: 'sidebar' | 'header';
}

/** Small original vector motifs; no external assets or animation dependencies. */
export default function PeriodOrnament({
  period,
  location = 'sidebar',
}: PeriodOrnamentProps) {
  const season = period.split('_')[0] as Season;
  const festive = period === 'winter_pre_new_year' || period === 'winter_holidays';
  const holiday = period === 'winter_holidays';
  const afterHoliday = period === 'winter_post_new_year';
  const bloom = period === 'spring_bloom' || period === 'spring_late';
  const summerLate = period === 'summer_late';
  const autumnRain = period === 'autumn_late';
  const ornamentCount = festive ? (holiday ? 5 : 3) : 0;

  return (
    <svg
      className={'period-ornament period-ornament--' + location}
      viewBox="0 0 260 116"
      aria-hidden="true"
      focusable="false"
    >
      {season === 'winter' && (
        <g>
          <path
            d="M-5 18 Q75 25 139 8 Q205 -3 267 18"
            fill="none"
            stroke="#815c38"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {Array.from({ length: afterHoliday ? 11 : 17 }, (_, i) => {
            const x = 7 + i * (afterHoliday ? 23 : 15);
            const y = 18 + Math.sin(i / 3) * 7;
            return (
              <g key={i}>
                <path
                  d={'M' + x + ' ' + y + ' l-13 22 M' + x + ' ' + y + ' l11 25'}
                  stroke="#527b59"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d={'M' + (x - 3) + ' ' + (y + 6) + ' l-16 8 M' + (x + 4) + ' ' + (y + 7) + ' l14 9'}
                  stroke="#7ea181"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
          {Array.from({ length: ornamentCount }, (_, i) => (
            <g key={i}>
              <path
                d={'M' + (42 + i * 44) + ' 22 v' + (18 + i % 2 * 11)}
                stroke="#d7a975"
                strokeWidth="1.5"
              />
              <circle
                cx={42 + i * 44}
                cy={50 + i % 2 * 11}
                r={holiday ? 11 : 9}
                fill={i % 2 ? '#f4c578' : '#b83f43'}
                stroke="#f6db9d"
                strokeWidth="1.3"
              />
              <path
                d={'M' + (38 + i * 44) + ' ' + (46 + i % 2 * 11) + ' l3 -3'}
                stroke="#fff1d2"
                strokeWidth="1.6"
                opacity=".8"
              />
            </g>
          ))}
          {holiday && <path d="M130 58 l5 12 13 1 -10 8 3 12 -11 -7 -11 7 3 -12 -10 -8 13 -1Z" fill="#ffe2a1" opacity=".92" />}
          {!festive && Array.from({ length: 5 }, (_, i) => (
            <g key={i} transform={'translate(' + (24 + i * 49) + ' ' + (59 + i % 2 * 19) + ')'} stroke="#dcecf4" strokeWidth="2" opacity=".75">
              <path d="M-8 0 H8 M0 -8 V8 M-6 -6 L6 6 M-6 6 L6 -6" />
            </g>
          ))}
        </g>
      )}

      {season === 'spring' && (
        <g>
          <path d="M-8 103 Q78 80 135 36 Q195 8 273 11" fill="none" stroke="#69805c" strokeWidth="6" strokeLinecap="round" />
          {Array.from({ length: 12 }, (_, i) => {
            const x = 15 + i * 21;
            const y = 94 - i * 7 + (i > 6 ? (i - 6) * 5 : 0);
            return (
              <g key={i}>
                <path d={'M' + x + ' ' + y + ' l-9 -16'} stroke="#77965b" strokeWidth="2" />
                <ellipse cx={x - 9} cy={y - 16} rx="9" ry="5" transform={'rotate(-34 ' + (x - 9) + ' ' + (y - 16) + ')'} fill="#9db77c" />
                {(bloom || i % 3 === 0) && (
                  <g transform={'translate(' + x + ' ' + (y - 18) + ')'}>
                    {Array.from({ length: 5 }, (_, p) => (
                      <ellipse
                        key={p}
                        cx="0" cy="-8" rx={bloom ? 5 : 3} ry={bloom ? 8 : 5}
                        transform={'rotate(' + (p * 72) + ')'}
                        fill={period === 'spring_late' ? '#f8eab9' : '#f7bec7'}
                      />
                    ))}
                    <circle r="3" fill="#d6aa59" />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      )}

      {season === 'summer' && (
        <g>
          <circle cx="217" cy="29" r={summerLate ? 16 : 21} fill="#f3ce77" opacity=".88" />
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d="M217 0 V-10"
              transform={'rotate(' + (i * 30) + ' 217 29)'}
              stroke="#f6d88c" strokeWidth="3" strokeLinecap="round"
              opacity={summerLate ? '.55' : '.85'}
            />
          ))}
          <path d="M-7 100 Q59 50 131 93 Q192 115 270 72" fill="none" stroke={summerLate ? '#b49a5e' : '#739a55'} strokeWidth="5" />
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={'translate(' + (10 + i * 21) + ' ' + (89 - Math.sin(i / 2) * 15) + ')'}>
              <path d="M0 0 l-7 -17" stroke="#879b55" strokeWidth="2" />
              <ellipse cx="-8" cy="-17" rx={summerLate ? 4 : 8} ry={summerLate ? 10 : 5} transform="rotate(-35 -8 -17)" fill={summerLate ? '#e5c181' : '#a9bb70'} />
              {i % 4 === 1 && <g>
                <circle cx="0" cy="-20" r="7" fill="#e6ad58" />
                <circle cx="0" cy="-20" r="3" fill="#745329" />
              </g>}
            </g>
          ))}
          {summerLate && Array.from({ length: 5 }, (_, i) => (
            <circle key={i} cx={29 + i * 49} cy={22 + i % 2 * 18} r="2.8" fill="#ffe8a6" className="period-ornament-glimmer" />
          ))}
        </g>
      )}

      {season === 'autumn' && (
        <g>
          <path d="M-5 20 Q86 18 153 38 T265 11" fill="none" stroke="#885336" strokeWidth="6" strokeLinecap="round" />
          {Array.from({ length: autumnRain ? 8 : 13 }, (_, i) => {
            const x = 14 + i * (autumnRain ? 32 : 20);
            const y = 26 + Math.sin(i / 2.5) * 14;
            return (
              <g key={i}>
                <path d={'M' + x + ' ' + y + ' l-6 17'} stroke="#96603a" strokeWidth="2" />
                <path d={'M' + (x - 6) + ' ' + (y + 18) + ' q-16 -9 -12 7 q7 10 14 -5 q7 13 14 2 q3 -11 -12 -6Z'}
                  fill={i % 2 ? '#d9a051' : '#b76436'}
                  opacity={autumnRain ? '.6' : '.95'}
                />
              </g>
            );
          })}
          {period === 'autumn_golden' && (
            <g>
              <path d="M132 28 V68" stroke="#d7a16b" strokeWidth="2" />
              <rect x="120" y="69" width="24" height="27" rx="4" fill="#483b31" stroke="#d4ab72" strokeWidth="2" />
              <rect x="126" y="74" width="12" height="15" rx="2" fill="#f7c66a" className="period-ornament-glimmer" />
            </g>
          )}
          {autumnRain && Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={'M' + (16 + i * 25) + ' ' + (66 + i % 3 * 11) + ' l-5 11'} stroke="#b2b9c5" strokeWidth="2" opacity=".65" />
          ))}
        </g>
      )}
    </svg>
  );
}
