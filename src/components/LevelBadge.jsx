import { getLevelLabel } from '../lib/levels';

// 수준 꼬리표(중학/고등/수능). level 값에 따라 글자와 색이 달라집니다.
export default function LevelBadge({ level }) {
  if (!level) return null;
  return <span className={`badge badge-${level}`}>{getLevelLabel(level)}</span>;
}
