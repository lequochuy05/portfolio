# ĐÁNH GIÁ KỸ THUẬT & TUYỂN DỤNG: `lequochuy05/portfolio`

- **Repo:** https://github.com/lequochuy05/portfolio
- **Phiên bản đánh giá:** Commit `9b6794a94198c841cf2d7f9e9dab6676d03e65ac` (nhánh `master`, push `2026-04-22 20:45:32 +0700`) trên bản clone sạch tại scratch (không chạm vào mã nguồn gốc).
- **Ngày đánh giá:** `2026-12-26`
- **Tech stack xác định từ `package.json` & lockfile `[Đã kiểm chứng]`:**
  - Framework/UI: `react` `^19.2.4`, `react-dom` `^19.2.4`, `tailwindcss` `^3.4.19`, `postcss` `^8.5.8`, `autoprefixer` `^10.4.27`
  - Build/Lint: `vite` `^8.0.0`, `@vitejs/plugin-react` `^6.0.0`, `eslint` `^9.39.4`, `eslint-plugin-react-hooks` `^7.0.1`, `eslint-plugin-react-refresh` `^0.5.2`, `@react-three/eslint-plugin` `^0.1.2` (kéo theo `eslint@8.57.1` cũ)
  - 3D/Animation: `three` `^0.183.2`, `@react-three/fiber` `^9.5.0`, `@react-three/drei` `^10.7.7`, `react-globe.gl` `^2.37.0`, `gsap` `^3.14.2`, `@gsap/react` `^2.1.2`
  - Tiện ích: `@emailjs/browser` `^4.4.1`, `react-responsive` `^10.0.1` (cài nhưng không dùng)
  - Runtime kiểm thử: Node `v26.15.0`, npm `12.2.3`, Chrome for Testing `159.0.8154.6`, Lighthouse `13.9.1`

> **Lưu ý quan trọng về trạng thái local `[Đã kiểm chứng]`:** Thư mục `/home/qhuy/Documents/portfolio` đang có **17 file sửa đổi chưa commit** (so với `HEAD` `9b6794a`, `719 insertions(+), 356 deletions(-)`, dấu thời gian file tới `2026-07-10`). Báo cáo này đánh giá đúng **phiên bản public trên GitHub (`9b6794a`)** — thứ nhà tuyển dụng thực sự nhìn thấy. Một vài lỗi như `to_email`, `eslint.config.js`, `htmlFor`, `profile` đã có sửa dở ở máy local nhưng **chưa được commit/push**.

---

## 1. Tóm tắt điều hành

| Hạng mục | Kết quả |
| --- | --- |
| **Điểm tổng (có trọng số)** | **40.0 / 100** |
| **Mức trình độ thể hiện qua repo** | **Intern / Fresher giai đoạn đầu** (phụ thuộc nặng vào template 3D portfolio JS Mastery; tùy biến nội dung còn dở dang, để sót lỗi chức năng, tài nguyên gãy và lệch định vị Backend) |
| **Kết luận ứng tuyển** | **CHƯA SẴN SÀNG ỨNG TUYỂN** |

### 5 lý do chặn đứng cơ hội ngay vòng lọc hồ sơ
1. **Hai link quan trọng nhất đều chết (`404 DEPLOYMENT_NOT_FOUND`):** Homepage của repo trên GitHub (`https://portfolio-alpha-puce-64.vercel.app`) và link demo duy nhất của dự án Java/Spring Boot `QR Ordering System` (`src/constants/index.js:30`) đều trả về `404` trên Vercel. Trong khi đó repo thật `lequochuy05/order_by_qr` đã có domain `https://wqros.app` nhưng chưa được cập nhật vào portfolio.
2. **Form liên hệ gửi nhầm email người khác:** `src/sections/Contact.jsx:31` hardcode `to_email: 'tuan10062205@gmail.com'` thay vì `wuchuy05.dev@gmail.com` — nếu HR dùng form để liên hệ phỏng vấn, bạn sẽ không nhận được.
3. **Trang Projects hỏng rõ rệt khi bấm chuyển dự án:** Project 2 (`Onix - Shoes Shop`) và Project 3 (`Hotel Management System`) mất ảnh `spotlight2.png`, `spotlight3.png` (trả về HTML SPA fallback → vỡ ảnh hiện alt `spotlight`), và màn hình máy tính 3D luôn hiển thị video của Project 1 do `DemoComputer.jsx:11` hardcode `/textures/project/project1.mp4`.
4. **Hiệu năng mobile rất thấp & không tương xứng định vị Backend:** Lighthouse Mobile Performance **39/100** (LCP **8.8 s**, TBT **13,890 ms**, payload đầu **4,106 KiB**, `dist/` **8.4 MB**).
5. **Quy trình kỹ thuật cơ bản gãy:** `npm run lint` crash ngay khi chạy (`ERR_MODULE_NOT_FOUND: eslint-plugin-react`), không có test, không có TypeScript/JSDoc check, không có `.env.example`, không có CI/CD, `README.md` chỉ có 2 dòng, `npm audit` báo 17 lỗ hổng (2 critical, 9 high).

---

## 2. Bảng điểm 10 mục

