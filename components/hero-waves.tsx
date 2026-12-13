/*
  ヒーローの背景：墨絵（筆）風の波の線
  - 各線は別々の <svg>。筆のかすれ（feTurbulence + feDisplacementMap）は一度だけ描かれ、
    アニメーションは位置を動かすだけなので軽い
  - 線は左右と下だけ。見出しの後ろには置かない
  - スマホでは小さく・薄く。右上の線は出さない
  - 「動きを減らす」設定では止まる（globals.css）
*/

type BrushProps = {
  id: string;
  viewBox: string;
  d: string;
  color: string;
  seed: number;
  /** ゆがみの強さ（大きいほど筆の縁が荒れる） */
  roughness?: number;
};

function BrushStroke({ id, viewBox, d, color, seed, roughness = 26 }: BrushProps) {
  return (
    <svg viewBox={viewBox} className="block h-auto w-full overflow-visible" focusable="false">
      <defs>
        <filter id={id} x="-10%" y="-40%" width="120%" height="180%" colorInterpolationFilters="sRGB">
          {/* 1) 形の縁をゆがませる */}
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.035" numOctaves={3} seed={seed} result="warp" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="warp"
            scale={roughness}
            xChannelSelector="R"
            yChannelSelector="G"
            result="shape"
          />
          {/* 2) 筆のかすれ（横向きの細いすじ） */}
          <feTurbulence type="fractalNoise" baseFrequency="0.005 0.13" numOctaves={3} seed={seed + 7} result="bristle" />
          <feColorMatrix
            in="bristle"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.4 0 0 0 -1.05"
            result="bristleMask"
          />
          <feComposite in="shape" in2="bristleMask" operator="in" result="ink" />
          {/* 3) 墨がにじんだような、やわらかい縁 */}
          <feGaussianBlur in="ink" stdDeviation="0.9" />
        </filter>
      </defs>
      <path d={d} fill={color} filter={`url(#${id})`} />
    </svg>
  );
}

export function HeroWaves() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 opacity-55 md:opacity-100">
      {/* 下：横に長くうねる波 */}
      <div className="brush-wave brush-wave-a absolute -bottom-[2%] -left-[30%] w-[160%] opacity-[0.14] md:-left-[5%] md:w-[110%] md:opacity-[0.16]">
        <BrushStroke
          id="brush-a"
          seed={3}
          color="#8fb3ff"
          viewBox="-80 660 1600 240"
          d="M -60 762 C 180 690, 360 700, 560 760 C 760 822, 980 800, 1180 728 C 1300 688, 1400 690, 1500 708 L 1500 736 C 1400 722, 1300 728, 1186 772 C 980 852, 750 872, 545 806 C 350 746, 180 748, -60 796 Z"
        />
      </div>

      {/* 左：波頭のような弧 */}
      <div className="brush-wave brush-wave-b absolute bottom-[10%] -left-[18%] w-[70%] opacity-[0.1] md:top-[50%] md:bottom-auto md:-left-[2%] md:w-[28%] md:opacity-[0.12]">
        <BrushStroke
          id="brush-b"
          seed={11}
          roughness={22}
          color="#ffffff"
          viewBox="-100 400 530 310"
          d="M -80 642 C 40 520, 160 430, 300 418 C 362 413, 402 438, 412 470 C 382 452, 342 447, 302 454 C 182 474, 72 562, -40 692 Z"
        />
      </div>

      {/* 右：上から下へ返す波（PC のみ） */}
      <div className="brush-wave brush-wave-c absolute top-[45%] -right-[2%] hidden w-[26%] opacity-[0.14] md:block">
        <BrushStroke
          id="brush-c"
          seed={21}
          roughness={22}
          color="#8fb3ff"
          viewBox="1150 280 390 350"
          d="M 1520 300 C 1400 330, 1280 400, 1200 500 C 1168 540, 1160 582, 1176 612 C 1182 572, 1202 540, 1232 510 C 1312 430, 1412 372, 1532 352 Z"
        />
      </div>
    </div>
  );
}
