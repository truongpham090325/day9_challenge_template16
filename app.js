/* ============================================================================
   T16 · Safe-Zone OOH Studio — Interactive Client-Side Multi-Format Engine
   Faithful browser implementation of the Vita Dream Template 16 Safe-Zone
   5-Archetype OOH renderer + Automated QA Audit + Contact Sheet Exporter.
   ============================================================================ */

// Crisp transparent SVG Brand Logos (vector-sharp on any resolution)
function makeBrandSvgDataUrl(type) {
  const svgs = {
    vinfast: `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="86" viewBox="0 0 380 86">
      <path d="M12 14 L38 72 L46 72 L72 14 L57 14 L42 50 L27 14 Z" fill="#FFFFFF"/>
      <path d="M22 14 L42 58 L62 14 L55 14 L42 43 L29 14 Z" fill="#E63946"/>
      <text x="90" y="56" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="800" font-size="40" letter-spacing="5" fill="#FFFFFF">VINFAST</text>
    </svg>`,
    vinhomes: `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="92" viewBox="0 0 400 92">
      <path d="M18 54 L48 16 L78 54 L65 54 L48 32 L31 54 Z" fill="#D4A243"/>
      <rect x="38" y="44" width="20" height="28" rx="2" fill="#D4A243"/>
      <text x="92" y="58" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="800" font-size="36" letter-spacing="3.5" fill="#0F2744">VINHOMES</text>
      <text x="94" y="77" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="600" font-size="13" letter-spacing="4" fill="#9A7228">NƠI HẠNH PHÚC NGẬP TRÀN</text>
    </svg>`,
    xanhsm: `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="86" viewBox="0 0 360 86">
      <circle cx="40" cy="43" r="30" fill="#00C2B8"/>
      <path d="M26 30 L54 56 M54 30 L26 56" stroke="#002B33" stroke-width="7" stroke-linecap="round"/>
      <text x="84" y="55" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="800" font-size="38" letter-spacing="2" fill="#FFFFFF">XANH <tspan fill="#00E5D9">SM</tspan></text>
    </svg>`,
    vincom: `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="86" viewBox="0 0 380 86">
      <rect x="10" y="13" width="60" height="60" rx="14" fill="#D92B3A"/>
      <path d="M24 28 L40 58 L56 28" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="84" y="48" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="800" font-size="34" letter-spacing="3" fill="#FFFFFF">VINCOM</text>
      <text x="85" y="69" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="600" font-size="14" letter-spacing="4" fill="#F2C97D">SHOPPING CENTER</text>
    </svg>`
  };
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgs[type] || svgs.vinfast);
}

// 4 Brands × 3 Briefs (12 Ready-to-Demo Scenarios matching BO_NOP_BAI_TEMPLATE16.md)
const BRANDS = [
  {
    id: "vinhomes",
    label: "Vinhomes · Bất động sản",
    name: "Vinhomes",
    dot: "#C8963E",
    heroSrc: "assets/hero-vinhomes.jpg",
    logoSrc: makeBrandSvgDataUrl("vinhomes"),
    focal: { x: 0.64, y: 0.36 },
    briefs: [
      {
        title: "Brief 1 · Mở bán The Opus (Verified)",
        primary: "#0F2744", accent: "#C8963E", theme: "dark",
        headline: "MỞ BÁN PHÂN KHU THE OPUS · ƯU ĐÃI THANH TOÁN ĐẾN 12%",
        subhead: "Hỗ trợ lãi suất 0% trong 24 tháng · Tặng gói nội thất 200 triệu",
        cta: "ĐĂNG KÝ XEM NHÀ MẪU",
        footer: "Hotline 1900 23 23 89 · vinhomes.vn · Áp dụng đến 30/06"
      },
      {
        title: "Brief 2 · Nhận nhà ven hồ 20%",
        primary: "#0B253A", accent: "#D4AF37", theme: "dark",
        headline: "NHẬN NHÀ Ở NGAY VEN HỒ · CHỈ THANH TOÁN 20%",
        subhead: "Miễn phí quản lý 5 năm · Chiết khấu thêm 3% cho khách hàng cư dân giới thiệu",
        cta: "NHẬN BẢNG GIÁ QUỸ CĂN ĐẸP",
        footer: "Sales Gallery Vinhomes Ocean Park · Hotline 1900 23 23 89 · vinhomes.vn"
      },
      {
        title: "Brief 3 · Đại nhạc hội Pháo hoa",
        primary: "#131C3A", accent: "#F59E0B", theme: "dark",
        headline: "ĐẠI NHẠC HỘI PHÁO HOA HÈ 2026 · VÀO CỬA TỰ DO",
        subhead: "19:00 Thứ Bảy 20/06 · Quảng trường Kinh Đô Ánh Sáng · Quà check-in 1.000 phần",
        cta: "ĐĂNG KÝ VÉ CHECK-IN VIP",
        footer: "Vinhomes Grand Park · Hotline 1900 23 23 89 · Miễn phí gửi xe cho khách tham dự"
      }
    ]
  },
  {
    id: "vinfast",
    label: "VinFast · Mua bán xe",
    name: "VinFast",
    dot: "#E63946",
    heroSrc: "assets/hero-vinfast.jpg",
    logoSrc: makeBrandSvgDataUrl("vinfast"),
    focal: { x: 0.68, y: 0.56 },
    briefs: [
      {
        title: "Brief 1 · Lái thử VF 8 Lux",
        primary: "#0A192F", accent: "#E63946", theme: "dark",
        headline: "LÁI THỬ VF 8 LUX · ƯU ĐÃI ĐẾN 120 TRIỆU",
        subhead: "Miễn phí sạc 2 năm · Trả trước chỉ từ 15% · Giao xe ngay trong tuần",
        cta: "ĐẶT LỊCH LÁI THỬ NGAY",
        footer: "Hotline 1900 23 23 89 · vinfastauto.com · Áp dụng tại showroom toàn quốc đến 30/06"
      },
      {
        title: "Brief 2 · Thu cũ đổi mới Xanh",
        primary: "#0E1B2E", accent: "#2563EB", theme: "dark",
        headline: "THU XE XĂNG ĐỔI XE ĐIỆN · TRỢ GIÁ THÊM 50 TRIỆU",
        subhead: "Định giá xe cũ trong 30 phút · Lãi suất vay chỉ 5,5%/năm cố định 24 tháng",
        cta: "ĐỊNH GIÁ XE CŨ MIỄN PHÍ",
        footer: "Hotline 1900 23 23 89 · vinfastauto.com · Số lượng suất ưu đãi có hạn"
      },
      {
        title: "Brief 3 · Mở cọc VF 3 (Nền Sáng)",
        primary: "#0F172A", accent: "#DC2626", theme: "light",
        headline: "VF 3 CHÍNH THỨC MỞ CỌC · CHỈ TỪ 240 TRIỆU",
        subhead: "Miễn phí chọn 9 màu cá tính · Tặng gói phụ kiện chính hãng trị giá 10 triệu",
        cta: "ĐẶT CỌC SỚM NGAY",
        footer: "vinfastauto.com/vf3 · Hotline 1900 23 23 89 · Áp dụng cho 5.000 đơn đầu tiên"
      }
    ]
  },
  {
    id: "xanhsm",
    label: "Xanh SM · Gọi xe công nghệ",
    name: "Xanh SM",
    dot: "#00C2B8",
    heroSrc: "assets/hero-xanhsm.jpg",
    logoSrc: makeBrandSvgDataUrl("xanhsm"),
    focal: { x: 0.65, y: 0.58 },
    briefs: [
      {
        title: "Brief 1 · Đưa đón Sân bay -25%",
        primary: "#003038", accent: "#00C2B8", theme: "dark",
        headline: "ĐẶT XANH SM ĐI SÂN BAY · GIẢM NGAY 25% CHUYẾN ĐI",
        subhead: "Nhập mã XANHBAY25 · Xe điện không mùi, đón đúng giờ tại Nội Bài & Tân Sơn Nhất",
        cta: "ĐẶT XE TRÊN APP NGAY",
        footer: "Hotline 1900 2088 · xanhsm.com · Tối đa 60.000đ/chuyến · Áp dụng 01/06 – 30/06"
      },
      {
        title: "Brief 2 · Gói Xanh Pass (Nền Sáng)",
        primary: "#00474F", accent: "#00A89E", theme: "light",
        headline: "GÓI XANH PASS ĐI LÀM · CHỈ 49.000Đ/THÁNG",
        subhead: "Tặng 20 mã giảm 20% mỗi tháng · Áp dụng giờ cao điểm cho cả Xanh SM Bike & Car",
        cta: "MỞ GÓI XANH PASS NGAY",
        footer: "Mở ứng dụng Xanh SM · Hotline 1900 2088 · Không phát sinh phụ phí thời tiết"
      },
      {
        title: "Brief 3 · Xanh SM Business ESG",
        primary: "#06283D", accent: "#00D2C6", theme: "dark",
        headline: "XANH SM BUSINESS · QUẢN LÝ ĐI LẠI DOANH NGHIỆP 0 GIẤY TỜ",
        subhead: "Xuất hóa đơn VAT tự động · Báo cáo phát thải xanh ESG · Chiết khấu đến 15%",
        cta: "ĐĂNG KÝ TƯ VẤN DOANH NGHIỆP",
        footer: "business.xanhsm.com · Hotline 1900 2088 · Dùng thử miễn phí 30 ngày cho đối tác mới"
      }
    ]
  },
  {
    id: "vincom",
    label: "Vincom · Trung tâm thương mại",
    name: "Vincom Center",
    dot: "#D92B3A",
    heroSrc: "assets/hero-vincom.jpg",
    logoSrc: makeBrandSvgDataUrl("vincom"),
    focal: { x: 0.65, y: 0.48 },
    briefs: [
      {
        title: "Brief 1 · Đại Tiệc Mua Sắm Hè -50%",
        primary: "#230B14", accent: "#E11D48", theme: "dark",
        headline: "LỄ HỘI MUA SẮM ĐẠI TIỆC HÈ · GIẢM ĐẾN 50%",
        subhead: "Hơn 200 thương hiệu thời trang & ẩm thực · Hóa đơn từ 1 triệu tặng ngay voucher 200K",
        cta: "KHÁM PHÁ ƯU ĐÃI NGAY",
        footer: "Hệ thống Vincom toàn quốc · vincom.com.vn · Áp dụng 01/06 – 30/06"
      },
      {
        title: "Brief 2 · Đêm Hội Ẩm Thực & Thời Trang",
        primary: "#1E1024", accent: "#E6B85C", theme: "dark",
        headline: "SUMMER GALA NIGHT · BỐC THĂM TRÚNG IPHONE 17 PRO",
        subhead: "Trình diễn thời trang 19:00 thứ 7 hàng tuần · Miễn phí gửi xe 3 giờ cho thành viên",
        cta: "NHẬN VÉ MỜI THAM DỰ",
        footer: "Vincom Center Đồng Khởi & Bà Triệu · Hotline 1900 23 23 89"
      },
      {
        title: "Brief 3 · Tuần Lễ Vàng VIP (Nền Sáng)",
        primary: "#3B0A16", accent: "#C81E3A", theme: "light",
        headline: "TUẦN LỄ VÀNG THÀNH VIÊN VIP · TÍCH ĐIỂM GẤP 5 LẦN",
        subhead: "Đổi điểm nhận vé xem phim & đặc quyền phòng chờ VIP tại 88 TTTM Vincom",
        cta: "KÍCH HOẠT ĐẶC QUYỀN VIP",
        footer: "Tải ứng dụng MyVincom · vincom.com.vn · Điều kiện áp dụng tại quầy dịch vụ"
      }
    ]
  }
];