| # | Tiêu chí | Trọng số | Điểm (/10) | Điểm trọng số | Ghi chú nhanh |
| --- | --- | :---: | :---: | :---: | --- |
| 1 | Kiến trúc | 10% | **4.5** | 4.50 | Có tách `sections`/`components`/`hooks`/`constants`, nhưng dữ liệu vẫn hardcode rải rác, thiếu `ErrorBoundary` cho 3D. |
| 2 | Chất lượng code | 12% | **3.5** | 4.20 | `npm run lint` crash; không test/type-check; `DemoComputer` bỏ qua prop; tải thừa 1.11 MB `.fbx`; dead code/asset. |
| 3 | UI/UX | 10% | **4.0** | 4.00 | Broken spotlight, video sai dự án, Hero lệch căn giữa/trái, cột rỗng ở About, Globe cắt trên mobile, toast lỗi kẹt vĩnh viễn. |
| 4 | Hiệu năng | 10% | **3.5** | 3.50 | LH Mobile **39**, Desktop **53**; 3 WebGL context mount cùng lúc; 4.1 MB ban đầu; `avt.png` thực chất JPEG 2448×3264. |
| 5 | Accessibility | 8% | **5.5** | 4.40 | LH **96/94**, nhưng `text-white-500` trượt WCAG AA (`3.75:1`), lồng `<button>` trong `<a>`, `<div onClick>`, thiếu `aria-expanded`/`aria-label`. |
| 6 | SEO | 7% | **5.0** | 3.50 | LH **92**; thiếu `robots.txt` hợp lệ (21 lỗi), `sitemap.xml`, `og:image`, `og:url`, Twitter Cards, canonical, JSON-LD. |
| 7 | Bảo mật | 10% | **5.5** | 5.50 | Điểm cộng: `.env` chưa từng commit. Điểm trừ: 17 vuln `npm audit`, không chống spam/giới hạn độ dài form, hardcode email người khác. |
| 8 | DevOps | 8% | **2.5** | 2.00 | Link deploy GitHub & link demo đều 404; không CI/CD, `.env.example`, `vercel.json`; lockfile lệch eslint config. |
| 9 | Tài liệu & Git | 7% | **3.0** | 2.10 | `README.md` 2 dòng; 4/6 commit message `"update"`/`"portfolio"`; `.git` nặng 17 MB; thiếu description/topics/license. |
| 10 | Góc nhìn nhà tuyển dụng | 18% | **3.5** | 6.30 | Lệch thông điệp Backend, thiếu link source `order_by_qr`, thiếu CV PDF & LinkedIn, số liệu chưa kiểm chứng, placeholder template. |
| | **Tổng** | **100%** | — | **40.0 / 100** | **Chưa sẵn sàng ứng tuyển** |

---

## 3. Bằng chứng chạy thử & Đo lường

### 3.1. Cài đặt, audit, lint, type-check, test, build (`scratch/portfolio-clone` tại `9b6794a`) `[Đã kiểm chứng]`
| Lệnh | Kết quả | Chi tiết |
| --- | --- | --- |
| `npm ci` | PASS (`exit 0`) | Cài 356 packages trong 8s. Cảnh báo deprecated: `inflight@1.0.6`, `rimraf@3.0.2`, `glob@7.2.3`, `@humanwhocodes/*`, `eslint@8.57.1`. |
| `npm audit` | FAIL (`exit 1`) | **17 vulnerabilities**: 1 low (`@babel/core`), 5 moderate (`@humanfs/node`, `baseline-browser-mapping`, `fflate`, `postcss-selector-parser`, `semver`), 9 high (`brace-expansion`, `browserslist`, `js-yaml`, `lodash-es`, `nanoid`, `picomatch`, `postcss`, `source-map-js`, `zod`), 2 critical (`cross-spawn`, `vite`). |
| `npm run lint` | FAIL (`exit 2`) | `Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'eslint-plugin-react' imported from .../eslint.config.js` (line 3). |
| Type-check | KHÔNG CÓ | Không có `tsconfig*.json` / `jsconfig*.json` và không có script `typecheck` (dù `package.json:27-28` có cài `@types/react`, `@types/react-dom`). |
| `npm test` | FAIL (`exit 1`) | `npm error Missing script: "test"`. Không có file test hay test framework. |
| `npm run build` | PASS (`exit 0`) | Built in 922ms. Tổng `dist/` **8.4 MB** (`assets/` 3.9 MB, `models/` 3.0 MB, `textures/` 1.6 MB). Cảnh báo chunks > 500 kB: `hls-_JgqHuuv.js` **508.71 kB** (gzip 157.17 kB), `extends-CdU9gO-t.js` **725.66 kB** (gzip 186.54 kB), `react-globe.gl-KmZeQSPt.js` **1,232.75 kB** (gzip 365.36 kB). Ngoài ra: `index-Deaj5QBL.js` **463.40 kB** (gzip 151.44 kB), `useAnimations` 72.08 kB, `Developer` 51.05 kB, `DemoComputer` 4.05 kB, CSS 27.29 kB. |
| `vite dev` | PASS | Khởi động thành công trong 115ms tại `http://127.0.0.1:5173/`. |

### 3.2. Kiểm tra URL bên ngoài (`curl -ILs` / `curl -sL`) `[Đã kiểm chứng]`
| URL | HTTP Status | Ghi chú |
| --- | :---: | --- |
| `https://portfolio-alpha-puce-64.vercel.app` (GitHub homepage) | **404** | `x-vercel-error: DEPLOYMENT_NOT_FOUND` |
| `https://order-by-qr.vercel.app/menu?tableCode=c21edc13d371` (`constants/index.js:30`) | **404** | `x-vercel-error: DEPLOYMENT_NOT_FOUND` |
| `https://github.com/lequochuy05/Onix` | 200 | Hoạt động |
| `https://github.com/lequochuy05/HotelManagement` | 200 | Hoạt động |
| `https://fonts.cdnfonts.com/css/general-sans` | 200 | Hoạt động (nhưng `@import` chặn render) |
| `https://unpkg.com/three-globe/example/img/earth-night.jpg` | 200 | **699.4 KiB** third-party |
| `https://unpkg.com/three-globe/example/img/earth-topology.png` | 200 | **370.0 KiB** third-party |

### 3.3. Lighthouse 13.9.1 trên production build (`http://127.0.0.1:4173/`) `[Đã kiểm chứng]`
| Chỉ số | Mobile | Desktop |
| --- | :---: | :---: |
| **Performance** | **39 / 100** | **53 / 100** |
| **Accessibility** | **96 / 100** | **94 / 100** |
| **Best Practices** | **96 / 100** | **96 / 100** |
| **SEO** | **92 / 100** | **92 / 100** |
| First Contentful Paint (FCP) | 1.6 s | 1.4 s |
| Largest Contentful Paint (LCP) | **8.8 s** | 2.0 s |
| Total Blocking Time (TBT) | **13,890 ms** | **1,770 ms** |
| Cumulative Layout Shift (CLS) | 0 | 0 |
| Speed Index | **6.0 s** | 2.2 s |
| Time to Interactive (TTI) | **18.9 s** | 4.7 s |
| Main-thread work / JS bootup | 26.5 s / 23.8 s | 6.4 s / 5.7 s |
| Total Byte Weight | **4,106 KiB** (53 req) | **4,104 KiB** |

