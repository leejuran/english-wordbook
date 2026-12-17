# 📘 English Wordbook

중학·고등·수능 수준별로 영어 단어를 모으는 단어장 웹 서비스입니다.
코디세이 두 번째 과제(React SPA 만들기) 결과물입니다.

- 배포 URL: https://english-wordbook-tau.vercel.app
- GitHub: https://github.com/leejuran/english-wordbook

## 주요 기능

- 단어 목록 보기, 수준 필터(전체/중학/고등/수능), 단어·뜻 검색
- 단어 상세 보기 (뜻, 수준, 예문, 등록일)
- 단어 등록 / 수정 (필수값 검증, 에러 메시지, 저장 중 버튼 비활성화, 실시간 미리보기)
- 단어 삭제 (확인 후 삭제 → 목록으로 이동)
- 로딩 / 에러 / 빈 상태를 공통 컴포넌트로 통일
- 저장·수정·삭제 성공 시 알림(Toast)
- 로그인/회원가입 (Supabase Auth): 단어 등록·수정·삭제는 로그인한 사용자만 가능
- 단어 퀴즈(플래시카드): 수준별로 카드를 섞어 뒤집으며 외우고, 결과와 모르는 단어 다시 풀기

## 기술 스택

| 구분 | 사용 기술 |
|---|---|
| 프론트엔드 | React 19, Vite, React Router |
| 백엔드(데이터) | Supabase (PostgreSQL) |
| 스타일 | 순수 CSS |
| 배포 | Vercel |

## 로컬 실행 방법

```bash
# 1. 저장소 받기
git clone https://github.com/leejuran/english-wordbook.git
cd english-wordbook

# 2. 패키지 설치
npm install

# 3. 환경변수 파일 만들기 (.env.example을 복사한 뒤 값 채우기)
cp .env.example .env
#   VITE_SUPABASE_URL=...
#   VITE_SUPABASE_ANON_KEY=...

# 4. 개발 서버 실행 → http://localhost:5173
npm run dev
```

Supabase 테이블은 `supabase/schema.sql`, 로그인 사용자 쓰기 권한은 `supabase/auth-policies.sql`을 Supabase 대시보드의 SQL Editor에서 순서대로 실행해 만듭니다.

## 라우트

| 주소 | 페이지 |
|---|---|
| `/` | 홈 (수준별 단어 수) |
| `/words` | 단어 목록 |
| `/words/new` | 단어 등록 (로그인 필요) |
| `/words/:id` | 단어 상세 |
| `/words/:id/edit` | 단어 수정 (로그인 필요) |
| `/quiz` | 단어 퀴즈 (플래시카드) |
| `/login` | 로그인 / 회원가입 |
| `*` | Not Found |

## 폴더 구조

```
src/
├─ pages/        라우트 단위 화면 (HomePage, WordListPage, WordDetailPage, WordNewPage, WordEditPage, QuizPage, LoginPage, NotFoundPage)
├─ components/   재사용 UI 컴포넌트 (Button, Input, Textarea, Select, Card, LevelBadge, LevelFilter,
│                Loading, ErrorState, EmptyState, Toast, WordCard, WordList, WordForm, Flashcard,
│                ProtectedRoute, Layout)
├─ hooks/        커스텀 훅 (useWords, useWordDetail)
├─ lib/          Supabase 연결과 데이터 함수 (supabase.js, wordsApi.js, levels.js)
└─ context/      전역 상태 (ToastContext: 알림, AuthContext: 로그인 사용자)
```

## 상태 → 화면 변화가 일어나는 곳

1. 수준 필터 클릭 / 검색어 입력 → 단어 목록이 바로 바뀜 (`WordListPage`)
2. 폼에 입력 → 오른쪽 미리보기 카드가 바로 바뀜 (`WordForm`)
3. 등록·수정·삭제 성공 → 화면 아래 알림 표시 (`ToastContext`)
4. 퀴즈 카드 클릭 → 앞면(단어)과 뒷면(뜻)이 뒤집힘, 알아요/몰라요 → 다음 카드와 진행 막대 (`QuizPage`)
5. 로그인/로그아웃 → 헤더와 상세 페이지 버튼이 바뀜 (`AuthContext`)

## 보너스 적용

- 전역 상태: 알림(Toast)과 로그인 사용자를 Context로 관리
- 성능 최적화: `useMemo`(목록 필터링), `React.memo`(WordCard), `useCallback`(데이터 불러오기 함수)
- 인증: Supabase Auth 이메일 로그인 + `ProtectedRoute`로 등록·수정 페이지 보호, RLS로 쓰기 권한 제한
