// Fungsi validasi murni (tidak bergantung pada React) supaya mudah dites
// dan dipakai ulang di LoginScreen maupun RegisterScreen.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLoginForm({ username, password }) {
  const errors = {};

  if (!username.trim()) {
    errors.username = 'Username wajib diisi';
  }

  if (!password) {
    errors.password = 'Password wajib diisi';
  } else if (password.length < 6) {
    errors.password = 'Password minimal 6 karakter';
  }

  return errors;
}

export function validateRegisterForm({ name, email, password }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Nama wajib diisi';
  } else if (name.trim().length < 3) {
    errors.name = 'Nama minimal 3 karakter';
  }

  if (!email.trim()) {
    errors.email = 'Email wajib diisi';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Format email tidak valid';
  }

  if (!password) {
    errors.password = 'Password wajib diisi';
  } else if (password.length < 6) {
    errors.password = 'Password minimal 6 karakter';
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