> **Ghi chú khách quan về môi trường đo:** Lighthouse chạy trong headless Chromium dùng SwiftShader (software WebGL) nên **TBT / main-thread work bị khuếch đại** so với máy có GPU rời. Tuy nhiên, việc tải **4.1 MB ban đầu** (trong đó **1.07 MB** texture Globe từ `unpkg.com`, **~900 KiB** JS gzip và **3 WebGL context** đồng thời) vẫn gây giật lag thực sự trên điện thoại tầm trung và mạng di động.

**Phân bổ dung lượng Mobile (`resource-summary`):**
- Image: 24 req — **1,842.7 KiB** (`earth-night.jpg` 699.4 KiB, `avt.png` 385.9 KiB, `earth-topology.png` 370.0 KiB, `spotlight1.png` 354.1 KiB)
- Other (models `.glb`/`.fbx`...): 13 req — **1,266.0 KiB** (`developer.glb` 386.1 KiB, `computer.glb` 266.9 KiB, `salute.fbx` 149.3 KiB...)
- Script: 7 req — **882.0 KiB** (gzip)
- Font: 4 req — **107.8 KiB**
- Third-party: 21 req — **1,288.3 KiB**

### 3.4. Kiểm tra trình duyệt tại `1440x900`, `768x1024`, `375x812` `[Đã kiểm chứng]`
- **Tràn ngang:** Không có tràn ngang cấp trang (`html`/`body` = `1425px` / `753px` / `360px`, phần chênh `15px` là scrollbar). Riêng card `Location` bị tràn nội bộ và bị `overflow-hidden` cắt mất cạnh trái/phải của Globe trên **375px** (`480x480` trong card `320px`) và **768px**.
- **Desktop `1440px`:**
  - `Hero`: cột chữ `600px` (`xl:w-1/2`) nằm giữa với khoảng trống lớn hai bên; riêng chữ `BACKEND DEVELOPER` bị căn giữa trong khi câu chào, mô tả và nút CTA căn trái. Nút `"Let's work together"` trỏ tới `#about` thay vì `#contact` và lồng `<button>` bên trong `<a>`.
  - `About`: cột `md:w-5/12` ở block `Tech Stack` rỗng hoàn toàn (`0px`). Click email copy chuyển icon `copy.svg` → `tick.svg` hoạt động đúng. Globe hiển thị vùng châu Phi/châu Âu thay vì Đà Nẵng, Việt Nam (thiếu `pointOfView`).
  - `Projects`: Project 1 load `spotlight1.png` + video bình thường. Chuyển sang Project 2 (`Onix - Shoes Shop`) và Project 3 (`Hotel Management System`): request `/assets/spotlight2.png` & `/assets/spotlight3.png` trả về HTTP `200 text/html` (SPA fallback) → hiển thị **ảnh vỡ kèm alt `spotlight`**; màn hình 3D vẫn chạy **video thực đơn tiếng Việt của Project 1**; nút ghi `"Live Site"` nhưng mở GitHub. Hai nút mũi tên thiếu `aria-label`.
  - `Education`: Card `VKU` dùng icon `framer.svg`, `Open to Work` dùng icon `notion.svg`. Canvas 3D Developer tải được, không có WebGL error.
  - `Contact`: Submit rỗng bị HTML5 `required` chặn. Nhập toàn khoảng trắng (`"   "`) cho Name & Message + `test@example.com` vượt qua `required`, gọi EmailJS → console error `"The public key is required..."` (do bản clone sạch không có `.env`) và hiện toast đỏ `"FAILED I didn't receive your message!"` **kẹt vĩnh viễn trên màn hình**, không có nút đóng (đã chờ >4 giây).
  - `Dark mode`: Không có nút chuyển theme, CSS không có quy tắc `prefers-color-scheme`, và chưa set `color-scheme: dark` nên thanh cuộn trình duyệt có nền trắng sáng nổi bật.
- **Tablet `768px`:** Desktop nav hiện bình thường (`Home`, `About`, `Work`, `Contact`); khối `Tech Stack` bị thu còn ~`346px` lệch trái; Globe bị cắt cạnh phải.
- **Mobile `375px`:** Nút hamburger thiếu `aria-expanded`; menu khi đóng không có `inert`/`aria-hidden` (tuy nhiên kiểm tra `Tab` không nhảy vào link ẩn khi đóng vì `max-h-0` + `overflow-hidden`? thực tế browser report `visible: false`, `box: null` — vẫn nên thêm `inert`/`hidden` để chắc chắn). Khi mở, menu thiếu mục `Education` (`#experience`) và đè lên dòng chữ `BACKEND DEVELOPER`. Bấm `Work` đóng menu và cuộn tới `#work` bình thường.
- **Console / Network:**
  - `console.error`: `The public key is required. Visit https://dashboard.emailjs.com/admin/account` (khi submit form không có `.env`).
  - `GET /assets/spotlight2.png` → `200 text/html` (vỡ ảnh).
  - `GET /assets/spotlight3.png` → `200 text/html` (vỡ ảnh).
  - `GET /textures/project/project1.mp4` → có 1 lần `net::ERR_ABORTED` khi reload/chuyển trang trên mobile.
  - Phát hiện 1 thẻ `<img>` rỗng `src=""` ẩn trong DOM.

---

## 4. Điểm mạnh cụ thể (4 điểm)

1. **Cấu trúc thư mục React sạch, dễ đọc cho dự án nhỏ:** Đã phân tách rõ `src/sections/`, `src/components/`, `src/hooks/useAlert.js` và `src/constants/index.js` thay vì dồn hết vào `App.jsx`.
2. **Bảo mật biến môi trường cơ bản đúng:** `.gitignore:25` đã loại trừ `.env`. Quét toàn bộ lịch sử 6 commit xác nhận không có API key/token/EmailJS ID nào bị hardcode hay commit nhầm.
3. **Bố cục ổn định (`CLS = 0`):** Cả Mobile và Desktop đều đạt `CLS = 0` trên Lighthouse (`13.9.1`). Đã áp dụng `React.lazy` + `Suspense` cho 3 component nặng (`Globe`, `DemoComputer`, `Developer`) dù chưa kết hợp `IntersectionObserver`.
4. **Dẫn dắt câu chuyện dự án có tư duy Backend ở Project 1:** `src/constants/index.js:27-29` mô tả được bài toán kỹ thuật (event-driven, concurrency, state sync, normalized schema, partial PATCH endpoints) — tốt hơn nhiều portfolio chỉ liệt kê "làm web bán hàng bằng Spring Boot", chỉ thiếu bằng chứng đo đạc và link repo/demo sống.

