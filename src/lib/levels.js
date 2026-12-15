// 단어 수준 목록. DB에는 value(영문 코드)가 저장되고, 화면에는 label이 보입니다.
export const LEVELS = [
  { value: 'middle', label: '중학' },
  { value: 'high', label: '고등' },
  { value: 'csat', label: '수능' },
];

export function getLevelLabel(value) {
  return LEVELS.find((level) => level.value === value)?.label ?? value;
}
