const STRIPES = 9;
const PITCH = 13;

/** 올라오는 카드의 위쪽 가장자리. 움직이는 동안만 펼쳐지고 멈추면 접힌다 (`.scan-stripes`) */
export const StripeEdge = ({ color }: { color: string }) => (
  <svg
    aria-hidden
    viewBox={`0 0 1 ${STRIPES * PITCH}`}
    preserveAspectRatio="none"
    fill={color}
    className="scan-stripes"
    style={{ height: STRIPES * PITCH }}
  >
    {Array.from({ length: STRIPES }, (_, i) => (
      <rect key={i} width={1} y={i * PITCH + (PITCH - i - 2)} height={i + 2} />
    ))}
  </svg>
);