---

## 5. Danh sách vấn đề chi tiết

### Mức NGHIÊM TRỌNG (Chặn cơ hội ứng tuyển / Hỏng chức năng chính)

#### C1. Link deploy portfolio trên GitHub & link demo dự án chính đều trả `404`
- **Vị trí:** GitHub repo metadata (`homepage`) và `src/constants/index.js:30`
- **Bằng chứng `[Đã kiểm chứng]`:** `curl -sL` trả về HTTP `404` với header `x-vercel-error: DEPLOYMENT_NOT_FOUND` cho cả `https://portfolio-alpha-puce-64.vercel.app` lẫn `https://order-by-qr.vercel.app/menu?tableCode=c21edc13d371`. Trong khi đó API GitHub cho biết repo `lequochuy05/order_by_qr` có `homepage: https://wqros.app`.
- **Tác động:** Nhà tuyển dụng click vào link từ CV/GitHub gặp trang lỗi ngay lập tức — ấn tượng đầu sụp đổ, dự án chủ lực không kiểm chứng được.
- **Cách sửa:** Deploy lại repo portfolio trên Vercel (cấu hình đủ 3 biến `VITE_EMAILJS_*`), cập nhật `homepage` trên GitHub, kiểm tra `https://wqros.app` rồi cập nhật `src/constants/index.js:30` và thêm trường `repoUrl` trỏ về `https://github.com/lequochuy05/order_by_qr`:
  ```js
  // src/constants/index.js
  {
    title: 'QR Ordering System',
    href: 'https://wqros.app',
    repoUrl: 'https://github.com/lequochuy05/order_by_qr',
    demoLabel: 'Live Demo',
    // ...
  }
  ```
- **Công sức:** 30 phút (nếu backend/domain `wqros.app` đang chạy sẵn).

#### C2. Form liên hệ gửi email nhầm sang địa chỉ khác (`to_email`)
- **Vị trí:** `src/sections/Contact.jsx:31`
- **Bằng chứng `[Đã kiểm chứng]`:** `to_email: 'tuan10062205@gmail.com'`, trong khi `src/sections/About.jsx:24,89` ghi email của tác giả là `wuchuy05.dev@gmail.com`.
- **Tác động:** Mọi tin nhắn HR/khách hàng gửi qua form bị chuyển sang hộp thư người khác (hoặc bị bỏ sót hoàn toàn) và có rủi ro lộ thông tin liên hệ của nhà tuyển dụng.
- **Cách sửa:** Tách email ra `src/constants/index.js` và dùng một nguồn duy nhất (và kiểm tra lại cấu hình template trên EmailJS dashboard):
  ```js
  // src/constants/index.js
  export const PROFILE = {
    name: 'Le Quoc Huy',
    email: 'wuchuy05.dev@gmail.com',
  };

  // src/sections/Contact.jsx
  to_name: PROFILE.name,
  to_email: PROFILE.email,
  ```
- **Công sức:** 10 phút.

#### C3. Thiếu asset cho Project 2 & 3 và `DemoComputer` hardcode video Project 1
- **Vị trí:** `src/constants/index.js:58,65,85,92`, `src/components/DemoComputer.jsx:11`
- **Bằng chứng `[Đã kiểm chứng]`:** Commit `6b9e901` đã xóa `project2.mp4`, `project3.mp4`, `spotlight2.png`, `spotlight3.png` khỏi `public/` nhưng `constants/index.js` vẫn tham chiếu. Trình duyệt nhận `200 text/html` thay vì PNG → vỡ ảnh hiện chữ `spotlight`. `DemoComputer.jsx:11` viết `useVideoTexture('/textures/project/project1.mp4')` bỏ qua `props.texture`, nên khi chọn `Onix - Shoes Shop` màn hình 3D vẫn chạy app đặt món F&B.
- **Tác động:** Tạo cảm giác sản phẩm làm dở, không kiểm tra trước khi push.
- **Cách sửa:** Truyền `texture` và chỉ dùng video/ảnh thực sự tồn tại (với app Android/backend có thể dùng mockup ảnh tĩnh `.webp` nhẹ hơn MP4 rất nhiều):
  ```jsx
  // src/components/DemoComputer.jsx
  const DemoComputer = ({ texture, ...props }) => {
    const group = useRef();
    const { nodes, materials } = useGLTF('/models/computer.glb');
    const txt = useVideoTexture(texture || '/textures/project/project1.mp4');
    // ...
    return <group ref={group} {...props} dispose={null}>...</group>;
  };
  ```
  Đồng thời thêm ảnh `spotlight2.webp`/`spotlight3.webp` (hoặc dùng CSS radial-gradient thay vì tải ảnh 362 KB cho hiệu ứng spotlight!) và `project2`/`project3` media.
- **Công sức:** 1–2 giờ.

#### C4. `npm run lint` crash ngay khi chạy trên clone sạch
- **Vị trí:** `eslint.config.js:3,23,30-31`, `package.json`
- **Bằng chứng `[Đã kiểm chứng]`:** Commit `98aa410` gỡ `eslint-plugin-react` khỏi `package.json` và `package-lock.json`, nhưng `eslint.config.js:3` vẫn `import react from 'eslint-plugin-react'`. Chạy `npm run lint` thoát `EXIT_NPM_LINT=2` với `ERR_MODULE_NOT_FOUND`.
- **Tác động:** Không có bất kỳ kiểm tra chất lượng tĩnh nào hoạt động; CI/CD nếu bật sẽ đỏ ngay bước đầu.
- **Cách sửa:** Xóa import/plugin `eslint-plugin-react` thừa trong `eslint.config.js` (vì React 19 không cần `react/jsx-runtime` cũ), hoặc cài lại đúng phiên bản tương thích React 19:
  ```js
  // eslint.config.js (tối giản)
  import js from '@eslint/js';
  import globals from 'globals';
  import reactHooks from 'eslint-plugin-react-hooks';
  import reactRefresh from 'eslint-plugin-react-refresh';

  export default [
    { ignores: ['dist'] },
    {
      files: ['**/*.{js,jsx}'],
      languageOptions: {
        ecmaVersion: 'latest',
        globals: globals.browser,
        parserOptions: { ecmaFeatures: { jsx: true }, sourceType: 'module' },
      },
      plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
      rules: {
        ...js.configs.recommended.rules,
        ...reactHooks.configs.recommended.rules,
        'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
        'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      },
    },
  ];
  ```