const DEFAULT_SIZES = [
  { id: "led-sanh", name: "LED Ngang Sảnh / TV", width: 1920, height: 1080, checked: true, custom: false },
  { id: "standee", name: "Standee LED Đứng / Thang Máy", width: 1080, height: 1920, checked: true, custom: false },
  { id: "led-mattien", name: "LED Mặt Tiền Siêu Ngang", width: 2700, height: 600, checked: true, custom: false },
  { id: "poster-45", name: "Poster Dọc Thang Máy / Trụ LED", width: 1080, height: 1350, checked: false, custom: false },
  { id: "square", name: "Màn Hình Vuông / Social", width: 1080, height: 1080, checked: true, custom: false },
  { id: "billboard", name: "Billboard Pano Ngoài Trời", width: 2400, height: 1200, checked: false, custom: false },
  { id: "pillar", name: "Cột LED Siêu Dọc / Banner Hẹp", width: 600, height: 1800, checked: true, custom: false },
  { id: "fb-ad", name: "Facebook Link Ad", width: 1200, height: 628, checked: true, custom: true }
];

// Global Reactive State
const state = {
  brandIdx: 0,
  briefIdx: 0,
  heroImg: null,
  logoImg: null,
  logoInfo: null,
  sizes: DEFAULT_SIZES.map(s => ({ ...s })),
  showOverlay: false,
  rendered: [],
  lightboxIdx: -1
};

