// src/pages/DataDeletion.tsx
import React from "react";

export default function DataDeletion() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "2rem", lineHeight: 1.7 }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1rem" }}>
        Xoá dữ liệu người dùng (User Data Deletion)
      </h1>

      <p>
        Nếu bạn đã đăng nhập bằng Facebook và muốn xoá toàn bộ dữ liệu cá nhân khỏi hệ thống{" "}
        <strong>YourCourse</strong>, vui lòng gửi yêu cầu qua email:
      </p>

      <p>
        📧{" "}
        <a
          href="mailto:thucdang.work@gmail.com"
          className="text-blue-600 underline"
        >
          mailto:thucdang.work@gmail.com
        </a>
      </p>

      <p>
        Sau khi nhận được yêu cầu, chúng tôi sẽ xác minh danh tính và xoá toàn bộ dữ liệu liên quan trong vòng 7
        ngày làm việc. Một số bản ghi kỹ thuật (ẩn danh) có thể được giữ lại cho mục đích bảo mật và thống kê.
      </p>

      <p>
        Nếu bạn muốn tự động xoá, bạn cũng có thể gọi API:
        <code style={{ display: "block", marginTop: "0.5rem", background: "#f7f7f7", padding: "0.5rem" }}>
          DELETE https://extrorse-fragilely-harper.ngrok-free.dev/api/user/delete
        </code>
      </p>

      <p>Cảm ơn bạn đã sử dụng dịch vụ của chúng tôi 💙</p>
    </main>
  );
}
