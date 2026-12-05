// Cấu hình Firebase cho Bông Fit.
// Đoạn này ĐƯỢC PHÉP để công khai trên GitHub: nó chỉ cho biết app thuộc project nào.
// Dữ liệu được bảo vệ bằng Firestore Rules (file firestore.rules) và App Check, không phải bằng việc giấu đoạn này.
// Làm theo README.md để lấy các giá trị bên dưới.

export const firebaseConfig = {
  apiKey: "AIzaSyB7Z0M_SacrsMaJA3-9Bdkqxi7NNoWPLV8",
  authDomain: "bong-fit.firebaseapp.com",
  projectId: "bong-fit",
  storageBucket: "bong-fit.firebasestorage.app",
  messagingSenderId: "1063512786931",
  appId: "1:1063512786931:web:98670871140de1740d7486"
};

// Site key reCAPTCHA Enterprise dùng cho App Check (bắt buộc để gọi Gemini qua Firebase AI Logic).
export const RECAPTCHA_KEY = "6LfBrD8uAAAAAKk5__Dqosey743Qm4nLkLjG6al7";

// OAuth Web client ID (Google Cloud → APIs & Services → Credentials → "Web client (auto created by Google Service)").
// Dùng cho nút đăng nhập Google chạy trên điện thoại. Nhớ thêm domain github.io vào "Authorized JavaScript origins" của client này.
export const GOOGLE_CLIENT_ID = "1063512786931-6b32gt2pr27hseir66b0l006ved9pb8n.apps.googleusercontent.com";

// Model Gemini dùng để đọc ảnh. Xem danh sách model hiện có trong tài liệu Firebase AI Logic.
export const GEMINI_MODEL = "gemini-3.8-flash";

// Số lượt AI mỗi người được dùng mỗi ngày (để bạn kiểm soát chi phí).
export const DAILY_AI_LIMIT = 15;