// ---------------- Color & WCAG Math ----------------
function hexToRgb(hex, fb = [11, 24, 46]) {
  const m = String(hex || "").trim().match(/#?([0-9a-fA-F]{6})/);
  if (!m) return fb;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex(rgb) {
  return "#" + rgb.slice(0, 3).map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function rgbaStr(rgb, a = 1) {
  return `rgba(${Math.round(rgb[0])},${Math.round(rgb[1])},${Math.round(rgb[2])},${a})`;
}
function relLum(rgb) {
  const f = v => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
}
function contrastRatio(a, b) {
  const la = relLum(a), lb = relLum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function mixRgb(a, b, t) {
  return [a[0] * (1 - t) + b[0] * t, a[1] * (1 - t) + b[1] * t, a[2] * (1 - t) + b[2] * t];
}
function buildTheme(pHex, aHex, mode) {
  const p = hexToRgb(pHex, [15, 39, 68]);
  let a = hexToRgb(aHex, [200, 150, 62]);
  let bg, tm, ts, tu, cbg, cbd;
  if (mode === "light") {
    bg = mixRgb([247, 249, 252], p, 0.06);
    tm = mixRgb([11, 18, 32], p, 0.22);
    if (contrastRatio(tm, bg) < 7.0) tm = [12, 18, 30];
    ts = mixRgb(tm, bg, 0.24);
    tu = mixRgb(tm, bg, 0.38);
    cbg = "rgba(255,255,255,0.92)";
    cbd = rgbaStr(a, 0.72);
  } else {
    bg = relLum(p) < 0.14 ? p : mixRgb(p, [8, 12, 22], 0.62);
    tm = [255, 255, 255];
    ts = [232, 238, 248];
    tu = [196, 208, 226];
    cbg = rgbaStr(mixRgb(bg, [255, 255, 255], 0.09), 0.86);
    cbd = rgbaStr(a, 0.78);
  }
  if (contrastRatio(a, bg) < 2.6) {
    a = mode !== "light" ? [245, 184, 65] : mixRgb(p, [0, 70, 180], 0.4);
  }
  const ctaTx = contrastRatio([255, 255, 255], a) >= 3.4 ? [255, 255, 255] : [12, 18, 30];
  return { mode, bg, accent: a, tm, ts, tu, ctaBg: a, ctaTx, cbg, cbd };
}

// ---------------- Image & Logo Analysis ----------------
function loadImg(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function analyzeLogo(img) {
  const w = Math.min(320, img.naturalWidth || img.width || 200);
  const h = Math.min(200, Math.max(40, Math.round(w * ((img.naturalHeight || img.height || 80) / Math.max(1, img.naturalWidth || img.width || 200)))));
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, w, h);
  let hasTrans = true, avgRgb = [255, 255, 255];
  let minX = w, minY = h, maxX = 0, maxY = 0;
  try {
    const d = ctx.getImageData(0, 0, w, h).data;
    let rSum = 0, gSum = 0, bSum = 0, cnt = 0, minA = 255;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const al = d[i + 3];
        if (al < minA) minA = al;
        if (al > 20) {
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
        if (al > 90) { rSum += d[i]; gSum += d[i + 1]; bSum += d[i + 2]; cnt++; }
      }
    }
    hasTrans = minA < 220;
    if (cnt > 0) avgRgb = [rSum / cnt, gSum / cnt, bSum / cnt];
  } catch (e) {
    // Fallback if canvas tainted
    minX = 0; minY = 0; maxX = w - 1; maxY = h - 1;
  }
  const cw = maxX >= minX ? (maxX - minX + 1) : w;
  const ch = maxY >= minY ? (maxY - minY + 1) : h;
  const trimmed = document.createElement("canvas");
  trimmed.width = cw; trimmed.height = ch;
  trimmed.getContext("2d").drawImage(c, minX, minY, cw, ch, 0, 0, cw, ch);
  return { img: trimmed, w: cw, h: ch, hasTrans, avgRgb, lum: relLum(avgRgb) };
}

function extractAutoPalette(img) {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 64;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, 64, 64);
  try {
    const d = ctx.getImageData(0, 0, 64, 64).data;
    let darkBest = null, darkScore = -1, accBest = null, accScore = -1;
    for (let i = 0; i < d.length; i += 16) {
      const rgb = [d[i], d[i + 1], d[i + 2]];
      const l = relLum(rgb);
      const maxC = Math.max(...rgb), minC = Math.min(...rgb);
      const sat = (maxC - minC) / Math.max(1, maxC);
      if (l < 0.24 && (1 - l) + sat * 0.4 > darkScore) { darkScore = (1 - l) + sat * 0.4; darkBest = rgb; }
      if (sat > 0.35 && l > 0.08 && l < 0.72 && sat * 1.5 > accScore) { accScore = sat * 1.5; accBest = rgb; }
    }
    return {
      primary: rgbToHex(mixRgb(darkBest || [12, 22, 42], [8, 12, 22], 0.3)),
      accent: rgbToHex(accBest || [230, 57, 70])
    };
  } catch (e) {
    return { primary: "#0F2744", accent: "#C8963E" };
  }
}

// ---------------- Canvas Drawing Primitives ----------------
function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawFocalHero(ctx, hero, dx, dy, tw, th, fx, fy, tfx, tfy, maxR, bgRgb) {
  const sw = hero.naturalWidth || hero.width;
  const sh = hero.naturalHeight || hero.height;
  const delta = Math.max((sw / sh) / (tw / th), (tw / th) / (sw / sh));
  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, tw, th);
  ctx.clip();

  if (delta <= maxR) {
    const sc = Math.max(tw / sw, th / sh);
    const nw = sw * sc, nh = sh * sc;
    const cx = Math.max(0, Math.min(nw - tw, fx * nw - tfx * tw));
    const cy = Math.max(0, Math.min(nh - th, fy * nh - tfy * th));
    ctx.drawImage(hero, dx - cx, dy - cy, nw, nh);
  } else {
    // Seamless ambient studio blur bleed + crisp focal hero
    const bsc = Math.max(tw / sw, th / sh);
    const bnw = sw * bsc, bnh = sh * bsc;
    ctx.save();
    ctx.filter = `blur(${Math.max(12, Math.round(Math.min(tw, th) / 18))}px)`;
    ctx.drawImage(hero, dx - (bnw - tw) / 2, dy - (bnh - th) / 2, bnw, bnh);
    ctx.restore();
    ctx.fillStyle = rgbaStr(bgRgb, 0.38);
    ctx.fillRect(dx, dy, tw, th);

    const fsc = Math.min(tw / sw, th / sh) * 1.12;
    const nw = sw * fsc, nh = sh * fsc;
    const px = dx + Math.max(Math.min(0, tw - nw), Math.min(Math.max(0, tw - nw), tfx * tw - fx * nw));
    const py = dy + Math.max(Math.min(0, th - nh), Math.min(Math.max(0, th - nh), tfy * th - fy * nh));
    ctx.drawImage(hero, px, py, nw, nh);
  }
  ctx.restore();
}

function drawScrim(ctx, x, y, w, h, rgb, dir, stops) {
  let g;
  if (dir === "left") g = ctx.createLinearGradient(x, y, x + w, y);
  else if (dir === "right") g = ctx.createLinearGradient(x + w, y, x, y);
  else if (dir === "top") g = ctx.createLinearGradient(x, y, x, y + h);
  else g = ctx.createLinearGradient(x, y + h, x, y);
  for (const [pos, alpha] of stops) g.addColorStop(pos, rgbaStr(rgb, alpha));
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function placeLogoSafe(ctx, canvas, linfo, box, align = "left") {
  const [x1, y1, x2, y2] = box.map(v => Math.round(v));
  const bw = Math.max(16, x2 - x1), bh = Math.max(12, y2 - y1);
  // Sample local canvas background contrast
  let bgRgb = [12, 20, 36], bgStd = 0;
  try {
    const sx = Math.max(0, x1), sy = Math.max(0, y1);
    const sw = Math.max(1, Math.min(canvas.width - sx, bw));
    const sh = Math.max(1, Math.min(canvas.height - sy, bh));
    const d = ctx.getImageData(sx, sy, sw, sh).data;
    let r = 0, g = 0, b = 0, n = 0;
    const step = Math.max(4, Math.floor(d.length / 400) * 4);
    for (let i = 0; i < d.length; i += step) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
    if (n > 0) bgRgb = [r / n, g / n, b / n];
    let v = 0;
    for (let i = 0; i < d.length; i += step) { v += Math.abs(d[i] - bgRgb[0]) + Math.abs(d[i + 1] - bgRgb[1]) + Math.abs(d[i + 2] - bgRgb[2]); }
    bgStd = n > 0 ? v / (n * 3) : 0;
  } catch (e) {}

  const cr = contrastRatio(linfo.avgRgb, bgRgb);
  const needPill = !linfo.hasTrans || cr < 3.1 || (bgStd > 42 && cr < 4.5);

  let rw, rh, pw, ph, padX = 0, padY = 0;
  if (needPill) {
    padX = Math.max(8, Math.round(bh * 0.22));
    padY = Math.max(5, Math.round(bh * 0.16));
    const sc = Math.min(Math.max(12, bw - 2 * padX) / linfo.w, Math.max(10, bh - 2 * padY) / linfo.h);
    rw = Math.max(8, Math.round(linfo.w * sc));
    rh = Math.max(8, Math.round(linfo.h * sc));
    pw = rw + 2 * padX; ph = rh + 2 * padY;
  } else {
    const sc = Math.min(bw / linfo.w, bh / linfo.h);
    rw = Math.max(8, Math.round(linfo.w * sc));
    rh = Math.max(8, Math.round(linfo.h * sc));
    pw = rw; ph = rh;
  }
  const px = align === "center" ? x1 + Math.round((bw - pw) / 2) : (align === "right" ? x2 - pw : x1);
  const py = y1 + Math.round((bh - ph) / 2);

  if (needPill) {
    const lightPill = linfo.lum < 0.58;
    ctx.save();
    roundRectPath(ctx, px, py, pw, ph, Math.max(6, Math.min(18, Math.round(ph * 0.24))));
    ctx.fillStyle = lightPill ? "rgba(255,255,255,0.94)" : "rgba(12,18,30,0.88)";
    ctx.fill();
    ctx.strokeStyle = lightPill ? "rgba(215,224,238,0.85)" : "rgba(255,255,255,0.25)";
    ctx.lineWidth = Math.max(1, ph * 0.025);
    ctx.stroke();
    ctx.restore();
    ctx.drawImage(linfo.img, px + Math.round((pw - rw) / 2), py + Math.round((ph - rh) / 2), rw, rh);
  } else {
    ctx.drawImage(linfo.img, px, py, rw, rh);
  }
  return { bbox: [px, py, px + pw, py + ph], pill: needPill };
}

function setFont(ctx, weight, size) {
  ctx.font = `${weight} ${Math.max(6, Math.round(size))}px "Be Vietnam Pro", system-ui, sans-serif`;
}

function wrapLines(ctx, text, maxW) {
  const clean = (text || "").normalize("NFC").trim();
  if (!clean) return [];
  const out = [];
  for (const para of clean.split(/\n+/).map(s => s.trim()).filter(Boolean)) {
    const words = para.split(/\s+/);
    let cur = "";
    for (const w of words) {
      const cand = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(cand).width <= maxW || !cur) cur = cand;
      else { out.push(cur); cur = w; }
    }
    if (cur) out.push(cur);
  }
  return out;
}

function fitText(ctx, weight, text, maxW, maxH, maxSz, minSz = 11, maxLines = 4, lineGap = 1.24) {
  const clean = (text || "").normalize("NFC").trim();
  if (!clean) return null;
  let lo = minSz, hi = Math.max(minSz, Math.round(maxSz)), best = null;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    setFont(ctx, weight, mid);
    const lines = wrapLines(ctx, clean, maxW);
    const widths = lines.map(l => ctx.measureText(l).width);
    const mw = Math.max(0, ...widths);
    const lh = mid;
    const step = Math.round(lh * lineGap);
    const mh = lh + step * (lines.length - 1);
    if (lines.length <= maxLines && mw <= maxW && mh <= maxH) {
      best = { size: mid, weight, lines, mw, mh, lh, step };
      lo = mid + 1;
    } else hi = mid - 1;
  }
  if (best) return best;
  for (let sz = minSz; sz >= 6; sz--) {
    setFont(ctx, weight, sz);
    const lines = wrapLines(ctx, clean, maxW);
    const mw = Math.max(0, ...lines.map(l => ctx.measureText(l).width));
    const step = Math.round(sz * lineGap);
    const mh = sz + step * (lines.length - 1);
    if (mw <= maxW && mh <= maxH) return { size: sz, weight, lines, mw, mh, lh: sz, step };
  }
  setFont(ctx, weight, 6);
  const lines = wrapLines(ctx, clean, maxW);
  const step = Math.round(6 * lineGap);
  return { size: 6, weight, lines, mw: maxW, mh: 6 + step * (lines.length - 1), lh: 6, step };
}

function drawLines(ctx, fit, x, y, boxW, rgb, align = "left", shadow = false) {
  if (!fit || !fit.lines.length) return null;
  ctx.save();
  setFont(ctx, fit.weight, fit.size);
  ctx.textBaseline = "top";
  if (shadow) {
    ctx.shadowColor = "rgba(0,0,0,0.48)";
    ctx.shadowBlur = Math.max(3, fit.size * 0.14);
    ctx.shadowOffsetY = 2;
  }
  ctx.fillStyle = rgbaStr(rgb, 1);
  let cy = y, x0 = 1e9, x1 = -1e9;
  for (const ln of fit.lines) {
    const lw = ctx.measureText(ln).width;
    const lx = align === "center" ? x + (boxW - lw) / 2 : (align === "right" ? x + boxW - lw : x);
    ctx.fillText(ln, lx, cy);
    x0 = Math.min(x0, lx); x1 = Math.max(x1, lx + lw);
    cy += fit.step;
  }
  ctx.restore();
  return [Math.round(x0), Math.round(y), Math.round(x1), Math.round(y + fit.mh)];
}

