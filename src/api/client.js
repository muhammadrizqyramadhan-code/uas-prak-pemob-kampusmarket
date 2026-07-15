// Client fetch generik. Dipakai oleh semua modul API (auth, products)
// supaya penanganan error dan timeout tidak ditulis berulang-ulang.

const BASE_URL = 'https://dummyjson.com';
const TIMEOUT_MS = 10000;

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorBody = await safeJson(response);
      throw new ApiError(
        errorBody?.message || `Permintaan gagal (status ${response.status})`,
        response.status
      );
    }

    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);

    if (error.name === 'AbortError') {
      throw new ApiError('Koneksi terlalu lama, coba lagi ya', 0);
    }
    if (error instanceof ApiError) {
      throw error;
    }
    // Biasanya karena tidak ada koneksi internet
    throw new ApiError('Gagal terhubung ke server, cek koneksi internet kamu', 0);
  }
}

async function safeJson(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export const apiClient = {
  get: (path) => request(path, { method: 'GET' }),
  post: (path, body) =>
    request(path, { method: 'POST', body: JSON.stringify(body) }),
};
