# OCEANTRADE — Global Seafood & Frozen Food Trading

> **Lưu ý:** Đây là **trang web mẫu (demo) thuộc sản phẩm của [NK làm web](https://nklamweb.com)**, phục vụ mục đích trưng bày giao diện và trải nghiệm người dùng. Nội dung minh họa không đại diện cho giao dịch thương mại thực tế.
>
> 🔗 **Live Demo:** [https://ocean-trade.nklamweb.com](https://ocean-trade.nklamweb.com)

---

## Tổng quan dự án

**OCEANTRADE** là website doanh nghiệp B2B song ngữ (**Tiếng Việt / Tiếng Anh**) cho lĩnh vực thương mại quốc tế thủy hải sản và thực phẩm đông lạnh. Giao diện được thiết kế theo phong cách editorial doanh nghiệp hiện đại, tối ưu trải nghiệm đọc và thao tác trên cả desktop lẫn di động.

### Các trang & tính năng chính

- **Trang chủ (`/`):** Hero slider tự động chuyển cảnh, bản đồ mạng lưới thương mại toàn cầu có hiệu ứng tuyến vận chuyển, giới thiệu 2 mảng kinh doanh chính (Thủy hải sản & Thực phẩm đông lạnh), bento grid năng lực và CTA báo giá nhanh.
- **Giới thiệu (`/about`):** Hồ sơ doanh nghiệp, tầm nhìn, phương pháp làm việc và tiêu chuẩn hợp tác B2B.
- **Sản phẩm (`/products`):** Danh mục thủy hải sản & thực phẩm đông lạnh với bộ lọc thực tế, thông số quy cách/cấp đông/đóng gói tối ưu cho cả mobile và desktop, kết nối trực tiếp form báo giá.
- **Xuất nhập khẩu (`/import-export`):** Quy trình vận hành xuất khẩu và nhập khẩu chuỗi lạnh.
- **Chất lượng (`/quality`):** Tiêu chuẩn kiểm định, truy xuất nguồn gốc, bao bì và kiểm soát nhiệt độ.
- **Tin tức & Góc nhìn (`/news`, `/news/[slug]`):** Bài viết nổi bật, tìm kiếm theo thời gian thực, bộ lọc danh mục (desktop), phân trang và trang chi tiết bài viết xuất tĩnh qua `generateStaticParams`.
- **Chuyên đề ngành (`/topics/[slug]`):** 4 hồ sơ chuyên đề chuyên sâu về thủy hải sản, thực phẩm đông lạnh, thương mại quốc tế và xu hướng thị trường.
- **Liên hệ (`/contact`):** Form Liên hệ & Yêu cầu báo giá 2 tab, custom selectbox mượt mà, thông tin trụ sở và accordion FAQ.
- **Trải nghiệm nâng cao:** Cuộn chuột mềm mại bằng **Lenis**, animation chuyển trang/menu/modal bằng **Motion**, thanh thông báo demo `.demo-notice` chuẩn thương hiệu **NK làm web**, và toàn bộ hình ảnh `.webp` đã được nén tối ưu dung lượng.

---

## Công nghệ sử dụng

- **Framework:** Next.js 15 (App Router, hỗ trợ Static Export)
- **Ngôn ngữ:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Animation:** Motion (`motion/react`)
- **Smooth Scroll:** Lenis (`lenis`)
- **Fonts:** Manrope, DM Sans, Be Vietnam Pro (qua `next/font/google`)

---

## Chạy dự án ở môi trường local

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy server phát triển (http://localhost:3000)
npm run dev

# 3. Kiểm tra lint
npm run lint

# 4. Build chế độ Node.js / standalone thông thường
npm run build

# 5. Build xuất tĩnh cho GitHub Pages (xuất ra thư mục out/)
npm run build:gh-pages
```

---

## Cấu hình triển khai GitHub Pages & Cloudflare DNS

Dự án đã tích hợp sẵn:
- `.github/workflows/deploy.yml` (tự động build với `GITHUB_PAGES=true` và deploy lên GitHub Pages mỗi khi push nhánh `main`)
- `next.config.ts` (bật `output: "export"`, `trailingSlash: true` và custom image loader `lib/image-loader.ts` khi có biến môi trường `GITHUB_PAGES=true`)
- `CNAME` và `public/CNAME` chứa tên miền thuần `ocean-trade.nklamweb.com` (đúng chuẩn GitHub Pages không kèm `https://`)
- `public/.nojekyll` để đảm bảo thư mục `_next/` không bị Jekyll bỏ qua

> **Ghi chú về lockfile trên GitHub Actions:** Workflow `.github/workflows/deploy.yml` không ép `cache: 'npm'` cứng và tự động chọn `npm ci` (nếu có `package-lock.json`) hoặc `npm install` (nếu không có), giúp tránh hoàn toàn lỗi `Dependencies lock file is not found`.

### Bước 1: Bật GitHub Pages trong repository

1. Mở repository trên GitHub → vào **Settings** → **Pages**.
2. Tại mục **Build and deployment** → **Source**, chọn **GitHub Actions**.
3. Push code lên nhánh `main` (hoặc chạy thủ công workflow **Deploy Next.js to GitHub Pages** ở tab **Actions**).

### Bước 2: Cấu hình DNS trên Cloudflare

1. Vào bảng điều khiển **Cloudflare** → chọn tên miền `nklamweb.com` → mục **DNS** → **Records**.
2. Thêm bản ghi CNAME mới:
   - **Type:** `CNAME`
   - **Name:** `ocean-trade`
   - **Target:** `<ten-tai-khoan-github>.github.io`
   - **Proxy status:** **DNS only (tắt đám mây cam)** trong quá trình xác thực tên miền và cấp chứng chỉ SSL từ GitHub Pages.
3. Lưu bản ghi và chờ DNS cập nhật (thường từ vài phút đến 15 phút).

### Bước 3: Xác thực tên miền & bật Enforce HTTPS trên GitHub

1. Quay lại **Settings** → **Pages** trên GitHub.
2. Tại mục **Custom domain**, đảm bảo giá trị là `ocean-trade.nklamweb.com` (tự động nhận từ file `CNAME`).
3. Chờ **DNS check successful**, sau đó tích chọn **Enforce HTTPS**.
4. Truy cập kiểm tra tại [https://ocean-trade.nklamweb.com](https://ocean-trade.nklamweb.com).

---

© Bản quyền giao diện demo thuộc về **[NK làm web](https://nklamweb.com)**.