- **Công sức:** 15 phút.

---

### Mức CAO

#### H1. Hiệu năng Mobile quá tệ (Lighthouse **39/100**, LCP **8.8 s**, payload **4.1 MB**)
- **Vị trí:** `src/sections/About.jsx:5,95-105`, `src/sections/Projects.jsx:42-53`, `src/sections/Experience.jsx:56-65`, `src/components/Developer.jsx:13-16`, `src/index.css:1`, `public/assets/avt.png`
- **Bằng chứng `[Đã kiểm chứng]`:**
  - Tổng tải ban đầu: **4,106 KiB** / 53 requests (`earth-night.jpg` 699.4 KiB + `earth-topology.png` 370.0 KiB từ `unpkg.com`).
  - Bundle JS: `react-globe.gl` **1.23 MB** (raw), `extends` **725.66 kB**, `hls` **508.71 kB** (bị kéo vào bởi `useVideoTexture` dù không dùng HLS stream), `index` **463.40 kB**.
  - `public/assets/avt.png` thực chất là **JPEG 2448×3264 (395 KB)** kèm EXIF `Google` bị đổi đuôi `.png`, hiển thị ở `300×300px`.
  - `Developer.jsx:15-16` tải `clapping.fbx` (**436 KB**) và `victory.fbx` (**673 KB**) dù `workExperiences` chỉ dùng `idle` và `salute` → lãng phí **1.11 MB**.
  - Cả 3 `<Canvas>` / `<Globe>` mount ngay lúc tải trang (không có `IntersectionObserver`).
  - `src/index.css:1` dùng `@import url('https://fonts.cdnfonts.com/css/general-sans')` chặn render.
- **Tác động:** HR mở trên 4G/điện thoại dễ tắt tab trước khi thấy nội dung đầy đủ.
- **Cách sửa:**
  1. Gỡ bỏ `clapping.fbx` & `victory.fbx` khỏi `Developer.jsx` và `public/models/animations/`.
  2. Resize & convert `avt.png` sang `avt.webp` **640×640** (~25–40 KB, xóa EXIF).
  3. Thay `spotlight1.png` (362 KB) bằng CSS `radial-gradient(...)`.
  4. Cân nhắc nghiêm túc bỏ bớt 3D nặng (nhất là `react-globe.gl` 1.23 MB + 1.07 MB textures cho mỗi mục "Based in Da Nang"), hoặc chỉ mount WebGL khi cuộn gần tới viewport bằng `IntersectionObserver`:
     ```jsx
     // Lazy mount khi vào gần viewport
     const [visible, setVisible] = useState(false);
     useEffect(() => {
       const obs = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { rootMargin: '200px' });
       if (ref.current) obs.observe(ref.current);
       return () => obs.disconnect();
     }, []);
     ```
  5. Chuyển font sang `<link rel="preconnect">` + self-host woff2 (hoặc Google Fonts `display=swap`).
- **Công sức:** 3–6 giờ (hoặc 1 ngày nếu tái thiết kế bỏ bớt 3D).

#### H2. Thiếu bằng chứng & định vị Backend Engineering nghiêm trọng
- **Vị trí:** `src/sections/Hero.jsx:15-17`, `src/sections/Contact.jsx:118`, `src/constants/index.js:24-127`, `src/sections/Footer.jsx:4-13`
- **Bằng chứng `[Đã kiểm chứng]`:**
  - Hero ghi `"Specializing in highly interactive and modern web applications"` (ngôn ngữ Frontend).
  - Placeholder message ở `Contact.jsx:118` ghi `"Hi, I think we need a design system for our products..."` (bê nguyên từ template JS Mastery).
  - Chỉ **1/3 dự án** dùng Java/Spring Boot (`QR Ordering System`), không có link mã nguồn GitHub (`lequochuy05/order_by_qr`), không có sơ đồ kiến trúc/API docs/Swagger, không giải thích vai trò cá nhân (solo hay team).
  - Số liệu `"reducing order latency by ~70%"`, `"< 200ms updates"` (`constants/index.js:27,29`) không có chú thích cách đo hay link benchmark.
  - Project 2–3 ghi nhãn nút `"Live Site"` (`Projects.jsx:87`) nhưng mở repo GitHub.
  - Thiếu **nút tải CV (PDF)** và **LinkedIn**. `Experience.jsx` dùng logo `framer.svg` cho trường VKU và `notion.svg` cho `"Open to Work"`.
- **Tác động:** Nhà tuyển dụng Backend đọc 30 giây không thấy chiều sâu backend (DB schema, concurrency, auth, test, Docker, CI/CD) và nghi ngờ copy template.
- **Cách sửa:** Viết lại copy đúng vai trò Backend Intern/Fresher; bổ sung case study ngắn (Problem → Architecture/Solution → Role → Verified Metrics → Live Demo + Source Code); đổi `"Live Site"` → `"Source Code"` cho repo GitHub; thay icon Framer/Notion bằng logo VKU và icon phù hợp; thêm nút Download CV PDF + LinkedIn.
- **Công sức:** 3–5 giờ (kèm chuẩn bị nội dung & sơ đồ).

#### H3. Không có kiểm tra chống spam, validation yếu và toast lỗi bị kẹt vĩnh viễn trên Contact Form
- **Vị trí:** `src/sections/Contact.jsx:19-65,85-120`, `src/components/Alert.jsx:1-19`, `src/hooks/useAlert.js:1-12`
- **Bằng chứng `[Đã kiểm chứng]`:**
  - EmailJS gọi trực tiếp từ client không có honeypot, rate-limit hay CAPTCHA.
  - Nhập toàn dấu cách (`"   "`) ở `name`/`message` vượt qua HTML5 `required` và vẫn gửi request (đã kiểm chứng trên trình duyệt).
  - Không có `maxLength`, không kiểm tra `.trim()`.
  - `Contact.jsx:46`: gọi `hideAlert(false)` dù `hideAlert` không nhận tham số; dòng `52`: `setTimeout(..., [3000])` truyền mảng thay vì số; dòng `40,59`: truyền `show: true` thừa.
  - Ở nhánh lỗi (`Contact.jsx:54-63`), không có `setTimeout` tắt Alert và `Alert.jsx` không có nút đóng → lỗi kẹt vĩnh viễn.