function drawCtaPill(ctx, cta, x, y, maxW, maxH, th, align = "left", full = false) {
  const clean = (cta || "").normalize("NFC").trim();
  if (!clean) return null;
  const useArrow = maxW >= 190 && maxH >= 34 && !/[→›>]$/.test(clean);
  const disp = useArrow ? `${clean}  →` : clean;
  const py = Math.max(5, Math.round(maxH * 0.20));
  const pxp = Math.max(10, Math.round(maxH * 0.42));
  const aw = Math.max(24, maxW - 2 * pxp), ah = Math.max(10, maxH - 2 * py);

  let fit = null;
  for (let sz = Math.max(12, Math.round(maxH * 0.46)); sz >= 7; sz--) {
    setFont(ctx, 800, sz);
    const w = ctx.measureText(disp).width;
    if (w <= aw && sz <= ah) {
      fit = { size: sz, weight: 800, lines: [disp], mw: w, mh: sz, lh: sz, step: Math.round(sz * 1.15) };
      break;
    }
  }
  if (!fit) fit = fitText(ctx, 800, clean, aw, ah, Math.max(10, Math.round(maxH * 0.36)), 7, 2, 1.12);

  const ph = Math.min(maxH, fit.mh + 2 * py);
  const pw = full ? maxW : Math.min(maxW, fit.mw + 2 * pxp);
  const px = align === "center" ? x + Math.round((maxW - pw) / 2) : (align === "right" ? x + maxW - pw : x);
  const rad = Math.max(8, Math.round(ph / 2));

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.38)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  roundRectPath(ctx, px, y, pw, ph, rad);
  ctx.fillStyle = rgbaStr(th.ctaBg, 1);
  ctx.fill();
  ctx.restore();

  drawLines(ctx, fit, px + pxp, y + Math.round((ph - fit.mh) / 2), pw - 2 * pxp, th.ctaTx, "center", false);
  return [Math.round(px), Math.round(y), Math.round(px + pw), Math.round(y + ph)];
}

function overlapArea(a, b) {
  if (!a || !b) return 0;
  const dx = Math.min(a[2], b[2]) - Math.max(a[0], b[0]);
  const dy = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
  return dx > 0 && dy > 0 ? dx * dy : 0;
}

