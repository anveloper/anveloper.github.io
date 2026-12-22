/**
 * 작업 타일(기본)과 클래식 스킨을 둘 다 정적 HTML 에 넣고 CSS 로 하나만 보인다.
 * 스킨은 localStorage 에 있어 빌드 시점에 알 수 없고, JS 없이도 기본 스킨이 보여야 하기 때문이다.
 */
export const Skin = ({ tiles, classic }: { tiles: React.ReactNode; classic: React.ReactNode }) => (
  <>
    <div className="skin-tiles">{tiles}</div>
    <div className="skin-classic">{classic}</div>
  </>
);
