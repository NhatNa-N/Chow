import React from "react";

const SITE = {
  name: "YourCourse",
  domain: "http://localhost:5173",
  contactEmail: "thucdang.work@gmail.com",
  company: "YourCompany LLC",
  address: "123 Sample Street, District 1, Ho Chi Minh City, Vietnam",
  lastUpdated: "2025-10-24",
};

const link = (href: string, text?: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
    {text ?? href}
  </a>
);

export default function PrivacyPolicy() {
  const lastUpdated = new Date(SITE.lastUpdated).toLocaleDateString("vi-VN");
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "2rem", lineHeight: 1.7 }}>
      <header style={{ marginBottom: "1rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800 }}>Chính sách quyền riêng tư</h1>
        <p style={{ color: "#555" }}>Cập nhật lần cuối: {lastUpdated}</p>
      </header>

      <p>
        Tại <strong>{SITE.name}</strong>, chúng tôi tôn trọng quyền riêng tư và cam kết bảo vệ dữ liệu cá nhân của bạn.
        Tài liệu này giải thích cách chúng tôi thu thập, sử dụng, lưu trữ, chia sẻ và bảo vệ dữ liệu khi bạn sử dụng
        nền tảng tại {link(SITE.domain)}.
      </p>

      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "1.5rem" }}>1. Chúng tôi thu thập những gì?</h2>
      <ul>
        <li>Thông tin tài khoản: tên, email, ảnh đại diện (khi đăng nhập bằng Facebook/Google).</li>
        <li>Dữ liệu sử dụng: khóa học đã tham gia, tiến độ học, lượt xem bài học, lịch học Live.</li>
        <li>Thông tin kỹ thuật: địa chỉ IP, loại thiết bị/trình duyệt, cookie và định danh phiên.</li>
        <li>Thanh toán (nếu có): do cổng thanh toán đối tác xử lý; chúng tôi không lưu thông tin thẻ.</li>
      </ul>

      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "1.5rem" }}>2. Mục đích sử dụng dữ liệu</h2>
      <ul>
        <li>Tạo và quản lý tài khoản học tập; đồng bộ tiến độ.</li>
        <li>Cá nhân hóa nội dung và đề xuất khóa học.</li>
        <li>Phân tích/cải thiện chất lượng sản phẩm, hiệu năng hệ thống.</li>
        <li>Gửi thông báo về lớp học, bảo trì, thay đổi chính sách.</li>
        <li>Ngăn chặn gian lận và tăng cường an toàn.</li>
      </ul>

      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "1.5rem" }}>3. Cookie & công nghệ theo dõi</h2>
      <p>
        Chúng tôi dùng cookie để ghi nhớ đăng nhập và đo lường hiệu năng. Một số công cụ phân tích (ví dụ: Firebase
        Analytics, Microsoft Clarity) có thể thu thập dữ liệu sử dụng ở dạng tổng hợp/ẩn danh. Bạn có thể tắt cookie
        trong cài đặt trình duyệt nhưng một số tính năng có thể bị ảnh hưởng.
      </p>

      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "1.5rem" }}>4. Chia sẻ dữ liệu với bên thứ ba</h2>
      <p>
        Chúng tôi chỉ chia sẻ dữ liệu khi cần thiết để vận hành dịch vụ (lưu trữ, phân tích, gửi email, thanh toán)
        hoặc khi pháp luật yêu cầu. Các nhà cung cấp dịch vụ đều có nghĩa vụ bảo mật phù hợp.
      </p>

      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "1.5rem" }}>5. Lưu trữ & bảo mật</h2>
      <p>
        Dữ liệu được lưu trên hạ tầng đám mây đáng tin cậy; chúng tôi áp dụng các biện pháp bảo mật hợp lý (mã hóa,
        kiểm soát truy cập, ghi log). Dữ liệu được giữ trong thời gian cần thiết cho mục đích đã nêu hoặc theo yêu cầu pháp lý.
      </p>

      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "1.5rem" }}>6. Quyền của người dùng</h2>
      <ul>
        <li>Yêu cầu truy cập, cập nhật, đính chính thông tin cá nhân.</li>
        <li>Yêu cầu xoá dữ liệu (xem mục “Xoá dữ liệu” bên dưới).</li>
        <li>Hạn chế hoặc phản đối một số hoạt động xử lý (trong phạm vi pháp luật cho phép).</li>
      </ul>

      <h2 id="data-deletion" style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "1.5rem" }}>
        7. Xoá dữ liệu người dùng (User Data Deletion)
      </h2>
      <p>
        Nếu bạn muốn xoá dữ liệu cá nhân được thu thập thông qua {SITE.name}, vui lòng gửi yêu cầu tới{" "}
        <a className="text-blue-600 underline" href={`mailto:${SITE.contactEmail}`}>
          {SITE.contactEmail}
        </a>
        . Chúng tôi sẽ xác minh danh tính và xoá dữ liệu liên quan trong vòng 7 ngày làm việc (trừ khi pháp luật yêu
        cầu giữ lại lâu hơn). Sau khi xoá, một số bản ghi hệ thống ẩn danh có thể vẫn tồn tại cho mục đích an toàn/kiểm toán.
      </p>

      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "1.5rem" }}>8. Trẻ em</h2>
      <p>
        Dịch vụ không hướng đến trẻ em dưới 13 tuổi (hoặc độ tuổi theo luật địa phương). Nếu phát hiện có dữ liệu của trẻ
        em, chúng tôi sẽ xoá kịp thời.
      </p>

      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "1.5rem" }}>9. Thay đổi chính sách</h2>
      <p>
        Chúng tôi có thể cập nhật chính sách này theo thời gian. Khi thay đổi quan trọng, chúng tôi sẽ thông báo qua email
        hoặc trên website. Ngày hiệu lực sẽ hiển thị ở đầu trang.
      </p>

      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "1.5rem" }}>10. Liên hệ</h2>
      <address>
        {SITE.company} — {SITE.address}
        <br />
        Email: <a className="text-blue-600 underline" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
      </address>
    </main>
  );
}
