# `@vuonglb/audio-core` (`v0.0.1`)

## Cài đặt, Build & Kiểm thử

```bash
npm install
npm run build   # Biên dịch ra dist/ (ESM) và dist/cjs/ (CommonJS)
npm test        # Chạy unit tests với Vitest
```

---

## Giấy phép & Lưu ý

- Phát hành theo giấy phép **MIT** (xem tệp `LICENSE`). Thư viện không đóng gói kèm binary `FFmpeg`; các ứng dụng tích hợp tự chịu trách nhiệm tuân thủ giấy phép của runtime FFmpeg/LAME mà mình sử dụng.
- **Miễn trừ trách nhiệm**: Thư viện chỉ cung cấp các hàm xử lý dữ liệu và tạo tham số FFmpeg thuần túy. Phần mềm được cung cấp nguyên trạng (*"AS IS"*), không kèm bảo đảm dưới bất kỳ hình thức nào. Tác giả không chịu trách nhiệm đối với mọi thiệt hại phát sinh trong quá trình sử dụng; bên tích hợp và người dùng tự chịu trách nhiệm về việc tuân thủ quy định pháp luật và bản quyền khi vận hành ứng dụng.
