# Bông Fit

App theo dõi giảm cân, vui như chơi game: chụp bữa ăn để AI (Google Gemini) tính calo, theo dõi cân nặng, uống nước, tập luyện, làm nhiệm vụ mỗi ngày để nhận XP, lên level và mở khóa đồ cho thỏ Bông.

- Đăng nhập bằng Google, mỗi người một dữ liệu riêng, đồng bộ giữa điện thoại và máy tính.
- Code chạy hoàn toàn trên trình duyệt (không cần server riêng). Dữ liệu nằm trong Firebase Firestore, AI gọi qua Firebase AI Logic nên **không lộ API key**.

## Cấu trúc

```
docs/index.html          app (giao diện + logic)
docs/firebase-config.js  cấu hình Firebase của bạn (sửa file này)
firestore.rules          luật bảo mật: mỗi người chỉ đọc/ghi dữ liệu của mình
firebase.json            cấu hình nếu sau này deploy bằng Firebase CLI
```

---

## Cài đặt (khoảng 15 phút, chỉ cần trình duyệt)

> Giao diện Firebase Console có thể đổi tên nút một chút theo thời gian, nhưng các bước vẫn như dưới đây.

### Bước 1: Tạo project Firebase
1. Vào https://console.firebase.google.com, bấm **Create a project / Tạo dự án**.
2. Đặt tên, ví dụ `bong-fit`. Google Analytics có thể tắt.

### Bước 2: Thêm web app và lấy cấu hình
1. Trong project, bấm biểu tượng **Web `</>`** để thêm app. Đặt tên `Bông Fit`, **không** cần tick Firebase Hosting.
2. Firebase hiện ra đoạn `const firebaseConfig = { ... }`. Copy các giá trị đó vào `docs/firebase-config.js` (thay các dòng `DÁN_..._VÀO_ĐÂY`).

### Bước 3: Bật đăng nhập Google
1. Menu **Build → Authentication → Get started**.
2. Tab **Sign-in method** → chọn **Google** → **Enable** → chọn email hỗ trợ → **Save**.
3. Tab **Settings → Authorized domains** → **Add domain** → thêm `TEN-GITHUB-CUA-BAN.github.io`.

### Bước 4: Tạo cơ sở dữ liệu Firestore
1. Menu **Build → Firestore Database → Create database**.
2. Chọn vị trí gần Việt Nam (ví dụ `asia-southeast1` Singapore), chọn **production mode**.
3. Vào tab **Rules**, xoá hết nội dung cũ, dán toàn bộ nội dung file `firestore.rules`, bấm **Publish**.

### Bước 5: Bật Gemini (Firebase AI Logic)
1. Menu **Build → AI Logic → Get started**.
2. Chọn **Gemini Developer API** (có mức dùng miễn phí). Firebase tự tạo key và giữ nó phía Google, app không bao giờ thấy key.
3. Model mặc định trong `firebase-config.js` là `gemini-3.8-flash`. Nếu console báo model này không có, đổi `GEMINI_MODEL` sang một model Flash đang được liệt kê trong tài liệu AI Logic.

> Gói Gemini Pro (Google AI Pro) bạn đang dùng để chat **không** áp dụng cho API. API tính riêng: dùng hết mức miễn phí thì Firebase sẽ yêu cầu nâng lên gói **Blaze** (trả theo lượt dùng). Nên đặt **cảnh báo ngân sách** trong Google Cloud Billing nếu nâng gói.

### Bước 6: Bật App Check (bắt buộc để gọi Gemini)
Firebase đã bắt buộc App Check cho AI Logic. Không có bước này, AI sẽ báo lỗi 403.
1. Menu **Build → App Check** → tab **Apps** → chọn web app của bạn → **reCAPTCHA Enterprise**.
2. Làm theo hướng dẫn để tạo **site key** loại *Website*, kiểu chấm điểm (score-based), **không** bật checkbox challenge.
3. Thêm domain `TEN-GITHUB-CUA-BAN.github.io` vào site key.
4. Copy site key vào `RECAPTCHA_KEY` trong `docs/firebase-config.js`.
5. Trong App Check → **APIs**, đảm bảo **Firebase AI Logic** đang ở chế độ **Enforced**. Nên bật Enforce cho **Cloud Firestore** sau khi đã thử app chạy ổn.

### Bước 7: Đưa lên GitHub và bật GitHub Pages
1. Vào https://github.com/new, đặt tên repo (ví dụ `bong-fit`), chọn **Public** (GitHub Pages miễn phí cần repo công khai). Bấm **Create repository**.
2. Bấm **uploading an existing file**, kéo thả **toàn bộ** nội dung thư mục này (cả thư mục `docs`, `README.md`, `firestore.rules`, `firebase.json`). Bấm **Commit changes**.
3. Vào **Settings → Pages** → *Build and deployment*: Source = **Deploy from a branch**, Branch = **main**, thư mục = **/docs** → **Save**.
4. Đợi 1–2 phút, app chạy tại `https://TEN-GITHUB-CUA-BAN.github.io/bong-fit/`.

`firebase-config.js` để công khai là bình thường: dữ liệu được bảo vệ bằng `firestore.rules` (mỗi người chỉ thấy dữ liệu của mình) và App Check.

---

## Kiểm soát chi phí AI
- `DAILY_AI_LIMIT` trong `firebase-config.js`: số lượt AI mỗi người mỗi ngày (mặc định 15). Giới hạn này nằm ở phía app, nên chỉ chặn người dùng bình thường.
- Lớp bảo vệ thật là **App Check** (chặn các script lạ gọi Gemini bằng project của bạn) và **hạn mức (quota) của AI Logic** trong Firebase Console. Vào AI Logic → Settings/Quotas để đặt giới hạn số request mỗi người dùng nếu có.
- Theo dõi lượt dùng trong mục **AI Logic → Monitoring** của Firebase Console.

## Thử trên máy (localhost)
Mở bằng một web server tĩnh bất kỳ (file mở trực tiếp `file://` sẽ không chạy được module). Trên `localhost`, app tự bật **App Check debug token**: mở Console của trình duyệt, copy token được in ra, rồi thêm nó vào **App Check → Apps → Manage debug tokens**. Nhớ thêm `localhost` vào Authorized domains của Authentication.

## Dữ liệu & quyền riêng tư
- Lưu trong Firestore tại `users/{uid}`: thông tin cơ thể, cân nặng, bữa ăn (ảnh thu nhỏ 160px), nước, buổi tập, XP.
- Ảnh bữa ăn (thu nhỏ 1280px) được gửi tới Google Gemini để phân tích, không lưu ảnh gốc.
- Người dùng tự xoá toàn bộ dữ liệu của mình trong tab **Của tôi → Dữ liệu & quyền riêng tư**.
- Calo do AI ước tính, sai số thường 15–25%. App không thay thế lời khuyên y tế.

## Nguồn tham khảo dinh dưỡng
- Bảng thành phần thực phẩm Việt Nam, Viện Dinh dưỡng Quốc gia.
- USDA FoodData Central: https://fdc.nal.usda.gov
- Công thức BMR Mifflin-St Jeor, ngưỡng BMI cho người châu Á (18,5–22,9).
