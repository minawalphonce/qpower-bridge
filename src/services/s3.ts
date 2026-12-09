const BASE_URL = (import.meta.env.VITE_S3_PUBLIC_BASE_URL as string) ?? '';

async function fetchJson<T>(key: string): Promise<T> {
  const res = await fetch(`${BASE_URL}/${key}`);
  if (!res.ok) throw new Error(`S3 fetch failed: ${key} (${res.status})`);
  return res.json() as Promise<T>;
}

export const s3 = { fetchJson };