- **Tác động:** Dễ bị bot gửi cạn quota EmailJS; trải nghiệm lỗi rất xấu.
- **Cách sửa:**
  ```jsx
  const trimmed = {
    name: form.name.trim(),
    email: form.email.trim(),
    message: form.message.trim(),
  };
  if (trimmed.name.length < 2 || trimmed.message.length < 10) {
    showAlert({ text: 'Vui lòng nhập tên (>= 2 ký tự) và nội dung (>= 10 ký tự).', type: 'danger' });
    return;
  }
  // Thêm honeypot input ẩn (name="website"), nếu có giá trị thì return im lặng
  // Thêm maxLength={100} / maxLength={2000}, nút đóng Alert và auto-dismiss trong nhánh catch/finally
  ```
- **Công sức:** 45 phút.

#### H4. 17 lỗ hổng bảo mật từ `npm audit` (2 Critical, 9 High)
- **Vị trí:** `package.json`, `package-lock.json`
- **Bằng chứng `[Đã kiểm chứng]`:** `npm audit` báo 17 lỗ hổng (`exit 1`). Đáng chú ý:
  - `vite@8.0.0` (Critical — path traversal / dev server WS / `server.fs.deny` bypass).
  - `cross-spawn@7.0.6` (Critical — command injection trên Windows, transitive qua `eslint@8.57.1` & `cross-env@7.0.3`).
  - `postcss`, `js-yaml`, `lodash-es`, `nanoid`, `picomatch`, `source-map-js`, `zod`, `browserslist`, `brace-expansion` (High).
  - `fflate@0.6.10` (Moderate — transitive runtime qua `@react-three/drei` → `three-stdlib`).
- **Tác động:** Phần lớn là công cụ dev/build nên ít rủi ro trực tiếp trên static hosting, nhưng `vite` dev server có thể bị khai thác khi chạy local/network, và `fflate` nằm trong runtime bundle nếu parse archive zip. Ngoài ra repo giữ đồng thời cả `eslint@8.57.1` (EOL) và `eslint@9.39.4`.
- **Cách sửa:** Chạy `npm audit fix` (kiểm tra diff `package-lock.json` + test lại build/dev), nâng `vite` lên bản vá mới nhất, và gỡ `@react-three/eslint-plugin@0.1.2` nếu không tương thích ESLint 9.
- **Công sức:** 30 phút.

#### H5. Không có CI/CD, `.env.example`, `vercel.json` và 17 file sửa dở chưa push
- **Vị trí:** Root repository, `.github/` (không tồn tại)
- **Bằng chứng `[Đã kiểm chứng]`:** Không có `.github/workflows/`, `.env.example`, `vercel.json`. Kiểm tra máy local cho thấy `/home/qhuy/Documents/portfolio` có 17 file sửa chưa commit (từ 07/2026) khác với GitHub (`04/2026`).
- **Tác động:** Người khác clone repo không biết cần khai báo 3 biến `VITE_EMAILJS_*` nào; không có cổng kiểm tra lint/build tự động; thiếu security headers (`CSP`, `X-Content-Type-Options`, `Referrer-Policy`).
- **Cách sửa:** Thêm `.env.example`:
  ```env
  VITE_EMAILJS_SERVICE_ID=your_service_id
  VITE_EMAILJS_TEMPLATE_ID=your_template_id
  VITE_EMAILJS_PUBLIC_KEY=your_public_key
  ```
  Thêm `.github/workflows/ci.yml` chạy `npm ci && npm run lint && npm run build`.
- **Công sức:** 30 phút.

---

### Mức TRUNG BÌNH

#### M1. Lỗi layout rõ rệt ở Hero, About, Mobile Menu & Globe
- **Vị trí:** `src/sections/Hero.jsx:6-14`, `src/sections/About.jsx:57-59,93-105`, `src/sections/Navbar.jsx:23-49`, `src/index.css:59-61`
- **Bằng chứng `[Đã kiểm chứng]`:**
  - `Hero.jsx:12`: `className="hero_tag text-left ..."` bị `.hero_tag` (`text-center` trong `src/index.css:60`) đè → `BACKEND DEVELOPER` căn giữa, lệch khỏi dòng chào & nút CTA căn trái; cột `xl:w-1/2` để trống cả hai bên ở 1440px.
  - `About.jsx:57-59`: cột `md:w-5/12` chỉ chứa div blur rỗng (`0px`), đẩy `Tech Stack` lệch hẳn sang 1 phía trên 768px và 1440px.
  - `About.jsx:93-105`: Globe `400×400` + `scale-[1.2]` = `480×480` bị cắt trong card `320px` trên 375px; không set `pointOfView` nên quay về phía châu Phi/châu Âu thay vì Đà Nẵng.
  - `Navbar.jsx`: thiếu mục `Education` (`#experience`), logo `href="/"` gây full reload, menu mobile mở đè lên chữ `BACKEND DEVELOPER`.
  - Thiếu `color-scheme: dark` trong CSS nên thanh cuộn trình duyệt có nền trắng.
- **Cách sửa:** Bỏ `text-center` khỏi `.hero_tag`, căn giữa đồng nhất hoặc thêm visual/stats card bên phải Hero; bỏ cột rỗng ở `About`; cho Globe kích thước responsive (ví dụ `width={Math.min(size, 360)}`) và đặt `globeRef.current.pointOfView({ lat: 16.0544, lng: 108.2022, altitude: 2.2 })`; thêm `color-scheme: dark;` trên `:root`.
- **Công sức:** 1–2 giờ.

