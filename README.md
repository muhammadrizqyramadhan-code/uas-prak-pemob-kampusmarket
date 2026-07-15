# KampusMarket

Aplikasi marketplace jual beli barang bekas mahasiswa. Dibuat untuk UAS Praktikum Pemrograman Mobile, Program Studi Teknik Informatika, Universitas Islam Riau.

Dibangun dengan React Native dan **Expo SDK 54** (React Native 0.81.5, React 19.1.0, New Architecture aktif), memakai data dari API publik [DummyJSON](https://dummyjson.com).

## Cara Menjalankan

```bash
npm install
npx expo start
```

Scan QR code yang muncul dengan aplikasi Expo Go di HP, atau tekan `a` untuk emulator Android dan `i` untuk simulator iOS.

Akun uji untuk login (data resmi dari DummyJSON):

```
username: emilys
password: emilyspass
```

## Struktur Folder

```
kampusmarket/
├── App.js                     # Entry point, membungkus semua provider
├── src/
│   ├── api/                   # Layer networking, terpisah dari UI
│   │   ├── client.js          # fetch wrapper + error handling + timeout
│   │   ├── auth.js            # request login ke DummyJSON
│   │   └── products.js        # request data produk & kategori
│   ├── context/                # State management global (React Context + Hooks)
│   │   ├── AuthContext.js      # status login, persist ke AsyncStorage
│   │   └── WishlistContext.js  # daftar produk yang disimpan
│   ├── components/             # Komponen reusable
│   │   ├── Button.js
│   │   ├── InputField.js
│   │   ├── ProductCard.js
│   │   ├── CategoryChip.js
│   │   └── StatusView.js       # loading / error / empty state
│   ├── screens/                 # Halaman aplikasi
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── HomeScreen.js        # Katalog Produk
│   │   ├── ProductDetailScreen.js
│   │   ├── WishlistScreen.js
│   │   └── ProfileScreen.js
│   ├── navigation/
│   │   ├── RootNavigator.js     # Auth guard utama
│   │   ├── AuthStack.js
│   │   ├── HomeStack.js
│   │   └── MainTabs.js          # Bottom tab: Home, Wishlist, Profil
│   ├── theme/
│   │   └── colors.js            # Warna dan spacing terpusat
│   └── utils/
│       └── validation.js        # Validasi form, terpisah dari komponen UI
```

## Pemetaan ke Ketentuan Wajib UAS

| Ketentuan | Implementasi |
|---|---|
| **Layout (Flexbox)** | Semua styling pakai Flexbox (`flex`, `flexDirection`, `justifyContent`). Grid produk 2 kolom otomatis menyesuaikan lebar layar lewat `numColumns` pada FlatList. |
| **Komponen reusable** | 5 komponen: `Button`, `InputField`, `ProductCard`, `CategoryChip`, `StatusView`. Semua dipakai berulang di beberapa halaman berbeda. |
| **Lists** | `FlatList` dipakai untuk katalog produk (grid 2 kolom), daftar kategori (horizontal), dan wishlist. Dioptimasi dengan `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`. |
| **State & Hooks** | Pencarian dan filter kategori pakai `useState` + `useMemo` supaya filtering tidak dihitung ulang tanpa perlu (mencegah lag saat mengetik). Context API (`useContext`) untuk state auth dan wishlist yang dipakai lintas halaman. |
| **Form** | `LoginScreen` dan `RegisterScreen` divalidasi lewat `src/utils/validation.js`: nama minimal 3 karakter, format email dicek regex, password minimal 6 karakter. Pesan error tampil langsung di bawah input. |
| **Navigasi** | Bottom tab (Home, Wishlist, Profil) lewat `@react-navigation/bottom-tabs`. `RootNavigator` bertindak sebagai auth guard, MainTabs hanya bisa diakses setelah login berhasil. |
| **API** | `HomeScreen` fetch ke `dummyjson.com/products`, dengan tiga status jelas: loading (`ActivityIndicator`), error (pesan + tombol coba lagi), dan sukses. Error jaringan ditangani lewat `try/catch` di `client.js` sehingga aplikasi tidak crash. |

## Catatan Teknis

- Sesi login disimpan di `AsyncStorage` supaya user tidak perlu login ulang setiap membuka aplikasi.
- Endpoint register di DummyJSON tidak tersedia untuk publik, jadi `RegisterScreen` menjalankan validasi penuh lalu mengarahkan user untuk login memakai akun uji, sesuai instruksi soal untuk memakai DummyJSON sebagai simulasi.
- `ApiError` custom dipakai supaya pesan error yang ditampilkan ke user lebih ramah dibanding pesan error JavaScript mentah.

## Dependencies Utama

- `expo` ~51
- `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`
- `@react-native-async-storage/async-storage`

## Sumber Data

API publik DummyJSON: https://dummyjson.com/products
