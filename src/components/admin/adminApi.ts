export interface AdminSystemStatus {
  databaseEngine: 'mongodb' | 'sqlite';
  cloudinaryConfigured: boolean;
  redisConfigured: boolean;
}

export async function adminFetch<T>(
  url: string,
  options: RequestInit = {}
): Promise<{ ok: boolean; status: number; data: T }> {
  const headers = new Headers(options.headers || {});
  headers.set('X-Requested-With', 'XMLHttpRequest');
  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers.has('Content-Type')
  ) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, {
    ...options,
    headers,
    credentials: 'include',
  });

  let data = {} as T;
  try {
    data = (await res.json()) as T;
  } catch {
    data = {} as T;
  }

  return { ok: res.ok, status: res.status, data };
}

export async function uploadAdminMediaFile(
  file: File,
  folder = 'products',
  label?: string
): Promise<{ ok: boolean; asset?: { url: string; publicId: string }; error?: string }> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);
  if (label) formData.append('label', label);

  const res = await fetch('/api/admin/media/upload', {
    method: 'POST',
    headers: { 'X-Requested-With': 'XMLHttpRequest' },
    body: formData,
    credentials: 'include',
  });
  const data = (await res.json()) as {
    asset?: { url: string; publicId: string };
    error?: string;
  };
  return {
    ok: res.ok,
    asset: data.asset,
    error: data.error,
  };
}