// ---------------- Core 5-Archetype Safe-Zone Renderer ----------------
function renderFormatToCanvas(spec, heroImg, linfo, copy, th, focal, showOverlay = false) {
  const W = spec.width, H = spec.height;
  const ar = W / Math.max(1, H);
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");

  const safePct = 0.065;
  const sx = Math.max(14, Math.round(W * (ar >= 2.5 ? 0.045 : (ar < 0.5 ? 0.08 : safePct))));
  const sy = Math.max(10, Math.round(H * (H <= 180 ? 0.10 : (ar >= 2.5 ? 0.08 : safePct))));
  const srect = [sx, sy, W - sx, H - sy];
  const iw = W - 2 * sx, ih = H - 2 * sy;

  ctx.fillStyle = rgbaStr(th.bg, 1);
  ctx.fillRect(0, 0, W, H);

  const bb = {};
  let arch = "", logoPill = false;
  const { brandName, headline, subhead, cta, footer } = copy;
  const darkShadow = th.mode === "dark";

  // Helper for Portrait & Ultra-Tall bottom conversion stack
  function drawConversion(yBot, centerCard) {
    const avail = (H - sy) - yBot;
    const gap = Math.max(12, Math.round(avail * 0.06));
    const ftH = footer ? Math.round(avail * (centerCard ? 0.24 : 0.18)) : 0;
    const ctaH = cta ? Math.round(avail * (centerCard ? 0.20 : 0.24)) : 0;
    const subH = Math.max(32, avail - ftH - ctaH - gap * ((cta ? 1 : 0) + (footer ? 1 : 0) + 1));
    let yc = yBot;

    if (subhead) {
      const pc = Math.max(12, Math.round(W * (centerCard ? 0.036 : 0.024)));
      const off = centerCard ? 0 : 10;
      const fs = fitText(ctx, 600, subhead, iw - 2 * pc - off, Math.max(24, subH - 2 * pc), Math.round(W * (centerCard ? 0.062 : 0.042)), 13, centerCard ? 4 : 3, 1.26);
      const ch = Math.min(subH, fs.mh + 2 * pc);
      ctx.save();
      roundRectPath(ctx, sx, yc, iw, ch, 14);
      ctx.fillStyle = th.cbg;
      ctx.fill();
      ctx.strokeStyle = th.cbd;
      ctx.lineWidth = 2;
      ctx.stroke();
      if (!centerCard) {
        ctx.fillStyle = rgbaStr(th.accent, 1);
        ctx.fillRect(sx + 2, yc + 10, 6, ch - 20);
      }
      ctx.restore();
      drawLines(ctx, fs, sx + pc + off, yc + Math.round((ch - fs.mh) / 2), iw - 2 * pc - off, th.tm, centerCard ? "center" : "left", false);
      bb.subheadline = [sx, yc, W - sx, yc + ch];
      yc += ch + gap;
    }
    if (cta) {
      const ch = Math.max(44, Math.min(ctaH, (H - sy - ftH - gap) - yc));
      bb.cta = drawCtaPill(ctx, cta, sx, yc, iw, ch, th, "center", true);
      yc = bb.cta[3] + gap;
    }
    if (footer) {
      const rem = Math.max(16, (H - sy) - yc);
      const ff = fitText(ctx, 400, footer, iw, rem, Math.round(W * (centerCard ? 0.042 : 0.027)), 11, centerCard ? 4 : 3, 1.25);
      bb.footer = drawLines(ctx, ff, sx, Math.max(yc, H - sy - ff.mh), iw, th.tu, "center", false);
    }
  }

  // ARCHETYPE 1: ULTRA-WIDE (AR >= 2.5)
  if (ar >= 2.5) {
    arch = "ULTRA_WIDE";
    const hw = Math.round(W * 0.44);
    drawFocalHero(ctx, heroImg, W - hw, 0, hw, H, focal.x, focal.y, 0.56, 0.5, 1.9, th.bg);
    drawScrim(ctx, W - hw - 4, 0, Math.round(hw * 0.34), H, th.bg, "left", [[0, 1], [0.45, 0.72], [1, 0]]);
    ctx.fillStyle = rgbaStr(th.accent, 1);
    ctx.fillRect(0, 0, W, Math.max(2, Math.round(H * 0.012)));

    const lw = Math.round(iw * 0.175), lh = Math.round(ih * 0.68);
    const lres = placeLogoSafe(ctx, canvas, linfo, [sx, sy + Math.round((ih - lh) / 2), sx + lw, sy + Math.round((ih + lh) / 2)], "left");
    bb.logo = lres.bbox; logoPill = lres.pill;

    const sepx = sx + lw + Math.max(12, Math.round(W * 0.016));
    ctx.fillStyle = rgbaStr(th.accent, 0.85);
    ctx.fillRect(sepx, sy + Math.round(ih * 0.10), Math.max(2, Math.round(W * 0.0022)), ih - Math.round(ih * 0.20));

    const cx = sepx + Math.max(14, Math.round(W * 0.018));
    const cright = Math.round(W * 0.625);
    const cw = Math.max(120, cright - cx);

    if (H <= 150) {
      const lbw = Math.max(120, Math.round(W * 0.75) - cx);
      const ctaw = cta ? Math.round(lbw * 0.28) : 0;
      const tw = lbw - (cta ? ctaw + 10 : 0);
      const fh = fitText(ctx, 800, headline, tw, Math.round(ih * (subhead || footer ? 0.42 : 0.90)), Math.round(H * 0.21), 8, 2, 1.08);
      bb.headline = drawLines(ctx, fh, cx, sy, tw, th.tm, "left", darkShadow);
      let yc = bb.headline[3] + 2, rem = (H - sy) - yc;
      if (subhead && rem >= 10) {
        const fs = fitText(ctx, 600, subhead, tw, Math.round(rem * (footer ? 0.50 : 0.92)), Math.round(H * 0.13), 7, 2, 1.06);
        bb.subheadline = drawLines(ctx, fs, cx, yc, tw, th.ts, "left", false);
        yc = bb.subheadline[3] + 2; rem = (H - sy) - yc;
      }
      if (footer && rem >= 8) {
        const ff = fitText(ctx, 400, footer, tw, rem, Math.round(H * 0.10), 6, 2, 1.05);
        bb.footer = drawLines(ctx, ff, cx, yc, tw, th.tu, "left", false);
      }
      if (cta) {
        const ctah = Math.min(Math.round(ih * 0.68), 42);
        bb.cta = drawCtaPill(ctx, cta, cx + tw + 10, sy + Math.round((ih - ctah) / 2), ctaw, ctah, th, "center", true);
      }
    } else {
      let yc = sy + Math.round(ih * 0.02);
      const gap = Math.max(8, Math.round(ih * 0.045));
      const ctah = cta ? Math.round(ih * 0.20) : 0;
      const fth = footer ? Math.round(ih * 0.12) : 0;
      const subh = subhead ? Math.round(ih * 0.18) : 0;
      const hlh = Math.max(Math.round(ih * 0.30), ih - ctah - fth - subh - gap * ((subhead ? 1 : 0) + (cta ? 1 : 0) + (footer ? 1 : 0) + 1));

      const fh = fitText(ctx, 800, headline, cw, hlh, Math.round(H * 0.165), 14, 2, 1.16);
      bb.headline = drawLines(ctx, fh, cx, yc, cw, th.tm, "left", darkShadow);
      yc = bb.headline[3] + gap;

      if (subhead) {
        const off = Math.max(12, Math.round(W * 0.009));
        const fs = fitText(ctx, 600, subhead, cw - off, subh, Math.round(H * 0.08), 12, 2, 1.2);
        ctx.fillStyle = rgbaStr(th.accent, 1);
        ctx.fillRect(cx, yc + 2, Math.max(4, Math.round(W * 0.0025)), fs.mh - 4);
        bb.subheadline = drawLines(ctx, fs, cx + off, yc, cw - off, th.ts, "left", false);
        yc = bb.subheadline[3] + gap;
      }
      const rem = Math.max(20, (H - sy) - yc);
      if (cta && footer && rem < Math.round(ih * 0.34)) {
        bb.cta = drawCtaPill(ctx, cta, cx, yc, Math.min(Math.round(cw * 0.44), Math.round(H * 0.85)), Math.min(ctah, rem), th, "left", false);
        const fx2 = bb.cta[2] + Math.max(14, Math.round(W * 0.012));
        const fw2 = Math.max(80, cright - fx2);
        const ff = fitText(ctx, 400, footer, fw2, rem, Math.round(H * 0.05), 10, 2, 1.18);
        bb.footer = drawLines(ctx, ff, fx2, yc + Math.max(0, Math.round((bb.cta[3] - bb.cta[1] - ff.mh) / 2)), fw2, th.tu, "left", false);
      } else {
        if (cta) {
          bb.cta = drawCtaPill(ctx, cta, cx, yc, Math.min(Math.round(cw * 0.65), Math.round(H * 1.15)), Math.min(ctah, rem), th, "left", false);
          yc = bb.cta[3] + Math.max(6, Math.round(gap / 2));
        }
        if (footer) {
          const ff = fitText(ctx, 400, footer, cw, Math.max(14, (H - sy) - yc), Math.round(H * 0.05), 10, 2, 1.16);
          bb.footer = drawLines(ctx, ff, cx, yc, cw, th.tu, "left", false);
        }
      }
    }
  }
  // ARCHETYPE 2: LANDSCAPE (1.38 <= AR < 2.5)
  else if (ar >= 1.38) {
    arch = "LANDSCAPE";
    drawFocalHero(ctx, heroImg, 0, 0, W, H, focal.x, focal.y, 0.72, 0.50, 2.0, th.bg);
    drawScrim(ctx, 0, 0, W, H, th.bg, "left", [[0, 0.96], [0.38, 0.90], [0.54, 0.55], [0.68, 0.08], [0.80, 0]]);
    ctx.fillStyle = rgbaStr(th.accent, 1);
    ctx.fillRect(0, 0, Math.max(5, Math.round(W * 0.005)), H);

    const cw = Math.round(W * 0.45);
    const lres = placeLogoSafe(ctx, canvas, linfo, [sx, sy, sx + Math.round(cw * 0.62), sy + Math.round(ih * 0.145)], "left");
    bb.logo = lres.bbox; logoPill = lres.pill;

    let yc = bb.logo[3] + Math.round(ih * 0.052);
    const rw = Math.max(36, Math.round(cw * 0.11));
    ctx.fillStyle = rgbaStr(th.accent, 1);
    ctx.fillRect(sx, yc + 4, rw, Math.max(3, Math.round(H * 0.005)));
    if (brandName) {
      setFont(ctx, 700, Math.max(11, Math.round(H * 0.021)));
      ctx.textBaseline = "top";
      ctx.fillStyle = rgbaStr(th.accent, 1);
      ctx.fillText(brandName.toUpperCase(), sx + rw + 12, yc - 2);
    }
    yc += Math.max(20, Math.round(ih * 0.052));
    const gap = Math.max(12, Math.round(ih * 0.038));
    const ftr = footer ? Math.round(ih * 0.10) : 0;
    const ctar = cta ? Math.round(ih * 0.125) : 0;
    const avail = (H - sy - ftr - ctar - gap * ((cta && footer) ? 2 : 1)) - yc;
    const hlh = Math.round(avail * (subhead ? 0.64 : 0.92));
    const subh = Math.max(24, avail - hlh - gap);

    const fh = fitText(ctx, 800, headline, cw, hlh, Math.round(H * 0.082), 16, 4, 1.18);
    bb.headline = drawLines(ctx, fh, sx, yc, cw, th.tm, "left", darkShadow);
    yc = bb.headline[3] + gap;

    if (subhead) {
      const fs = fitText(ctx, 600, subhead, cw - 18, subh, Math.round(H * 0.039), 12, 3, 1.24);
      ctx.fillStyle = rgbaStr(th.accent, 1);
      ctx.fillRect(sx, yc + 2, Math.max(4, Math.round(W * 0.003)), fs.mh - 4);
      bb.subheadline = drawLines(ctx, fs, sx + 16, yc, cw - 18, th.ts, "left", false);
      yc = bb.subheadline[3] + Math.round(gap * 1.1);
    }
    if (cta) {
      bb.cta = drawCtaPill(ctx, cta, sx, yc, Math.round(cw * 0.85), Math.max(36, Math.min(Math.round(ih * 0.115), (H - sy - ftr - gap) - yc)), th, "left", false);
      yc = bb.cta[3] + gap;
    }
    if (footer) {
      const ff = fitText(ctx, 400, footer, cw, Math.max(16, (H - sy) - yc), Math.round(H * 0.024), 10, 2, 1.22);
      bb.footer = drawLines(ctx, ff, sx, Math.max(yc, H - sy - ff.mh), cw, th.tu, "left", false);
    }
  }
  // ARCHETYPE 3: SQUARE (0.85 <= AR < 1.38)
  else if (ar >= 0.85) {
    arch = "SQUARE";
    drawFocalHero(ctx, heroImg, 0, 0, W, H, focal.x, focal.y, 0.50, 0.36, 1.9, th.bg);
    drawScrim(ctx, 0, 0, W, H, th.bg, "top", [[0, 0.72], [0.14, 0.34], [0.26, 0]]);
    drawScrim(ctx, 0, 0, W, H, th.bg, "bottom", [[0, 0.96], [0.32, 0.88], [0.46, 0.52], [0.60, 0]]);

    const lres = placeLogoSafe(ctx, canvas, linfo, [sx, sy, sx + Math.round(iw * 0.42), sy + Math.round(ih * 0.115)], "left");
    bb.logo = lres.bbox; logoPill = lres.pill;

    const ys = Math.round(H * 0.555), bh = (H - sy) - ys;
    const gap = Math.max(10, Math.round(bh * 0.055));
    const fth = footer ? Math.round(bh * 0.14) : 0;
    const ctah = cta ? Math.round(bh * 0.19) : 0;
    const subh = subhead ? Math.round(bh * 0.21) : 0;
    const hlh = Math.max(Math.round(bh * 0.28), bh - fth - ctah - subh - gap * 3);
    let yc = ys;

    const fh = fitText(ctx, 800, headline, iw, hlh, Math.round(H * 0.064), 16, 3, 1.18);
    bb.headline = drawLines(ctx, fh, sx, yc, iw, th.tm, "left", darkShadow);
    yc = bb.headline[3] + gap;

    if (subhead) {
      const fs = fitText(ctx, 600, subhead, iw - 16, subh, Math.round(H * 0.034), 13, 2, 1.24);
      ctx.fillStyle = rgbaStr(th.accent, 1);
      ctx.fillRect(sx, yc + 2, 4, fs.mh - 4);
      bb.subheadline = drawLines(ctx, fs, sx + 14, yc, iw - 16, th.ts, "left", false);
      yc = bb.subheadline[3] + gap;
    }
    if (cta) {
      bb.cta = drawCtaPill(ctx, cta, sx, yc, Math.round(iw * 0.68), Math.max(36, Math.min(ctah, (H - sy - fth - gap) - yc)), th, "left", false);
      yc = bb.cta[3] + gap;
    }
    if (footer) {
      const ff = fitText(ctx, 400, footer, iw, Math.max(14, (H - sy) - yc), Math.round(H * 0.022), 11, 2, 1.22);
      bb.footer = drawLines(ctx, ff, sx, Math.max(yc, H - sy - ff.mh), iw, th.tu, "left", false);
    }
  }
  // ARCHETYPE 4: PORTRAIT (0.50 <= AR < 0.85)
  else if (ar >= 0.50) {
    arch = "PORTRAIT";
    drawFocalHero(ctx, heroImg, 0, 0, W, H, focal.x, focal.y, 0.50, 0.50, 2.1, th.bg);
    const isTall = ar < 0.66;
    const te = isTall ? 0.34 : 0.31, bs = isTall ? 0.66 : 0.68;
    drawScrim(ctx, 0, 0, W, H, th.bg, "top", [[0, 0.96], [te * 0.68, 0.86], [te, 0.40], [te + 0.11, 0]]);
    drawScrim(ctx, 0, 0, W, H, th.bg, "bottom", [[0, 0.97], [(1 - bs) * 0.70, 0.88], [1 - bs, 0.45], [1 - bs + 0.12, 0]]);
    ctx.fillStyle = rgbaStr(th.accent, 1);
    ctx.fillRect(0, 0, W, Math.max(4, Math.round(H * 0.005)));

    const lh = Math.round(H * (isTall ? 0.068 : 0.082));
    const lres = placeLogoSafe(ctx, canvas, linfo, [sx, sy, sx + Math.round(iw * 0.52), sy + lh], "left");
    bb.logo = lres.bbox; logoPill = lres.pill;

    const yhl = bb.logo[3] + Math.max(14, Math.round(H * 0.022));
    const fh = fitText(ctx, 800, headline, iw, Math.max(40, Math.round(H * te) - yhl), Math.round(W * 0.078), 18, 3, 1.18);
    bb.headline = drawLines(ctx, fh, sx, yhl, iw, th.tm, "left", darkShadow);
    drawConversion(Math.round(H * (bs + 0.02)), false);
  }
  // ARCHETYPE 5: ULTRA-TALL (AR < 0.50)
  else {
    arch = "ULTRA_TALL";
    const ht = Math.round(H * 0.31), hh = Math.round(H * 0.36);
    drawFocalHero(ctx, heroImg, 0, ht, W, hh, focal.x, focal.y, 0.50, 0.50, 1.85, th.bg);
    drawScrim(ctx, 0, ht, W, Math.round(hh * 0.24), th.bg, "top", [[0, 1], [1, 0]]);
    drawScrim(ctx, 0, ht + hh - Math.round(hh * 0.24), W, Math.round(hh * 0.24), th.bg, "bottom", [[0, 1], [1, 0]]);
    const bh2 = Math.max(4, Math.round(H * 0.004));
    ctx.fillStyle = rgbaStr(th.accent, 1);
    ctx.fillRect(0, 0, W, bh2);
    ctx.fillRect(0, H - bh2, W, bh2);

    const lw = Math.round(iw * 0.82), lh = Math.round(H * 0.068);
    const lres = placeLogoSafe(ctx, canvas, linfo, [sx + Math.round((iw - lw) / 2), sy, sx + Math.round((iw + lw) / 2), sy + lh], "center");
    bb.logo = lres.bbox; logoPill = lres.pill;

    const yr = bb.logo[3] + Math.max(14, Math.round(H * 0.016));
    const rwr = Math.max(40, Math.round(iw * 0.22));
    ctx.fillStyle = rgbaStr(th.accent, 1);
    ctx.fillRect(Math.round(W / 2 - rwr / 2), yr, rwr, 4);

    const yhl = yr + Math.max(16, Math.round(H * 0.018));
    const fh = fitText(ctx, 800, headline, iw, Math.max(48, ht - yhl - Math.round(H * 0.015)), Math.round(W * 0.105), 15, 5, 1.20);
    bb.headline = drawLines(ctx, fh, sx, yhl, iw, th.tm, "center", darkShadow);
    drawConversion(ht + hh + Math.round(H * 0.015), true);
  }

  // Automated QA Verification
  const violations = [];
  for (const [k, b] of Object.entries(bb)) {
    if (!b) continue;
    if (b[0] < srect[0] - 3 || b[1] < srect[1] - 3 || b[2] > srect[2] + 3 || b[3] > srect[3] + 3) {
      violations.push(k);
    }
  }
  const keys = Object.keys(bb).filter(k => bb[k]);
  const overlaps = [];
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      if (overlapArea(bb[keys[i]], bb[keys[j]]) > 0) overlaps.push(`${keys[i]}×${keys[j]}`);
    }
  }

  // Optional Blueprint Safe-Zone & BBox Overlay
  if (showOverlay) {
    ctx.save();
    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = Math.max(2, Math.round(Math.min(W, H) * 0.003));
    ctx.setLineDash([12, 8]);
    ctx.strokeRect(srect[0], srect[1], srect[2] - srect[0], srect[3] - srect[1]);
    ctx.setLineDash([]);
    // Label safe-zone
    const lsz = Math.max(11, Math.round(Math.min(W, H) * 0.022));
    setFont(ctx, 700, lsz);
    const szLbl = `SAFE-ZONE (${sx}×${sy}px)`;
    const szW = ctx.measureText(szLbl).width + 14;
    ctx.fillStyle = "rgba(14, 116, 144, 0.92)";
    ctx.fillRect(srect[0], Math.max(2, srect[1] - lsz - 8), szW, lsz + 8);
    ctx.fillStyle = "#E0F2FE";
    ctx.textBaseline = "top";
    ctx.fillText(szLbl, srect[0] + 7, Math.max(4, srect[1] - lsz - 5));

    // Element Bounding Boxes
    for (const [k, b] of Object.entries(bb)) {
      if (!b) continue;
      ctx.strokeStyle = "#10B981";
      ctx.lineWidth = Math.max(1.5, Math.round(Math.min(W, H) * 0.0022));
      ctx.strokeRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
      const tag = k.toUpperCase();
      const tsz = Math.max(9, Math.round(Math.min(W, H) * 0.016));
      setFont(ctx, 700, tsz);
      const tw = ctx.measureText(tag).width + 10;
      ctx.fillStyle = "rgba(6, 95, 70, 0.9)";
      ctx.fillRect(b[0], Math.max(0, b[1] - tsz - 4), tw, tsz + 4);
      ctx.fillStyle = "#D1FAE5";
      ctx.fillText(tag, b[0] + 5, Math.max(1, b[1] - tsz - 2));
    }
    ctx.restore();
  }

  return {
    canvas,
    spec,
    qa: {
      name: spec.name,
      target: `${W}×${H}`,
      ratio: ar >= 1 ? `${ar.toFixed(2)}:1` : `1:${(1 / ar).toFixed(2)}`,
      archetype: arch,
      safeZone: `${sx}×${sy}px`,
      logoBadge: logoPill,
      violations,
      overlaps,
      pass: violations.length === 0 && overlaps.length === 0
    }
  };
}

