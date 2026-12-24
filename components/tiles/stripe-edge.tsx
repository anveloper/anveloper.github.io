const STRIPES = 9;
const PITCH = 13;

/** 면의 위쪽 가장자리가 가로선으로 흩어진다. 부모는 relative/sticky 여야 한다 */
export const StripeEdge = ({ color }: { color: string }) => (
  <svg
    aria-hidden
    viewBox={`0 0 1 ${STRIPES * PITCH}`}
    preserveAspectRatio="none"
    fill={color}
    className="pointer-events-none absolute inset-x-0 bottom-full w-full"
    style={{ height: STRIPES * PITCH }}
  >
    {Array.from({ length: STRIPES }, (_, i) => (
      <rect key={i} width={1} y={i * PITCH + (PITCH - i - 2)} height={i + 2} />
    ))}
  </svg>
);
