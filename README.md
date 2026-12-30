# TH02 — Danh sách học liệu REST API

Ứng dụng React Native (Expo JavaScript) tải danh sách học liệu từ REST API công khai, xử lý đủ trạng thái đang tải / thành công / lỗi kết nối, hỗ trợ tìm kiếm lọc và tải lại.

## 1. Tính năng đã thực hiện
- **Gọi REST API (`src/api/coursesApi.js`):** Dùng `async/await` và `fetch()` gọi `https://jsonplaceholder.typicode.com/posts?_limit=24`, kiểm tra `response.ok` và định dạng mảng JSON.
- **Quản lý 3 trạng thái (`App.js`):** Hiển thị `ActivityIndicator` khi đang tải, `FlatList` dùng `CourseCard` khi thành công, và thông báo lỗi rõ ràng khi mất mạng/lỗi HTTP.
- **Tìm kiếm cục bộ:** Lọc theo cả tiêu đề và mô tả (không phân biệt hoa thường), hiển thị `"Không có kết quả"` khi không khớp.
- **Tải lại (`Tải lại`):** Xóa lỗi cũ trước khi gọi lại API, chặn bấm lặp lúc đang tải và luôn tắt `loading` trong `finally`.

## 2. Công nghệ sử dụng
- React Native + Expo SDK 58 (JavaScript `.js`)
- REST API: `https://jsonplaceholder.typicode.com/posts?_limit=24`

## 3. Hướng dẫn chạy dự án
```bash
npm install
npx expo start
```
Quét mã QR bằng **Expo Go** (SDK 58) trên Android/iOS hoặc chạy `npx expo start --web`.

## 4. Kết quả tự kiểm thử
Môi trường kiểm thử: **Expo Web (`npx expo start --web`)** trên Windows (không có lỗi console).

| STT | Kịch bản kiểm thử | Kết quả mong đợi | Trạng thái |
|---|---|---|---|
| 1 | Mở ứng dụng khi có mạng | Hiện `ActivityIndicator` rồi tải đủ `24/24` học liệu | PASS |
| 2 | Tìm kiếm từ khóa tiếng Việt không phân biệt hoa thường (vd: `SQLite` hoặc `api`) | Danh sách lọc còn các mục khớp tiêu đề/mô tả | CHƯA THỬ |
| 3 | Tìm kiếm từ khóa không khớp (vd: `zzzzz123`) | Hiển thị `"Không có kết quả"` (`0/24`) | PASS |
| 4 | Bấm `Tải lại` khi có mạng | Tải lại thành công `24/24` mục, không lỗi | PASS |
| 5 | Tắt mạng bấm `Tải lại` rồi bật mạng bấm `Tải lại` | Tắt spinner, hiện lỗi mạng; bật mạng tải lại thành công | CHƯA THỬ |
| 6 | Lỗi HTTP 404/500 từ server (endpoint sai) | `fetchCourses()` ném lỗi qua `response.ok` và hiện hộp thông báo lỗi | CHƯA THỬ |

## 5. Ghi chú học tập với PLAI
- Đã hoàn thành đủ khung `PC1–PC5` trên PLAI cho TH02: tách `fetchCourses()` kiểm tra `if (!response.ok)` (vì `fetch` mặc định chỉ reject khi mất mạng, không reject khi gặp HTTP 404/500), chống bấm lặp nút `Tải lại` bằng `isFetchingRef` + `disabled={loading}`, xóa lỗi cũ bằng `setError("")` trước khi gọi lại và luôn tắt `loading` trong `finally`.
