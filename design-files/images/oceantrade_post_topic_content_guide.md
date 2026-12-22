# OCEANTRADE — Post & Topic Content & Image Guide (3× Retina)

Tài liệu hướng dẫn chi tiết dành cho đội ngũ phát triển và biên tập nội dung khi xây dựng, mở rộng hoặc cập nhật bài viết (**Post Detail**) và hồ sơ chuyên đề (**Topic Detail**) trên hệ thống website **OCEANTRADE** (hỗ trợ song ngữ **EN / VI**, Desktop & Mobile).

---

## 1. Quy chuẩn hình ảnh Cover & Hình chi tiết (@ 3× Apple Retina)

Toàn bộ ảnh Cover và ảnh minh họa trong bài viết đều được xuất sẵn ở độ phân giải **3× Apple Retina** trong lưới ảnh độc lập trên canvas (thư mục `images/retina/`), đặt tên tiếng Anh chuẩn hóa và giữ nguyên tên file khi đưa vào thư mục `images/` của website:

| Loại ảnh | Tỷ lệ | Kích thước 3× Retina | Vị trí sử dụng |
| :--- | :--- | :--- | :--- |
| **Topic Hero Cover** | `16:9` | `4320 × 2411 px` (hoặc `2100 × 2812` / `2400 × 1340`) | Ảnh nền Hero của trang `OceanTradeTopicDetail.html` |
| **Post Cover (Card & Hero)** | `4:3` hoặc `16:9` | `2400 × 1792 px` hoặc `2400 × 1340 px` | Ảnh thẻ bài viết ở `OceanTradeNews.html` & ảnh đầu trang `OceanTradePostDetail.html` |
| **Post Inline Detail Image** | `16:9` | `2400 × 1340 px` | Ảnh minh họa giữa bài (`#post-detail-img`) kèm chú thích song ngữ |

> **Lưu ý xuất file:** Chọn node ảnh trong lưới **3× Retina Image Grid** trên canvas → nhấn **Download (`Shift+D`)** → lưu vào `images/<filename>.jpg`. Không đổi tên file để giữ đồng bộ với `IMAGE_GUIDE.md`.

---

## 2. Bảng ánh xạ ảnh Cover & Chi tiết hiện có

### A. 9 Bài viết (`OceanTradeNews.html` & `OceanTradePostDetail.html`)
| Slug (`?post=...`) | English Cover Title | Cover Filename (`3× Retina`) | Inline Detail Filename (`2400×1340`) |
| :--- | :--- | :--- | :--- |
| `featured` | News Featured — Global Seafood Trade Routes | `news_featured_global_trade.jpg` (`2400×1340`) | `post_detail_port_logistics.jpg` |
| `art1` | News Article 01 — Seafood Sourcing Strategy | `news_art_01_sourcing.jpg` (`2400×1792`) | `post_detail_seafood_grading.jpg` |
| `art2` | News Article 02 — Frozen Food Trading Standards | `news_art_02_frozen.jpg` (`2400×1792`) | `post_detail_frozen_iqf.jpg` |
| `art3` | News Article 03 — Import & Export Workflow | `news_art_03_import_export.jpg` (`2400×1792`) | `post_detail_port_logistics.jpg` |
| `art4` | News Article 04 — Global Market Perspectives | `news_art_04_market_trends.jpg` (`2400×1792`) | `post_detail_market_portion.jpg` |
| `art5` | News Article 05 — OceanTrade Corporate Update | `news_art_05_company_news.jpg` (`2400×1340`) | `post_detail_port_logistics.jpg` |
| `art6` | News Article 06 — Product Specifications Guide | `news_art_06_specs.jpg` (`2400×1792`) | `post_detail_seafood_grading.jpg` |
| `art7` | News Article 07 — Cold-Chain Packaging | `news_art_07_cold_chain.jpg` (`2400×1792`) | `post_detail_frozen_iqf.jpg` |
| `art8` | News Article 08 — Trade Documentation | `news_art_08_documentation.jpg` (`2400×1792`) | `post_detail_port_logistics.jpg` |

### B. 4 Hồ sơ Chuyên đề (`OceanTradeTopicDetail.html`)
| Slug (`?topic=...`) | English Hero Cover Title | Hero Cover Filename (`3× Retina`) | Framework Image |
| :--- | :--- | :--- | :--- |
| `seafood` | News Topic — Seafood Industry Dossier | `news_topic_seafood.jpg` (`2100×2812`) | `news_art_06_specs.jpg` |
| `frozen` | News Topic — Frozen Food Dossier | `news_topic_frozen.jpg` (`4320×2411`) | `news_art_02_frozen.jpg` |
| `trade` | News Topic — International Trade Dossier | `news_topic_trade.jpg` (`2400×1340`) | `trade_export_outbound.jpg` |
| `trends` | News Topic — Market Perspectives Dossier | `news_topic_trends.jpg` (`4320×2411`) | `news_featured_global_trade.jpg` |

---

## 3. Hướng dẫn thêm Bài viết mới (`Post Detail`)

Dữ liệu bài viết nằm trong biến `postsData` ở cả 2 file:
- Desktop: `screens/oceantrade-post-detail/OceanTradePostDetail.html`
- Mobile: `screens/oceantrade-post-detail-mobile/OceanTradePostDetailMobile.html`

### Bước 1: Chuẩn bị ảnh Cover & ảnh chi tiết
1. Đặt ảnh Cover vào `images/news_art_09_<ten_tieng_anh>.jpg` (tỷ lệ 4:3, `2400×1792 px` @3×).
2. Chọn hoặc bổ sung ảnh minh họa chi tiết 16:9 (`2400×1340 px` @3×) vào `images/post_detail_<ten_tieng_anh>.jpg`.