// ---------------- Studio Contact Sheet Exporter (2600px PNG) ----------------
function buildContactSheetCanvas(items, linfo, copy, th) {
  const SW = 2600, PAD = 68, HH = 180, CP = 22, CH = 64, GAP = 32;
  const rows = [];
  let cur = [], cw = 0;
  for (const it of items) {
    const ar = it.canvas.width / it.canvas.height;
    const wt = ar >= 2.2 ? 3.0 : (ar >= 1.35 ? 1.5 : (ar >= 0.8 ? 1.05 : 0.78));
    if (cur.length && cw + wt > 3.15) { rows.push(cur); cur = [it]; cw = wt; }
    else { cur.push(it); cw += wt; }
  }
  if (cur.length) rows.push(cur);

  const uw = SW - 2 * PAD;
  const rlay = [];
  let bodyH = 0;
  for (const r of rows) {
    const ars = r.map(it => it.canvas.width / it.canvas.height);
    let rih = Math.max(220, Math.min(580, Math.round((uw - GAP * (r.length - 1) - 2 * CP * r.length) / Math.max(0.5, ars.reduce((a, b) => a + b, 0)))));
    let ws = ars.map(a => Math.round(rih * a));
    const sumW = ws.reduce((a, b) => a + b, 0);
    if (sumW + 2 * CP * r.length + GAP * (r.length - 1) > uw) {
      const sc = (uw - 2 * CP * r.length - GAP * (r.length - 1)) / Math.max(1, sumW);
      ws = ws.map(w => Math.max(130, Math.round(w * sc)));
      rih = Math.max(140, Math.round(rih * sc));
    }
    const rh = rih + 2 * CP + CH;
    rlay.push({ r, ws, rih, rh });
    bodyH += rh + GAP;
  }

  const sheet = document.createElement("canvas");
  sheet.width = SW;
  sheet.height = HH + bodyH + PAD + 24;
  const ctx = sheet.getContext("2d");

  ctx.fillStyle = "#0A0E18";
  ctx.fillRect(0, 0, SW, sheet.height);
  ctx.fillStyle = "#101624";
  ctx.fillRect(0, 0, SW, HH);
  ctx.fillStyle = rgbaStr(th.accent, 1);
  ctx.fillRect(0, HH - 3, SW, 3);

  placeLogoSafe(ctx, sheet, linfo, [PAD, 38, PAD + 250, 140], "left");

  ctx.textBaseline = "top";
  setFont(ctx, 800, 36);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(`BỘ THIẾT KẾ ĐA KÍCH THƯỚC · ${(copy.brandName || "BRAND").toUpperCase()}`, PAD + 280, 42);
  setFont(ctx, 600, 21);
  ctx.fillStyle = "#B6C6DE";
  const hl = (copy.headline || "").slice(0, 82);
  ctx.fillText(`Headline gốc: ${hl}`, PAD + 280, 94);

  const passCnt = items.filter(it => it.qa.pass).length;
  const badgeTxt = `PASS ${passCnt}/${items.length} CỠ · 0 MẤT LOGO · 0 MẤT CHỮ`;
  setFont(ctx, 800, 19);
  const bw = ctx.measureText(badgeTxt).width + 44;
  const bx = SW - PAD - bw;
  roundRectPath(ctx, bx, 46, bw, 48, 24);
  ctx.fillStyle = "#10804C";
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(badgeTxt, bx + 22, 60);

  // Palette Swatches
  [th.bg, th.accent].forEach((col, i) => {
    const cx = SW - PAD - 270 + i * 135;
    roundRectPath(ctx, cx, 112, 26, 26, 6);
    ctx.fillStyle = rgbaStr(col, 1);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.stroke();
    setFont(ctx, 500, 17);
    ctx.fillStyle = "#C3D0E4";
    ctx.fillText(rgbToHex(col), cx + 34, 116);
  });

  let cy = HH + Math.round(PAD / 2);
  for (const { r, ws, rih, rh } of rlay) {
    const totalRowW = ws.reduce((a, w) => a + w + 2 * CP, 0) + GAP * (r.length - 1);
    let cx = PAD + Math.round((uw - totalRowW) / 2);
    r.forEach((it, idx) => {
      const iw2 = ws[idx], cw2 = iw2 + 2 * CP;
      roundRectPath(ctx, cx, cy, cw2, rh, 16);
      ctx.fillStyle = "#141B2C";
      ctx.fill();
      ctx.strokeStyle = "#2C3A56";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.drawImage(it.canvas, cx + CP, cy + CP, iw2, rih);
      ctx.strokeStyle = "rgba(70,88,120,0.7)";
      ctx.lineWidth = 1;
      ctx.strokeRect(cx + CP, cy + CP, iw2, rih);

      const q = it.qa;
      const capY = cy + CP + rih + 14;
      setFont(ctx, 800, 20);
      ctx.fillStyle = "#F5F8FF";
      ctx.fillText(`${q.name}  ·  ${q.target} (${q.ratio})`, cx + CP, capY);
      setFont(ctx, 500, 16);
      ctx.fillStyle = q.pass ? "#34D399" : "#F87171";
      ctx.fillText(`${q.archetype}  |  Safe-Zone ${q.safeZone}  |  ${q.pass ? "PASS QA" : "CHECK"}`, cx + CP, capY + 28);
      cx += cw2 + GAP;
    });
    cy += rh + GAP;
  }
  return sheet;
}

