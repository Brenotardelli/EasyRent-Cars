export type ApiFetchOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

export async function apiFetch<T>(url: string, options?: ApiFetchOptions): Promise<T> {
  const { body, ...requestOptions } = options ?? {};
  const fetchOptions: RequestInit = { ...requestOptions };

  if (body !== undefined) {
    const headers = new Headers(options?.headers);
    headers.set("Content-Type", "application/json");

    fetchOptions.body = JSON.stringify(body);
    fetchOptions.headers = headers;
  }

  const response = await fetch(url, fetchOptions);

  if (!response.ok) {
    throw new Error(`Request to ${url} failed with status ${response.status}`);
  }

  const data = await response.json();
  return data as T;
}
