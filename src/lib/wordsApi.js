import { supabase, isSupabaseConfigured } from './supabase';

// Supabase와 직접 대화하는 함수들을 한곳에 모았습니다.
// 화면(페이지, 컴포넌트)은 이 함수들만 부르고, Supabase 사용법은 몰라도 됩니다.

const TABLE = 'words';

function ensureClient() {
  if (!isSupabaseConfigured) {
    throw new Error(
      'Supabase 설정이 없습니다. .env 파일(배포 시 Vercel 환경변수)을 확인하세요.'
    );
  }
  return supabase;
}

function unwrap({ data, error }) {
  if (error) throw new Error(error.message);
  return data;
}

export async function fetchWords() {
  const client = ensureClient();
  return unwrap(
    await client.from(TABLE).select('*').order('created_at', { ascending: false })
  );
}

export async function fetchWord(id) {
  const client = ensureClient();
  // maybeSingle: 데이터가 없으면 에러 대신 null을 돌려줍니다.
  return unwrap(await client.from(TABLE).select('*').eq('id', id).maybeSingle());
}

export async function createWord(values) {
  const client = ensureClient();
  return unwrap(await client.from(TABLE).insert(values).select().single());
}

export async function updateWord(id, values) {
  const client = ensureClient();
  return unwrap(
    await client.from(TABLE).update(values).eq('id', id).select().single()
  );
}

export async function deleteWord(id) {
  const client = ensureClient();
  unwrap(await client.from(TABLE).delete().eq('id', id));
}