#### M2. Accessibility (WCAG AA contrast, HTML ngữ nghĩa, bàn phím, reduced motion)
- **Vị trí:** `src/sections/Hero.jsx:19-21`, `src/sections/About.jsx:87`, `src/sections/Experience.jsx:16,23`, `src/sections/Projects.jsx:35,93,101`, `src/sections/Contact.jsx:77`, `src/sections/Navbar.jsx:31-36`, `tailwind.config.js:23`
- **Bằng chứng `[Đã kiểm chứng]`:**
  - Lighthouse đánh dấu 5 phần tử `text-white-500` (`#64748b`) trượt tương phản: trên `#0f172a` chỉ đạt **3.75:1**, trên `#020617` chỉ đạt **4.24:1** (cần ≥ `4.5:1` cho chữ thường).
  - Lồng `<button>` trong `<a>` (`Hero.jsx:19-21`) là HTML không hợp lệ.
  - `Projects.jsx:35` và `Experience.jsx:16` dùng `<p className="head-text">` thay cho `<h2>`; `Contact.jsx:77` nhảy thẳng sang `<h3>`.
  - `<div onClick>` ở `About.jsx:87` và `Experience.jsx:23` không focus/nhấn Enter được bằng bàn phím.
  - Hamburger button (`Navbar.jsx:31-36`) thiếu `aria-expanded={isOpen}` và dùng `focus:outline-none` làm mất focus indicator. Nút mũi tên carousel (`Projects.jsx:93,101`) thiếu `aria-label`.
  - Không có `@media (prefers-reduced-motion: reduce)` cho `waving-hand`, `btn-ping`, GSAP và 3D animation.
- **Cách sửa:** Đổi `white.500` sang `#94a3b8` (`5.71:1` trên `#1e293b`, `6.96:1` trên `#0f172a`, `7.87:1` trên `#020617`); thay `<a href="#contact"><Button /></a>` bằng `<a href="#contact" className="btn ...">`; đổi `<div onClick>` thành `<button type="button">`; thêm `aria-expanded`, `aria-label`, `focus-visible:ring-2`.
- **Công sức:** 1–2 giờ.

#### M3. SEO & chia sẻ mạng xã hội chưa hoàn thiện
- **Vị trí:** `index.html:1-22`, `public/`
- **Bằng chứng `[Đã kiểm chứng]`:** Lighthouse SEO **92/100** báo `robots.txt is not valid — 21 errors found` (do không có `public/robots.txt`, server SPA trả về `index.html`). Thiếu `og:image`, `og:url`, `twitter:card`, `canonical`, `sitemap.xml`, JSON-LD `Person`.
- **Cách sửa:** Tạo `public/robots.txt`, `public/sitemap.xml`, thêm meta `og:image` (ảnh 1200×630), `og:url`, `twitter:card="summary_large_image"`, `link rel="canonical"`, và JSON-LD `schema.org/Person`.
- **Công sức:** 30–45 phút.

#### M4. Code thừa, sai đường dẫn tương đối & thiếu `ErrorBoundary`
- **Vị trí:** `src/components/DemoComputer.jsx:9,28`, `src/components/Alert.jsx:5-7`, `src/sections/Navbar.jsx:35`, `src/sections/About.jsx:10,13,40,88`, `tailwind.config.js:27`, `package.json:21,27-28`, `public/assets/logo1.png`
- **Bằng chứng `[Đã kiểm chứng]`:**
  - `DemoComputer.jsx:9`: biến `actions` khai báo không dùng; dòng `28`: `{...props}` truyền cả `texture` xuống `<group>`.
  - `Alert.jsx:5,7`: dùng cả `p-2` lẫn `p-5`.
  - `Navbar.jsx:35` & `About.jsx:10,13,40,88`: dùng đường dẫn tương đối `assets/...` (không có `/` đầu) — sẽ vỡ nếu sau này thêm nested route.
  - `tailwind.config.js:27`: `terminal: "url('/assets/terminal.png')"` trỏ tới file đã xóa.
  - `public/assets/logo1.png` (28 KB) không được tham chiếu ở đâu.
  - `package.json:21`: `react-responsive` không được import ở bất kỳ file nào.
  - Không có `ErrorBoundary` bọc quanh 3 `<Canvas>`/`<Globe>` (máy tắt WebGL hoặc context lost sẽ crash cả app).
  - Trong DOM có 1 `<img>` ẩn với `src=""`.
- **Cách sửa:** Dọn từng mục trên và thêm class `CanvasErrorBoundary` fallback sang ảnh tĩnh khi WebGL lỗi.
- **Công sức:** 1 giờ.

#### M5. `README.md`, lịch sử Git và metadata repo quá sơ sài
- **Vị trí:** `README.md:1-2`, `git log`, GitHub repo settings
- **Bằng chứng `[Đã kiểm chứng]`:** `README.md` chỉ có 2 dòng (`# Portfolio` / `Project portfolio cá nhân.`). GitHub repo `description: null`, `topics: []`, `license: null`. 4/6 commit message là `"update"`/`"portfolio"`. Thư mục `.git` nặng **17 MB** do lịch sử còn giữ các file 3D/video lớn đã xóa ở commit `6b9e901`.
- **Cách sửa:** Viết `README.md` chuẩn (mục tiêu, tech stack, ảnh preview, biến môi trường, hướng dẫn chạy local, link live, license MIT); thêm description + topics trên GitHub; dùng Conventional Commits (`feat:`, `fix:`, `perf:`, `chore:`) từ nay trở đi.
- **Công sức:** 30 phút.

---

### Mức THẤP

#### L1. Sai tỉ lệ ảnh mũi tên (`image-aspect-ratio`)
- **Vị trí:** `src/sections/Projects.jsx:94,102`
- **Bằng chứng `[Đã kiểm chứng]`:** Lighthouse cảnh báo `left-arrow.png` (`41×36`, ratio `1.14`) và `right-arrow.png` (`40×36`, ratio `1.11`) bị ép vào `20×20` (`1.00`).
- **Cách sửa:** Dùng inline SVG icon (ví dụ `lucide-react` hoặc SVG mũi tên 24×24) để sắc nét, đúng tỉ lệ và giảm 2 HTTP requests.
- **Công sức:** 10 phút.

#### L2. Metadata EXIF trong ảnh đại diện & tên file sai định dạng
- **Vị trí:** `public/assets/avt.png`
- **Bằng chứng `[Đã kiểm chứng]`:** File là JPEG (`JFIF 1.01`, `2448×3264`) nhưng đặt tên `.png`, còn marker `Exif` / `Google` (chưa thấy chuỗi `GPS`).
- **Cách sửa:** Strip metadata EXIF khi nén sang `avt.webp`.
- **Công sức:** 5 phút (làm cùng H1).

