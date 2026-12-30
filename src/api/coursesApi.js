const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=24";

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
    .map((item) => ({
      id: String(item.id),
      title: item.title.trim(),
      body: typeof item.body === "string" ? item.body.trim() : "",
    }));
}
