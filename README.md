# 🚀 Simple Crypto App

Aplikasi 'Simple Crypto' ini dibangun menggunakan [Ionic Framework](https://ionicframework.com/) dan dirancang untuk dijalankan secara lokal untuk keperluan tugas 3.

## 📦 Pre-requisites

Pastikan kamu sudah menginstall:

- [Node.js](https://nodejs.org/) versi LTS
- [Ionic CLI](https://ionicframework.com/docs/cli) secara global:
  ```bash
  npm install -g @ionic/cli
  ```
- [Git](https://git-scm.com/)

## 📥 Instalasi

1. Clone repository ini:
   ```bash
   git clone https://github.com/username/nama-repo.git
   cd nama-repo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Opsional) Konfigurasi environment:
   ```bash
   cp .env.example .env
   ```

## ▶️ Running Test di Lokal (Development Mode)

Untuk menjalankan aplikasi di browser:

```bash
ionic serve
```

Aplikasi akan tersedia di `http://localhost:8100` secara default

## 📱 Running Test di Emulator atau Device (Development Mode)

Untuk Android:

```bash
ionic build
ionic cap add android
ionic cap open android
```

Untuk iOS (macOS saja):

```bash
ionic build
ionic cap add ios
ionic cap open ios
```

## 🗂️ Struktur Folder

```
src/
├── router/             # Modul dan routing utama
├── views/              # Halaman-halaman aplikasi dan material
│   └── modal/          # UI components dynamic seperti popup
├── composable/         # API dan logic reusable
├── theme/              # Variabel dan styling global
├── prop/               # properties <prop>
│   └── interface       # Interface dan type alias
└── tests/              # Unit Test
```

## 🛠️ Perintah Tambahan

- Sync changes ke native platform:
  ```bash
  ionic cap sync
  ```

- Running di device:
  ```bash
  ionic cap run android
  ```

## ✨ Pseudo Code For Developers
Please membaca [pseudo code](AppFlow.txt) ini untuk mengetahui apa saja fitur, object, page, route, styling yang digunakan