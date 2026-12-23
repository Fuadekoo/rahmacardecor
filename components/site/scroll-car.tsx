const BODY =
  "M44 168 40 122Q40 106 47 98L62 48Q66 35 84 32C150 23 260 21 318 28Q340 31 356 45L410 90C470 94 530 101 562 113Q584 121 588 142L590 166Q590 178 578 178H543A51 51 0 0 0 441 178H191A51 51 0 0 0 89 178H56Q45 178 44 168Z";
const GLASS = "M80 91 92 53Q95 45 106 44C160 37 260 35 312 40Q328 42 340 53L386 91Z";
const SPOKES = [0, 72, 144, 216, 288];

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 176)`}>
      <circle r="42" fill="#000" stroke="#4a4f55" strokeWidth="4" />
      <g className="scroll-car-wheel">
        <circle r="26" fill="#16181a" stroke="#c9ced2" strokeWidth="5" />
        {SPOKES.map((angle) => <path key={angle} d="M0 0V-26" stroke="#c9ced2" strokeWidth="7" transform={`rotate(${angle})`} />)}
      </g>
    </g>
  );
}

/**
 * The wrapped car from the logo film. It drives along the bottom edge of the
 * header as the page scrolls and sews a line behind it. Styles: globals.css.
 */
export function ScrollCar() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px h-6 overflow-hidden">
      <div className="scroll-car-line absolute inset-x-0 bottom-0"><div className="stitch" /></div>
      <div className="scroll-car absolute inset-0">
        <svg viewBox="30 18 570 202" className="absolute bottom-[3px] left-0 h-[17px] w-12">
          <path d={BODY} fill="var(--brand)" />
          <path d="M45 162H590L588 178H46Z" fill="#26292c" />
          <path d={GLASS} fill="#0b0d0f" />
          <path d="M166 38 160 92M268 36 272 92" stroke="var(--brand)" strokeWidth="9" />
          <path d="M552 112Q578 118 586 138L560 132Q550 124 552 112Z" fill="#fff" />
          <path d="M42 106 58 102 60 128 41 132Z" fill="#d9342a" />
          <Wheel x={140} />
          <Wheel x={492} />
        </svg>
      </div>
    </div>
  );
}
