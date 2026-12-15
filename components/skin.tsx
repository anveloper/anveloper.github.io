/**
 * 원고지(기본)와 클래식 스킨을 둘 다 정적 HTML 에 넣고 CSS 로 하나만 보인다.
 * 스킨은 localStorage 에 있어 빌드 시점에 알 수 없고, JS 없이도 원고지가 보여야 하기 때문이다.
 */
export const Skin = ({ manuscript, classic }: { manuscript: React.ReactNode; classic: React.ReactNode }) => (
  <>
    <div className="skin-manuscript">{manuscript}</div>
    <div className="skin-classic">{classic}</div>
  </>
);