#### L3. Phụ thuộc vào CDN bên thứ ba không ghim version
- **Vị trí:** `src/sections/About.jsx:8-17,102-103`, `src/constants/index.js:48,70,75,97,102`
- **Bằng chứng `[Đã kiểm chứng]`:** Dùng `devicons/devicon@latest` và `unpkg.com/three-globe/example/...` không ghim phiên bản cụ thể. Nếu CDN đổi cấu trúc hoặc sập, icon/Globe biến mất.
- **Cách sửa:** Tải icon SVG về `public/icons/` hoặc dùng gói npm `react-icons` / `simple-icons`; self-host texture (hoặc bỏ Globe).
- **Công sức:** 20 phút.

---

## 6. Lộ trình khắc phục

### Giai đoạn 1: Sửa ngay (trong 1 buổi — ~2–3 giờ)
1. Kiểm tra & sửa lại link deploy Vercel của portfolio (`homepage` trên GitHub) và link `QR Ordering System` (`https://wqros.app` + link repo `https://github.com/lequochuy05/order_by_qr`). **(C1)**
2. Sửa `to_email` trong `Contact.jsx` sang `wuchuy05.dev@gmail.com` và đưa vào `constants/index.js`. **(C2)**
3. Sửa `eslint.config.js` để `npm run lint` chạy xanh, gỡ `react-responsive` & `@react-three/eslint-plugin` lỗi thời, chạy `npm audit fix`. **(C4, H4)**
4. Rà soát 17 file đang sửa dở ở máy local (`/home/qhuy/Documents/portfolio`) — loại bỏ phần lỗi thời, giữ phần tốt và commit/push gọn gàng theo Conventional Commits.
5. Sửa `DemoComputer.jsx` nhận prop `texture`, thêm ảnh/video cho Project 2 & 3 (hoặc đổi sang mockup ảnh tĩnh `.webp`). **(C3)**
6. Sửa validation form Contact (`.trim()`, `maxLength`, honeypot, nút đóng Alert, tự tắt Alert khi lỗi). **(H3)**

### Giai đoạn 2: Trong 1 tuần (nâng lên mức "Sẵn sàng ứng tuyển Intern/Fresher")
1. **Tái định vị nội dung Backend:** Viết lại Hero/About/Contact placeholder; thêm nút **Download CV (PDF)** và **LinkedIn**; trình bày 3 dự án mạnh nhất (ưu tiên `order_by_qr`, thêm dự án backend/API thật từ GitHub nếu phù hợp) theo cấu trúc **Vấn đề → Vai trò → Kiến trúc/Giải pháp → Kết quả có cơ sở → Demo & Source Code**. **(H2)**
2. **Tối ưu hiệu năng:** Resize & đổi `avt.png` → `avt.webp` 640px (xóa EXIF), xóa `clapping.fbx`/`victory.fbx` (1.11 MB), thay `spotlight*.png` bằng CSS gradient, thêm `IntersectionObserver` (hoặc thay Globe bằng bản đồ tĩnh/card vị trí nhẹ để đưa Mobile Perf từ 39 lên >85). **(H1)**
3. **Sửa UI/UX & Accessibility:** Hero alignment, cột rỗng `Tech Stack`, `Globe pointOfView`, `color-scheme: dark`, `text-white-500` → `#94a3b8`, bỏ `<button>` lồng trong `<a>`, sửa heading `<h2>`, keyboard support, `aria-expanded`, `aria-label`, `prefers-reduced-motion`, thêm `ErrorBoundary`. **(M1, M2, M4)**
4. **Hoàn thiện DevOps, SEO & Docs:** Thêm `.env.example`, `.github/workflows/ci.yml`, `public/robots.txt`, `sitemap.xml`, `og:image`, Twitter Cards, viết lại `README.md` có ảnh chụp và hướng dẫn chạy. **(H5, M3, M5)**

### Giai đoạn 3: Nâng cấp sau (tạo lợi thế vượt trội cho ứng viên Backend)
1. Thêm trang case study chi tiết (`/projects/qr-ordering-system`) có **sơ đồ kiến trúc Mermaid/SVG**, **ERD database**, mô tả xử lý concurrency & WebSocket, link Swagger/OpenAPI live và kết quả load-test (`k6` / `wrk`) minh bạch.
2. Cân nhắc chuyển sang **TypeScript** + thêm Playwright smoke test kiểm tra không có ảnh 404/lỗi console trên CI.
3. Làm sạch lịch sử git (`git filter-repo`) nếu muốn giảm dung lượng `.git` từ 17 MB xuống <2 MB (lưu ý phải force-push nên cần cân nhắc kỹ).
4. Thay EmailJS phía client bằng serverless endpoint (Vercel Function) có rate-limit & Cloudflare Turnstile để chặn spam triệt để và không phụ thuộc quota client key.

---

## 7. Những gì chưa kiểm tra được & Lý do

1. **Gửi email thực tế qua EmailJS:** Bản clone sạch không có `.env` và quy tắc đánh giá cấm gửi email rác ra dịch vụ ngoài, nên chỉ kiểm chứng nhánh lỗi khi thiếu `publicKey` (và phát hiện lỗi `to_email` trực tiếp từ mã nguồn).
2. **Chất lượng code nội bộ của 2 repo dự án `Onix` và `HotelManagement`:** Ngoài phạm vi đánh giá repo `portfolio` (chỉ kiểm tra HTTP `200` của link GitHub).
3. **Giả lập `prefers-color-scheme: light` ở cấp OS:** Công cụ trình duyệt tự động không hỗ trợ `page.emulateMedia()`, nên chỉ kiểm chứng bằng cách quét DOM (không có theme toggle) và CSS (không có media query `prefers-color-scheme`).
4. **Nội dung chi tiết từng tag EXIF nhị phân của `avt.png`:** Không cài `exiftool`; đã kiểm chứng định dạng JPEG `2448×3264`, có marker `Exif` & `Google`, và không chứa chuỗi `GPS`.
5. **Điểm Lighthouse trên thiết bị di động thật có GPU:** Đã đo bằng Lighthouse `13.9.1` với SwiftShader (software WebGL), do đó các chỉ số JS/TBT có thể cao hơn thiết bị có GPU rời.
6. **Chính xác `document.documentElement.scrollWidth`:** Trình duyệt tự động không hỗ trợ `page.evaluate()`, nên kiểm tra tràn ngang dựa trên bounding box của `html`, `body`, `header`, các `section`, `footer` và `<canvas>`.
7. **Sơ lược trạng thái live của `https://wqros.app`:** Chưa kiểm tra sâu luồng đặt món bên trong domain này vì nằm ngoài repo `portfolio`.
