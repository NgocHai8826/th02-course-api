const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=24";

// Bảng tiêu đề và mô tả tiếng Việt dùng để hiển thị thân thiện khi dữ liệu API trả về dạng văn bản mẫu Latin
const VIETNAMESE_COURSES = [
  { title: "Tổng quan về React Native và Expo", body: "Giới thiệu kiến trúc đa nền tảng, cài đặt môi trường Node.js, VS Code và chạy ứng dụng đầu tiên trên Expo Go." },
  { title: "Cấu trúc dự án Expo cơ bản", body: "Tìm hiểu vai trò của App.js, index.js, app.json, package.json và cách tổ chức thư mục src gọn gàng." },
  { title: "Các thành phần giao diện cơ bản", body: "Thực hành sử dụng View, Text, Image và ScrollView để dựng khung màn hình ứng dụng di động." },
  { title: "Bố cục Flexbox trên thiết bị di động", body: "Sắp xếp giao diện linh hoạt với flexDirection, justifyContent, alignItems và khoảng cách hợp lý cho màn hình nhỏ." },
  { title: "Tách Component và truyền Props", body: "Xây dựng các thành phần tái sử dụng như thẻ thông tin, nút bấm và truyền dữ liệu từ component cha xuống con." },
  { title: "Quản lý trạng thái với useState", body: "Cập nhật dữ liệu động trên giao diện khi người dùng nhập liệu, bấm nút hoặc chuyển đổi chế độ hiển thị." },
  { title: "Xử lý nhập liệu với TextInput", body: "Thu thập dữ liệu từ biểu mẫu, kiểm tra chuỗi rỗng bằng trim() và hiển thị cảnh báo hợp lệ." },
  { title: "Tương tác người dùng với Pressable", body: "Xử lý sự kiện nhấn, phản hồi trạng thái khi chạm và đảm bảo vùng bấm thân thiện trên màn hình cảm ứng." },
  { title: "Hiển thị danh sách hiệu năng cao với FlatList", body: "Render danh sách dài mượt mà bằng keyExtractor, renderItem và trạng thái danh sách rỗng ListEmptyComponent." },
  { title: "Điều hướng nhiều màn hình cơ bản", body: "Tổ chức luồng chuyển đổi giữa màn hình danh sách, chi tiết và biểu mẫu thêm/sửa cùng nút quay lại." },
  { title: "Vòng đời và tác vụ phụ với useEffect", body: "Tự động tải dữ liệu khi màn hình khởi chạy, dọn dẹp tác vụ và tránh gọi lặp không cần thiết." },
  { title: "Lập trình bất đồng bộ với async và await", body: "Viết mã xử lý tác vụ chờ mạng rõ ràng, dễ đọc và kết hợp try/catch/finally để kiểm soát lỗi." },
  { title: "Gọi REST API bằng Fetch trong React Native", body: "Gửi yêu cầu HTTP GET, kiểm tra response.ok và chuyển đổi phản hồi JSON thành mảng đối tượng." },
  { title: "Tổ chức tầng API tách biệt khỏi giao diện", body: "Đưa logic gọi mạng vào thư mục src/api để dễ bảo trì, kiểm tra dữ liệu và tái sử dụng ở nhiều màn hình." },
  { title: "Quản lý 3 trạng thái Loading, Data và Error", body: "Hiển thị ActivityIndicator khi đang tải, danh sách khi thành công và hộp thông báo lỗi khi mất kết nối." },
  { title: "Tìm kiếm và lọc dữ liệu với filter", body: "Lọc danh sách theo thời gian thực không phân biệt chữ hoa, chữ thường và hiển thị thông báo khi không có kết quả." },
  { title: "Cơ chế Tải lại và chống bấm lặp", body: "Cho phép người dùng thử kết nối lại sau khi mất mạng, xóa lỗi cũ ngay lập tức và khóa nút trong lúc đang tải." },
  { title: "Lưu trữ cục bộ trên thiết bị với SQLite", body: "Cài đặt expo-sqlite, mở cơ sở dữ liệu bất đồng bộ và tạo bảng lưu trữ ngoại tuyến." },
  { title: "Thao tác CRUD an toàn với tham số SQL", body: "Thực hiện SELECT, INSERT, UPDATE, DELETE dùng dấu ? để tránh lỗi cú pháp và bảo vệ dữ liệu đầu vào." },
  { title: "Kiểm thử lưu trữ bền vững khi mở lại app", body: "Đồng bộ giao diện trực tiếp từ SQLite sau mỗi thao tác ghi và kiểm chứng dữ liệu còn nguyên sau khi đóng ứng dụng." },
  { title: "Xử lý tình huống biên và kiểm tra trùng lặp", body: "Ngăn lưu dữ liệu rỗng, giới hạn độ dài hợp lý, cảnh báo bản ghi trùng và xác nhận trước khi xóa." },
  { title: "Gỡ lỗi ứng dụng React Native trên Expo", body: "Đọc log Terminal, phân biệt lỗi mạng với lỗi mã nguồn và khoanh vùng lỗi nhanh bằng kiểm tra từng bước." },
  { title: "Quản lý mã nguồn sạch với Git và GitHub", body: "Cấu hình .gitignore bỏ node_modules và .expo, commit rõ ràng và đẩy dự án lên repository công khai." },
  { title: "Viết tài liệu README và bảng kiểm thử", body: "Trình bày tính năng, hướng dẫn cài đặt chạy thử và ghi nhận trung thực kết quả kiểm thử từng kịch bản." },
];

export async function fetchCourses() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Lỗi máy chủ HTTP ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Dữ liệu API trả về không đúng định dạng danh sách.");
  }

  return data
    .filter((item) => item && item.id != null && typeof item.title === "string")
    .map((item, index) => {
      const vi = VIETNAMESE_COURSES[index % VIETNAMESE_COURSES.length];
      return {
        id: String(item.id),
        title: item.title.trim(),
        body: typeof item.body === "string" ? item.body.trim() : "",
        viTitle: vi ? vi.title : "",
        viBody: vi ? vi.body : "",
      };
    });
}
