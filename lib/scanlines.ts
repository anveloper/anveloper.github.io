/**
 * 가로선만으로 그리는 그림. 줄마다 선 조각 수(SLOTS)가 같아서,
 * 조각의 시작·끝만 옮기면 어떤 모양에서 어떤 모양으로도 이어진다.
 */
export const ROWS = 52;
export const TONES = 3;
const SLOTS = 5;
const SAMPLES = 240;

type Span = [start: number, end: number];
type Point = [x: number, y: number];
type Inside = (x: number, y: number) => boolean;

/** 점들을 이은 두께 있는 선 */
const stroke =
  (width: number, ...lines: Point[][]): Inside =>
  (x, y) =>
    lines.some((line) =>
      line.slice(1).some(([bx, by], i) => {
        const [ax, ay] = line[i];
        const [dx, dy] = [bx - ax, by - ay];
        const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
        return Math.hypot(x - ax - t * dx, y - ay - t * dy) < width;
      })
    );

// 좌표는 -1 ~ 1, y 는 아래로 커진다
const shapes = {
  planet: (x, y) => {
    const [u, v] = [x * 0.98 - y * 0.2, x * 0.2 + y * 0.98];
    const orbit = Math.hypot(u, v / 0.26);
    const front = v > 0;
    const body = Math.hypot(x, y) < 0.56;
    if (orbit > 0.8 && orbit < 1) return true;
    // 앞쪽 고리와 행성 사이를 비워 겹침이 읽히게 한다
    return body && !(front && orbit > 0.66 && orbit < 1.18);
  },
  scope: (x, y) => {
    const d = Math.hypot(x, y);
    const arm = Math.min(Math.abs(x), Math.abs(y)) < 0.045 && d > 0.3 && d < 1;
    return (d > 0.66 && d < 0.8) || arm || d < 0.09;
  },
  code: stroke(
    0.1,
    [
      [-0.5, -0.5],
      [-0.88, 0],
      [-0.5, 0.5],
    ],
    [
      [0.2, -0.68],
      [-0.2, 0.68],
    ],
    [
      [0.5, -0.5],
      [0.88, 0],
      [0.5, 0.5],
    ]
  ),
  an: stroke(
    0.1,
    [
      [-0.9, 0.55],
      [-0.52, -0.55],
      [-0.14, 0.55],
    ],
    [
      [-0.72, 0.2],
      [-0.32, 0.2],
    ],
    [
      [0.16, 0.55],
      [0.16, -0.55],
      [0.86, 0.55],
      [0.86, -0.55],
    ]
  ),
} satisfies Record<string, Inside>;

export type ShapeName = keyof typeof shapes;

/** 한 줄을 훑어 칠할 구간을 찾고, 가장 긴 구간을 나눠 조각 수를 맞춘다 */
const scanRow = (inside: Inside, row: number): Span[] => {
  const y = ((row + 0.5) / ROWS) * 2 - 1;
  const spans: Span[] = [];
  let start: number | null = null;
  for (let i = 0; i <= SAMPLES; i++) {
    const x = (i / SAMPLES) * 2 - 1;
    const on = i < SAMPLES && inside(x, y);
    if (on && start === null) start = x;
    if (!on && start !== null) {
      spans.push([start, x]);
      start = null;
    }
  }
  if (spans.length === 0) return Array.from({ length: SLOTS }, (): Span => [0, 0]);
  while (spans.length < SLOTS) {
    const widest = spans.reduce((best, s, i) => (s[1] - s[0] > spans[best][1] - spans[best][0] ? i : best), 0);
    const [a, b] = spans[widest];
    spans.splice(widest, 1, [a, (a + b) / 2], [(a + b) / 2, b]);
  }
  return spans.slice(0, SLOTS);
};

const cache = new Map<ShapeName, Span[][]>();
const scan = (name: ShapeName) => {
  const hit = cache.get(name);
  if (hit) return hit;
  const rows = Array.from({ length: ROWS }, (_, r) => scanRow(shapes[name], r));
  cache.set(name, rows);
  return rows;
};

/** 0 ~ 1 고정 난수. 서버와 브라우저가 같은 값을 내야 해서 정수 연산만 쓴다 */
const noise = (n: number) => {
  let h = Math.imul(n + 1, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  return ((h ^ (h >>> 13)) >>> 0) / 2 ** 32;
};

export const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

type Scene = {
  width: number;
  height: number;
  /** 흐른 정도 */
  flow: number;
  /** 0 = 흐르는 선, 1 = 첫 모양, 1.5 = 첫 모양과 둘째 모양의 중간 */
  stage: number;
  shapes: ShapeName[];
};

/** 톤별 path `d` */
export const drawScanlines = ({ width, height, flow, stage, shapes: names }: Scene): string[] => {
  const wide = width >= 976;
  const size = wide ? Math.min(width * 0.36, height * 0.62) : Math.min(width * 0.72, height * 0.4);
  const cx = wide ? width * 0.71 : width / 2;
  const cy = wide ? height * 0.53 : 84 + size / 2;

  // 가로로 눕힌 휴대폰처럼 낮은 화면에서는 제목 아래에서 시작한다
  const fieldTop = Math.max(height * 0.56, Math.min(height * 0.85, 330));

  const spanAt = (index: number, row: number, slot: number): [x0: number, x1: number, y: number] => {
    if (index === 0) {
      const id = row * SLOTS + slot;
      const length = 0.04 + noise(id) ** 2 * 0.5;
      const at = noise(id + 999) + flow * (0.4 + noise(row + 5000));
      const x = ((at % 1) * 1.6 - 0.55) * width;
      return [x, x + length * width, mix(fieldTop, height, (row + 0.5) / ROWS)];
    }
    const [a, b] = scan(names[index - 1])[row][slot];
    return [cx + (a * size) / 2, cx + (b * size) / 2, cy + ((row + 0.5) / ROWS - 0.5) * size];
  };

  const from = Math.min(Math.floor(stage), names.length);
  const to = Math.min(from + 1, names.length);
  const paths = Array.from({ length: TONES }, () => "");
  for (let row = 0; row < ROWS; row++) {
    // 위쪽 줄부터 차례로 바뀐다
    const t = clamp((stage - from) * 1.6 - (row / ROWS) * 0.6);
    const k = t * t * (3 - 2 * t);
    for (let slot = 0; slot < SLOTS; slot++) {
      const a = spanAt(from, row, slot);
      const b = spanAt(to, row, slot);
      const [x0, x1, y] = [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
      if (x1 - x0 > 0.5) paths[(row * 7 + slot * 3) % TONES] += `M${x0.toFixed(1)} ${y.toFixed(1)}H${x1.toFixed(1)}`;
    }
  }
  return paths;
};
