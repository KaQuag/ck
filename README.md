# Học đọc chỉ số chứng khoán · Lộ trình 8 tuần

Website tự học đọc chỉ số chứng khoán cho người mới, có ví dụ thực tế trên thị trường Việt Nam (cập nhật tháng 12/2026).

## Có gì trong website

- **7 chặng học theo lộ trình 8 tuần**: bảng giá → báo cáo tài chính → chỉ số định giá và hiệu quả → chỉ số ngân hàng → phân tích kỹ thuật → quản trị rủi ro → thực hành có kỷ luật.
- **Ví dụ thực tế**: HHV, SAB, BHN, VCB, BID, POW, CTD, VN-Index, kèm link nguồn.
- **7 máy tính**: giá trần/sàn, giá ngày GDKHQ, tăng trưởng, EPS–P/E–P/B–ROE, lãi lỗ sau phí, kế hoạch 5 kịch bản, phân bổ vốn theo rủi ro.
- **Bài kiểm tra** cuối mỗi chặng và bài kiểm tra tổng hợp, có giải thích từng đáp án.
- **Checklist trước khi mua**, **nhật ký giao dịch** (xuất CSV), **thuật ngữ** có tìm kiếm.
- Tiến độ học lưu trên trình duyệt (localStorage), không cần tài khoản hay máy chủ.

## Cấu trúc

```
index.html          Khung trang
assets/content.js   Toàn bộ nội dung bài học, quiz, thuật ngữ, checklist (sửa nội dung ở đây)
assets/app.js       Điều hướng, máy tính, quiz, lưu tiến độ
assets/style.css    Giao diện (tự đổi sang nền tối theo máy)
```

## Đăng lên GitHub Pages

1. Tạo repository mới (ví dụ `hoc-chung-khoan`), hoặc dùng một thư mục con trong repo có sẵn.
2. Tải lên `index.html`, `README.md` và cả thư mục `assets/` (giữ nguyên cấu trúc).
3. Vào **Settings → Pages**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
4. Sau 1–2 phút, website chạy ở `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

Nếu đặt trong một thư mục con của website có sẵn (ví dụ `/chung-khoan/`), địa chỉ sẽ là `https://<tên-tài-khoản>.github.io/<tên-repo>/chung-khoan/`.

## Cập nhật nội dung

Mở `assets/content.js`: mỗi chặng là một mục trong `modules`, gồm `sections` (bài giảng, viết bằng HTML) và `quiz` (câu hỏi, `a` là thứ tự đáp án đúng, bắt đầu từ 0). Đổi ngày ở `updated` khi cập nhật số liệu.

## Lưu ý

Nội dung chỉ để học tập, không phải khuyến nghị đầu tư. Số liệu ví dụ có thể đã thay đổi; luôn kiểm tra lại với nguồn gốc và công ty chứng khoán của bạn (đặc biệt quy định thanh toán và việc chuyển các mã HNX sang HOSE từ 28/12/2026).
