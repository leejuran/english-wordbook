import { LEVELS } from '../lib/levels';

// 수준 필터 버튼 묶음. value(지금 선택된 수준)와 onChange를 부모에게서 받습니다.
export default function LevelFilter({ value, onChange, counts = {} }) {
  const options = [{ value: 'all', label: '전체' }, ...LEVELS];
  return (
    <div className="level-filter" role="group" aria-label="수준 필터">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`chip ${value === option.value ? 'chip-active' : ''}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
          {counts[option.value] !== undefined && (
            <span className="chip-count">{counts[option.value]}</span>
          )}
        </button>
      ))}
    </div>
  );
}