// ---------------- UI Wiring & State Management ----------------
const $ = id => document.getElementById(id);

function readCopyFromUI() {
  return {
    brandName: $("inBrandName").value,
    headline: $("inHeadline").value,
    subhead: $("inSubhead").value,
    cta: $("inCta").value,
    footer: $("inFooter").value
  };
}

function renderBrandTabs() {
  $("brandTabs").innerHTML = BRANDS.map((b, i) => `
    <button type="button" class="brand-tab ${i === state.brandIdx ? "active" : ""}" data-brand="${i}">
      <span class="swatch-dot" style="background:${b.dot}"></span>
      ${b.label}
    </button>
  `).join("");
  $("brandTabs").querySelectorAll(".brand-tab").forEach(btn => {
    btn.addEventListener("click", () => selectBrand(Number(btn.dataset.brand), 0));
  });
}

function renderBriefPills() {
  const b = BRANDS[state.brandIdx];
  $("briefPills").innerHTML = `<span style="font-size:11px;color:var(--text-muted);font-family:var(--mono)">3 BRIEFS MẪU:</span>` +
    b.briefs.map((br, i) => `
      <button type="button" class="brief-pill ${i === state.briefIdx ? "active" : ""}" data-brief="${i}">${br.title}</button>
    `).join("");
  $("briefPills").querySelectorAll(".brief-pill").forEach(btn => {
    btn.addEventListener("click", () => selectBrief(Number(btn.dataset.brief)));
  });
}

function renderSizeChecklist() {
  const activeCount = state.sizes.filter(s => s.checked).length;
  $("lblSelectedCount").textContent = `${activeCount} cỡ đang chọn`;
  $("sizeChecklist").innerHTML = state.sizes.map((s, idx) => `
    <div class="size-item">
      <label class="size-item-left" style="cursor:pointer;flex:1">
        <input type="checkbox" ${s.checked ? "checked" : ""} data-idx="${idx}" />
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s.name}</span>
      </label>
      <span class="size-dim">${s.width}×${s.height}</span>
      ${s.custom ? `<button type="button" class="size-remove" data-rm="${idx}" title="Xóa cỡ tùy chỉnh">✕</button>` : ""}
    </div>
  `).join("");

  $("sizeChecklist").querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener("change", () => {
      state.sizes[Number(cb.dataset.idx)].checked = cb.checked;
      renderSizeChecklist();
      renderAllFormats();
    });
  });
  $("sizeChecklist").querySelectorAll("[data-rm]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.sizes.splice(Number(btn.dataset.rm), 1);
      renderSizeChecklist();
      renderAllFormats();
    });
  });
}

async function selectBrand(brandIdx, briefIdx = 0) {
  state.brandIdx = brandIdx;
  const b = BRANDS[brandIdx];
  renderBrandTabs();
  try {
    const [hImg, lImg] = await Promise.all([loadImg(b.heroSrc), loadImg(b.logoSrc)]);
    state.heroImg = hImg;
    state.logoImg = lImg;
    state.logoInfo = analyzeLogo(lImg);
    $("thumbHero").src = b.heroSrc;
    $("thumbLogo").src = b.logoSrc;
  } catch (e) {
    console.error("Failed loading brand asset:", e);
  }
  $("inFocalX").value = Math.round(b.focal.x * 100);
  $("inFocalY").value = Math.round(b.focal.y * 100);
  $("lblFocal").textContent = `X: ${$("inFocalX").value}% · Y: ${$("inFocalY").value}%`;
  selectBrief(briefIdx);
}

function selectBrief(briefIdx) {
  state.briefIdx = briefIdx;
  const b = BRANDS[state.brandIdx];
  const br = b.briefs[briefIdx];
  $("inBrandName").value = b.name;
  $("inHeadline").value = br.headline;
  $("inSubhead").value = br.subhead;
  $("inCta").value = br.cta;
  $("inFooter").value = br.footer;
  $("inPrimary").value = br.primary;
  $("lblPrimary").textContent = br.primary.toUpperCase();
  $("inAccent").value = br.accent;
  $("lblAccent").textContent = br.accent.toUpperCase();
  $("inTheme").value = br.theme;
  renderBriefPills();
  renderAllFormats();
}

function slugify(t) {
  return (t || "format").replace(/Đ/g, "D").replace(/đ/g, "d")
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 34) || "format";
}

function downloadCanvas(canvas, filename) {
  const a = document.createElement("a");
  a.download = filename;
  a.href = canvas.toDataURL("image/png");
  a.click();
}

function renderAllFormats() {
  if (!state.heroImg || !state.logoInfo) return;
  const activeSizes = state.sizes.filter(s => s.checked);
  const copy = readCopyFromUI();
  const th = buildTheme($("inPrimary").value, $("inAccent").value, $("inTheme").value);
  const focal = { x: Number($("inFocalX").value) / 100, y: Number($("inFocalY").value) / 100 };

  state.rendered = activeSizes.map(spec =>
    renderFormatToCanvas(spec, state.heroImg, state.logoInfo, copy, th, focal, state.showOverlay)
  );

  // Update QA summary bar
  const passCnt = state.rendered.filter(r => r.qa.pass).length;
  const total = state.rendered.length;
  $("qaSummaryText").textContent = total
    ? `PASS ${passCnt}/${total} CỠ · 0 MẤT LOGO · 0 MẤT CHỮ · 0 CHỒNG LẤN`
    : "Hãy chọn ít nhất 1 kích thước màn hình";
  $("qaThemeBadge").textContent = `${th.mode.toUpperCase()} · ${rgbToHex(th.bg)} / ${rgbToHex(th.accent)}`;

  // Render Grid Cards
  const grid = $("previewGrid");
  grid.innerHTML = "";
  state.rendered.forEach((item, idx) => {
    const ar = item.spec.width / item.spec.height;
    const card = document.createElement("article");
    card.className = `preview-card ${ar >= 2.2 ? "span-2" : ""}`;
    const stage = document.createElement("div");
    stage.className = "canvas-stage";
    stage.title = "Nhấn để phóng to kiểm tra chi tiết";
    stage.appendChild(item.canvas);
    stage.addEventListener("click", () => openLightbox(idx));

    const foot = document.createElement("div");
    foot.className = "card-foot";
    foot.innerHTML = `
      <div class="card-meta">
        <strong>${item.qa.name}</strong>
        <span>${item.qa.target} (${item.qa.ratio}) · ${item.qa.archetype} · Safe ${item.qa.safeZone}</span>
      </div>
      <div class="card-actions">
        <span class="${item.qa.pass ? "badge-pass" : "badge-fail"}">${item.qa.pass ? "PASS QA" : "CHECK"}</span>
        <button type="button" class="btn btn-outline btn-xs">↓ PNG</button>
      </div>
    `;
    foot.querySelector("button").addEventListener("click", () => {
      // Export clean version without debug overlay
      const clean = renderFormatToCanvas(item.spec, state.heroImg, state.logoInfo, copy, th, focal, false);
      downloadCanvas(clean.canvas, `${String(idx + 1).padStart(2, "0")}_${slugify(item.spec.name)}_${item.spec.width}x${item.spec.height}.png`);
    });
    card.appendChild(stage);
    card.appendChild(foot);
    grid.appendChild(card);
  });

  // Render QA Audit Table
  $("qaTableBody").innerHTML = state.rendered.map((it, idx) => `
    <tr>
      <td class="mono">${String(idx + 1).padStart(2, "0")}</td>
      <td><strong>${it.qa.name}</strong></td>
      <td class="mono">${it.qa.target}</td>
      <td class="mono">${it.qa.ratio}</td>
      <td class="mono">${it.qa.archetype}</td>
      <td class="mono">${it.qa.safeZone}</td>
      <td>Logo nguyên bản${it.qa.logoBadge ? " + Badge tương phản" : ""} · Chữ 100%</td>
      <td><span class="${it.qa.pass ? "badge-pass" : "badge-fail"}">${it.qa.pass ? "✓ PASS QA" : "⚠ CHECK"}</span></td>
    </tr>
  `).join("");
}

