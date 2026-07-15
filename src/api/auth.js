import { apiClient } from './client';

// DummyJSON menyediakan endpoint auth/login sungguhan untuk simulasi login.
// Akun uji yang valid di DummyJSON antara lain: emilys / emilyspass
export function loginRequest({ username, password }) {
  return apiClient.post('/auth/login', {
    username,
    password,
    expiresInMins: 60,
  });
}
