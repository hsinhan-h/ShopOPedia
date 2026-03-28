# ShopOPedia

一個以 Vue 3、Firebase 與 Bootstrap 5 打造的全端電商網站，專門用於瀏覽與管理石材產品（花崗岩、大理石、石英岩、石英石）。

---

## 預覽截圖

<!-- 請將截圖存至 screenshots/ 資料夾，檔名對應下方表格 -->

<table>
  <tr>
    <td align="center"><b>首頁 / 商品目錄</b><br/><img src="screenshots/home.png" alt="首頁"/></td>
    <td align="center"><b>管理後台 - 商品列表</b><br/><img src="screenshots/product-list.png" alt="管理後台"/></td>
  </tr>
  <tr>
    <td align="center"><b>商品新增 / 編輯</b><br/><img src="screenshots/product-upsert.png" alt="商品表單"/></td>
    <td align="center"><b>登入頁</b><br/><img src="screenshots/sign-in.png" alt="登入頁"/></td>
  </tr>
</table>

---

## 功能特色

### 一般使用者

- **商品瀏覽** — 在首頁瀏覽完整商品目錄
- **即時搜尋** — 依商品名稱即時過濾結果
- **分類篩選** — 可篩選 Quartz、Marble、Quartzite、Granite 或全部
- **排序** — 依價格（低→高、高→低）或名稱（A→Z、Z→A）排序
- **商品詳情 Modal** — 不離開頁面即可查看完整商品資訊
- **深色 / 淺色主題** — 可切換主題，偏好設定會跨 session 保存

### 身份驗證

- 透過 Firebase Auth 進行 Email & 密碼註冊與登入
- 重新整理頁面後登入狀態仍持續保留
- 角色權限控制（`user` / `admin`）

### 管理後台（需 admin 角色）

- **商品列表** — 以表格檢視所有商品
- **新增商品** — 填寫表單並上傳圖片
- **編輯商品** — 修改現有商品資料
- **刪除商品** — 附確認對話框的刪除操作
- 路由守衛會自動將未授權使用者導向登入或拒絕存取頁面

---

## 技術棧

| 類別        | 技術                                |
| ----------- | ----------------------------------- |
| 前端框架    | Vue 3（Composition API）            |
| 建構工具    | Vite                                |
| UI 框架     | Bootstrap 5 + Bootstrap Icons       |
| 狀態管理    | Pinia + pinia-plugin-persistedstate |
| 路由        | Vue Router 4                        |
| 資料庫      | Firebase Firestore                  |
| 身份驗證    | Firebase Auth                       |
| 圖片上傳    | Cloudinary                          |
| 提示對話框  | SweetAlert2                         |
| HTTP 客戶端 | Axios                               |

---

## 專案結構

```text
src/
├── components/
│   └── layout/
│       ├── Header.vue
│       ├── Footer.vue
│       └── Product/
│           ├── ProductCard.vue       # 首頁商品卡片
│           └── ProductDetail.vue     # 商品詳情 Modal
├── composibles/
│   └── useSwal.js                    # SweetAlert2 組合式函式
├── constants/
│   ├── appConstants.js               # 分類、排序選項、角色常數
│   └── routeName.js                  # 路由名稱常數
├── router/
│   └── routes.js                     # Vue Router 設定（含路由守衛）
├── services/
│   └── productService.js             # Firestore 商品 CRUD 操作
├── stores/
│   ├── authStore.js                  # 身份驗證狀態（Pinia）
│   └── themeStore.js                 # 主題狀態，含持久化（Pinia）
├── utility/
│   ├── cloudinary.js                 # Cloudinary 圖片上傳工具
│   └── firebaseConfig.js             # Firebase 初始化設定
└── views/
    ├── auth/
    │   ├── SignIn.vue
    │   ├── SignUp.vue
    │   ├── AccessDenied.vue
    │   └── NotFound.vue
    ├── home/
    │   ├── Home.vue                  # 公開商品目錄頁
    │   └── ContactUs.vue
    └── product/
        ├── ProductList.vue           # 管理後台商品列表
        └── ProductUpsert.vue         # 新增 / 編輯商品表單
```

---

## 路由一覽

| 路徑                  | 頁面名稱   | 存取權限   |
| --------------------- | ---------- | ---------- |
| `/`                   | 首頁       | 公開       |
| `/sign-in`            | 登入       | 公開       |
| `/sign-up`            | 註冊       | 公開       |
| `/contact-us`         | 聯絡我們   | 公開       |
| `/product-list`       | 商品列表   | 僅限 Admin |
| `/product-create`     | 新增商品   | 僅限 Admin |
| `/product-update/:id` | 編輯商品   | 僅限 Admin |
| `/access-denied`      | 拒絕存取   | 公開       |
| `/not-found`          | 找不到頁面 | 公開       |

---

## 快速開始

### 環境需求

- Node.js `^20.19.0` 或 `>=22.12.0`
- 已啟用 Firestore 與 Authentication 的 [Firebase](https://firebase.google.com/) 專案
- 已設定上傳預設值（Upload Preset）的 [Cloudinary](https://cloudinary.com/) 帳號

### 安裝步驟

```bash
# 1. Clone 專案
git clone <your-repo-url>
cd ShopOPedia

# 2. 安裝依賴套件
npm install

# 3. 設定環境變數
cp .env.example .env
# 在 .env 中填入你的 Firebase 設定
```

### 環境變數

在專案根目錄依照 `.env.example` 建立 `.env` 檔案：

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

### Firebase 設定步驟

1. 前往 [Firebase Console](https://console.firebase.google.com/) 建立專案
2. 啟用 **Authentication** → Email/Password 登入方式
3. 啟用 **Firestore Database**，並建立以下兩個 Collection：
   - `products` — 存放商品文件
   - `users` — 存放使用者文件，需包含 `role` 欄位（`"user"` 或 `"admin"`）
4. 若要賦予管理員權限，請手動在 Firestore 中將該使用者的 `role` 欄位改為 `"admin"`

### 啟動開發環境

```bash
npm run dev
```

### 建置正式版本

```bash
npm run build
```

### 預覽正式版本

```bash
npm run preview
```

---

## 商品資料結構

```js
{
  name: String,           // 商品名稱（至少 3 個字元）
  description: String,    // 商品描述
  price: Number,          // 原價（必須大於 0）
  salePrice: Number,      // 特價（選填）
  category: String,       // Quartz | Marble | Quartzite | Granite 其中之一
  tags: Array,            // 標籤，例如：["modern", "luxury"]
  isBestSeller: Boolean,  // 是否為暢銷商品
  image: String,          // Cloudinary 圖片 URL
}
```

---

## 使用者角色

| 角色    | 權限                                  |
| ------- | ------------------------------------- |
| `user`  | 瀏覽商品、搜尋、篩選、排序、聯絡我們  |
| `admin` | 所有 user 權限 + 新增、編輯、刪除商品 |

新註冊使用者預設為 `user` 角色，管理員權限需手動在 Firestore 中設定。
