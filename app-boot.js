// Chạy trước code demo: bật chế độ app thật (toàn màn hình, bắt buộc đăng nhập).
(function () {
  document.documentElement.classList.add('app-mode');
  // Vòng 5: trang vẽ lần đầu bằng hàm gốc (chưa có lớp tiền theo kỳ / ghi sau khoá ở cuối app-after.js) nên số chốt, báo cáo
  // thoáng sai ~0,6 giây. Ẩn nội dung trang tới khi app-after.js chạy xong (nó gỡ lớp này), tối đa 4 giây phòng khi lỗi.
  document.documentElement.classList.add('home-cho-lop');
  try { var st = document.createElement('style'); st.textContent = '.home-cho-lop .subpage{visibility:hidden}'; document.head.appendChild(st); } catch (e) {}
  setTimeout(function () { document.documentElement.classList.remove('home-cho-lop'); }, 4000);
  window.HOME_APP_MODE = true;
  try {
    // App thật luôn mở trang đăng nhập nếu chưa đăng nhập trên máy này.
    // Mất thông tin tài khoản máy chủ cũng vậy, không bao giờ rơi về dữ liệu mẫu.
    if (!localStorage.getItem('homeServerUser')) {
      localStorage.removeItem('homeAppSignedIn');
      localStorage.setItem('homeSignedOut', '1');
    }
  } catch (e) {}
})();