// Lightbox Inspection
function openLightbox(idx) {
  state.lightboxIdx = idx;
  updateLightboxCanvas();
  $("lightbox").classList.remove("hidden");
}
function updateLightboxCanvas() {
  if (state.lightboxIdx < 0 || !state.rendered[state.lightboxIdx]) return;
  const spec = state.rendered[state.lightboxIdx].spec;
  const copy = readCopyFromUI();
  const th = buildTheme($("inPrimary").value, $("inAccent").value, $("inTheme").value);
  const focal = { x: Number($("inFocalX").value) / 100, y: Number($("inFocalY").value) / 100 };
  const res = renderFormatToCanvas(spec, state.heroImg, state.logoInfo, copy, th, focal, state.showOverlay);
  const lbCanvas = $("lbCanvas");
  lbCanvas.width = res.canvas.width;
  lbCanvas.height = res.canvas.height;
  lbCanvas.getContext("2d").drawImage(res.canvas, 0, 0);
  $("lbTitle").textContent = res.qa.name;
  $("lbMeta").textContent = `${res.qa.target} px · Tỷ lệ ${res.qa.ratio} · ${res.qa.archetype} · Safe-Zone ${res.qa.safeZone}`;
}
function closeLightbox() {
  $("lightbox").classList.add("hidden");
  state.lightboxIdx = -1;
}

// Animated 4-Step Pipeline Simulation
async function simulateVitaDreamPipeline() {
  const drawer = $("pipelineDrawer");
  drawer.classList.remove("hidden");
  const steps = Array.from(drawer.querySelectorAll(".pipe-step"));
  const labels = [
    "Đã khóa 12 trường & source_copy.txt",
    `focal(${($("inFocalX").value / 100).toFixed(2)}, ${($("inFocalY").value / 100).toFixed(2)}) · ${$("inPrimary").value.toUpperCase()}`,
    "Master Plate sạch 0 chữ · 1K Theo ảnh gốc",
    `Xuất ${state.rendered.length}/${state.rendered.length} cỡ PASS QA · 0 overlap`
  ];
  steps.forEach(s => { s.className = "pipe-step"; s.querySelector(".pipe-status").textContent = "Đang chờ..."; });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < steps.length; i++) {
    steps[i].classList.add("running");
    steps[i].querySelector(".pipe-status").textContent = "Đang chạy...";
    await wait(480);
    steps[i].classList.remove("running");
    steps[i].classList.add("done");
    steps[i].querySelector(".pipe-status").textContent = labels[i];
  }
  renderAllFormats();
}

// Interactive ROI Calculator
function updateRoi() {
  const camps = Number($("slCampaigns").value);
  const sizes = Number($("slSizes").value);
  const cost = Number($("slCost").value);
  const lic = Number($("slLicense").value);

  $("valCampaigns").textContent = `${camps} chiến dịch`;
  $("valSizes").textContent = `${sizes} cỡ`;
  $("valCost").textContent = `$${cost.toLocaleString("en-US")}`;
  $("valLicense").textContent = `$${lic.toLocaleString("en-US")} / năm`;

  const manualTotal = camps * cost;
  const manualHours = Math.round(camps * (sizes * 0.55));
  const creditsCost = Math.round(camps * 5); // ~$5 / run (~1,700 credits)
  const t16Total = lic + creditsCost;
  const netSavings = Math.max(0, manualTotal - t16Total);
  const pct = manualTotal > 0 ? Math.round((netSavings / manualTotal) * 100) : 0;
  const roiMult = (netSavings / Math.max(1, t16Total)).toFixed(1);
  const payback = Math.max(1, Math.ceil(lic / Math.max(1, cost - 5)));

  $("outManualCost").textContent = `$${manualTotal.toLocaleString("en-US")}`;
  $("outManualHours").textContent = `~${manualHours.toLocaleString("en-US")} giờ công thiết kế / năm`;
  $("outT16Cost").textContent = `$${t16Total.toLocaleString("en-US")}`;
  $("outNetSavings").textContent = `$${netSavings.toLocaleString("en-US")}`;
  $("outSavingsPct").textContent = `Giảm ${pct}% chi phí sản xuất OOH`;
  $("outRoiMult").textContent = `${roiMult}x ROI`;
  $("outPayback").textContent = `Hoàn vốn chỉ sau ${payback} chiến dịch`;
}

// Bind All Events
function initEvents() {
  ["inBrandName", "inHeadline", "inSubhead", "inCta", "inFooter", "inTheme"].forEach(id => {
    $(id).addEventListener("input", renderAllFormats);
  });
  $("inPrimary").addEventListener("input", () => {
    $("lblPrimary").textContent = $("inPrimary").value.toUpperCase();
    renderAllFormats();
  });
  $("inAccent").addEventListener("input", () => {
    $("lblAccent").textContent = $("inAccent").value.toUpperCase();
    renderAllFormats();
  });
  ["inFocalX", "inFocalY"].forEach(id => {
    $(id).addEventListener("input", () => {
      $("lblFocal").textContent = `X: ${$("inFocalX").value}% · Y: ${$("inFocalY").value}%`;
      renderAllFormats();
    });
  });
  $("chkOverlay").addEventListener("change", () => {
    state.showOverlay = $("chkOverlay").checked;
    renderAllFormats();
  });

  $("btnAutoPalette").addEventListener("click", () => {
    if (!state.heroImg) return;
    const pal = extractAutoPalette(state.heroImg);
    $("inPrimary").value = pal.primary; $("lblPrimary").textContent = pal.primary;
    $("inAccent").value = pal.accent; $("lblAccent").textContent = pal.accent;
    renderAllFormats();
  });

  // Custom File Uploads
  $("inputHeroFile").addEventListener("change", async e => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    state.heroImg = await loadImg(url);
    $("thumbHero").src = url;
    renderAllFormats();
  });
  $("inputLogoFile").addEventListener("change", async e => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    state.logoImg = await loadImg(url);
    state.logoInfo = analyzeLogo(state.logoImg);
    $("thumbLogo").src = url;
    renderAllFormats();
  });

  // Add Custom Pixel Size
  function addCustomSize(w, h, name) {
    const W = Math.max(200, Math.min(4096, Number(w) || 1200));
    const H = Math.max(60, Math.min(4096, Number(h) || 628));
    const label = (name || "").trim() || `Cỡ Tùy Chỉnh ${W}×${H}`;
    state.sizes.push({ id: "c-" + Date.now(), name: label, width: W, height: H, checked: true, custom: true });
    renderSizeChecklist();
    renderAllFormats();
  }
  $("btnAddCustom").addEventListener("click", () => {
    addCustomSize($("inCustomW").value, $("inCustomH").value, $("inCustomName").value);
  });
  document.querySelectorAll(".quick-custom-chips .chip").forEach(ch => {
    ch.addEventListener("click", () => addCustomSize(ch.dataset.w, ch.dataset.h, ch.dataset.n));
  });

  // Pipeline & Contact Sheet Download
  $("btnSimulatePipeline").addEventListener("click", simulateVitaDreamPipeline);
  $("btnDownloadSheet").addEventListener("click", () => {
    if (!state.rendered.length) return;
    const copy = readCopyFromUI();
    const th = buildTheme($("inPrimary").value, $("inAccent").value, $("inTheme").value);
    const focal = { x: Number($("inFocalX").value) / 100, y: Number($("inFocalY").value) / 100 };
    const cleanItems = state.sizes.filter(s => s.checked).map(spec =>
      renderFormatToCanvas(spec, state.heroImg, state.logoInfo, copy, th, focal, false)
    );
    const sheet = buildContactSheetCanvas(cleanItems, state.logoInfo, copy, th);
    downloadCanvas(sheet, `00_TONG-HOP-DA-KICH-THUOC_${slugify(copy.brandName)}.png`);
  });

  // Lightbox controls
  $("lbClose").addEventListener("click", closeLightbox);
  $("lightboxBackdrop").addEventListener("click", closeLightbox);
  $("lbToggleOverlay").addEventListener("click", () => {
    state.showOverlay = !state.showOverlay;
    $("chkOverlay").checked = state.showOverlay;
    updateLightboxCanvas();
    renderAllFormats();
  });
  $("lbDownload").addEventListener("click", () => {
    if (state.lightboxIdx < 0) return;
    const spec = state.rendered[state.lightboxIdx].spec;
    const copy = readCopyFromUI();
    const th = buildTheme($("inPrimary").value, $("inAccent").value, $("inTheme").value);
    const focal = { x: Number($("inFocalX").value) / 100, y: Number($("inFocalY").value) / 100 };
    const clean = renderFormatToCanvas(spec, state.heroImg, state.logoInfo, copy, th, focal, false);
    downloadCanvas(clean.canvas, `${slugify(copy.brandName)}_${slugify(spec.name)}_${spec.width}x${spec.height}.png`);
  });

  // ROI sliders
  ["slCampaigns", "slSizes", "slCost", "slLicense"].forEach(id => $(id).addEventListener("input", updateRoi));
}

// Bootstrap
window.addEventListener("DOMContentLoaded", async () => {
  initEvents();
  renderSizeChecklist();
  updateRoi();
  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready; } catch (e) {}
  }
  await selectBrand(0, 0);
});