### Bước 2: Thêm object mới vào `postsData`
Nhân bản một entry trong `postsData` (ví dụ `art9`) và điền đầy đủ song ngữ `en` / `vi`:

```javascript
art9: {
  img: '../../images/news_art_09_<ten_tieng_anh>.jpg',
  detailImg: '../../images/post_detail_<ten_tieng_anh>.jpg',
  related: ['art1', 'art3', 'art6'],
  en: {
    cat: 'SEAFOOD INSIGHTS',
    date: 'Nov 2026',
    readTime: '5 min read',
    desk: 'OceanTrade Seafood Desk',
    title: 'English Article Title.',
    lead: '1–2 sentence executive summary shown under the title.',
    p1: 'Opening context paragraph...',
    h2a: 'First Subheading',
    p2: 'Detailed paragraph 2...',
    quote: 'Concise editorial pull-quote summarizing the core takeaway.',
    detailCaption: 'Caption describing the inline 16:9 photograph.',
    h2b: 'Second Subheading',
    p3: 'Detailed paragraph 3...',
    p4: 'Detailed paragraph 4...',
    p5: 'Closing operational takeaway paragraph...',
    takeaways: [
      'Key commercial takeaway 1',
      'Key commercial takeaway 2',
      'Key commercial takeaway 3'
    ]
  },
  vi: {
    cat: 'THỦY HẢI SẢN',
    date: 'Tháng 11/2026',
    readTime: '5 phút đọc',
    desk: 'Ban Thương mại Thủy hải sản',
    title: 'Tiêu đề bài viết tiếng Việt.',
    lead: 'Tóm tắt ngắn 1–2 câu hiển thị ngay dưới tiêu đề.',
    p1: 'Đoạn mở đầu...',
    h2a: 'Tiêu đề mục 1',
    p2: 'Đoạn phân tích 2...',
    quote: 'Trích dẫn nổi bật tóm tắt thông điệp chính của bài viết.',
    detailCaption: 'Chú thích tiếng Việt cho ảnh minh họa 16:9.',
    h2b: 'Tiêu đề mục 2',
    p3: 'Đoạn phân tích 3...',
    p4: 'Đoạn phân tích 4...',
    p5: 'Đoạn kết luận thực tiễn...',
    takeaways: [
      'Điểm cốt lõi 1',
      'Điểm cốt lõi 2',
      'Điểm cốt lõi 3'
    ]
  }
}
```

### Bước 3: Gắn liên kết vào trang News (`OceanTradeNews.html` & `OceanTradeNewsMobile.html`)
Thêm một `<article class="news-card ..." data-category="...">` mới vào lưới bài viết, trỏ `href` tới:
- Desktop: `../oceantrade-post-detail/OceanTradePostDetail.html?post=art9`
- Mobile: `../oceantrade-post-detail-mobile/OceanTradePostDetailMobile.html?post=art9`

---

## 4. Hướng dẫn thêm Chủ đề mới (`Topic Detail`)

Dữ liệu chuyên đề nằm trong biến `topicsData` ở cả 2 file:
- Desktop: `screens/oceantrade-topic-detail/OceanTradeTopicDetail.html`
- Mobile: `screens/oceantrade-topic-detail-mobile/OceanTradeTopicDetailMobile.html`

### Cấu trúc một entry trong `topicsData`
```javascript
sustainability: {
  num: '05',
  heroImg: '../../images/news_topic_sustainability.jpg',      // 4320×2411 @3x
  frameworkImg: '../../images/quality_commitment_ocean.jpg', // 2400×1340 @3x
  ctaHref: '../oceantrade-quality/OceanTradeQuality.html',
  nextSlug: 'seafood',
  articles: [
    {
      id: 'art1',
      img: '../../images/news_art_01_sourcing.jpg',
      dateEn: 'Oct 2026', dateVi: 'Tháng 10/2026',
      catEn: 'SEAFOOD INSIGHTS', catVi: 'THỦY HẢI SẢN',
      titleEn: '...', titleVi: '...',
      descEn: '...', descVi: '...'
    }
  ],
  en: {
    breadcrumb: 'TOPIC 05',
    eyebrow: 'INDUSTRY DOSSIER — TOPIC 05',
    title: 'Topic Title',
    heroDesc: '...',
    ctaText: '...',
    focusMetric: 'Short Metric',
    focusNote: '...',
    execHeading: '...',
    execP1: '...',
    execP2: '...',
    pillars: [
      { tag: 'PILLAR 01', title: '...', desc: '...' },
      { tag: 'PILLAR 02', title: '...', desc: '...' },
      { tag: 'PILLAR 03', title: '...', desc: '...' }
    ],
    frameworkHeading: '...',
    frameworkCards: [
      { icon: 'fact_check', title: '...', desc: '...' },
      { icon: 'ac_unit', title: '...', desc: '...' },
      { icon: 'description', title: '...', desc: '...' },
      { icon: 'handshake', title: '...', desc: '...' }
    ],
    articlesHeading: 'Articles in This Topic',
    nextLabel: '01 — Seafood Industry'
  },
  vi: { /* Nội dung tiếng Việt tương ứng */ }
}
```

### Kết nối từ trang News
Khi thêm chủ đề mới, cập nhật thêm thẻ chủ đề ở mục **Topics Overview** trên `OceanTradeNews.html` & `OceanTradeNewsMobile.html` với đường dẫn `?topic=<slug>`, đồng thời thêm nút chuyển nhanh ở thanh **Topic Switcher** đầu trang `OceanTradeTopicDetail.html`.
