# Đối chiếu nội dung 13 chương (ngoài Tử Vi)

Soát ngày 22/12/2026. Tử Vi có bảng riêng: [tu-vi-doi-chieu.md](tu-vi-doi-chieu.md).

## Chuẩn áp dụng

Mỗi lời trình bày như kiến thức cổ phải rơi vào một trong ba loại, và người đọc thấy được nó thuộc loại nào:

1. **Có căn cứ:** khối “Căn cứ (n)” ghi sách, vị trí và nguyên văn chữ Hán.
2. **Do ứng dụng soạn:** gắn nhãn “ứng dụng soạn” hoặc nói thẳng trong câu.
3. **Quy ước dân gian chưa dẫn được sách:** ghi đúng như vậy trong “Ghi chú nguồn”.

Căn cứ chỉ cho thấy sách có chép điều đó, không chứng minh điều đó đúng.

**Mạch văn:** lời chính của các chương viết liền một mạch, chương sau nối từ chương trước. Ai nói, ai phản bác thì đặt trong ghi chú của khối “Căn cứ”, không chen vào lời chính. Khi sửa lời, giữ đúng cách chia này.

## Cách kiểm và giới hạn của cách kiểm

- Trích dẫn nằm ở `src/sources.ts` (và `src/calendar/officers.ts`), chép từ bản điện tử trên Wikisource tiếng Trung.
- 186 câu trích đã được dò bằng máy với trang tải về, **chỉ so chữ Hán, bỏ qua dấu câu**. Script dò là script tạm, chưa đưa vào repo; `npm test` chỉ kiểm mọi mục có trích dẫn hoặc ghi chú và mọi sách có đường dẫn.
- Bản điện tử **chưa soát với bản in**. Nhiều bản Tứ khố không chấm câu, dấu câu là do ứng dụng thêm. Dị thể và lỗi chép được giữ nguyên, lỗi quan trọng có ghi chú (雨儀/兩儀, 己酉丑/巳酉丑, 甲巳/甲己, 戍/戌).
- Lời dịch và diễn ý tiếng Việt do ứng dụng soạn, chưa có người thứ hai soát.
- Trích dẫn Nghị quyết 28/2026/QH16 lấy từ trang của Chính phủ, không nằm trong số 186 câu dò máy.

## Kết quả theo chương

| Chương | Đã có căn cứ | Còn là quy ước / ứng dụng soạn | Đã sửa |
|---|---|---|---|
| Lịch | Hoàng đạo, nạp âm, Nguyệt kỵ, Dương công kỵ, Hỷ thần, Trực nên/kỵ, mùa–hành, ngày 24/11 | Tam nương, Tài thần, danh sách tuổi xung, tú tốt/xấu, thứ tự nặng nhẹ khi xét tuổi | Thêm Ngày Văn hóa Việt Nam; sửa Dương công kỵ tháng 7; bỏ câu “sách thường dặn tránh hẳn việc lớn” |
| Thái cực | Thái cực → Lưỡng nghi → Tứ tượng → Bát quái; Vô cực | Hình đĩa âm dương | Không còn nói Vô cực “có trước” Thái cực |
| Sinh thành | Chia đôi tới 64 (Thiệu Ung), dựng quẻ từ dưới lên, tính chất âm dương | “Tỏa ra / thu vào” | Ghi Lai Tri Đức phản bác phép chia đôi |
| Bát quái | Phương Tiên thiên / Hậu thiên, Cửu cung, đức, thân thể, gia đình, hành, khẩu quyết | — | Ghi rõ thuyết nào của Thiệu Ung; tên “Lạc thư” có tranh luận |
| Ngũ hành | Định nghĩa, sinh, khắc, mùa | Công cụ “xét hai quẻ” là phép áp quy tắc sinh khắc | Bỏ câu về phong thủy không có nguồn |
| 64 quẻ | Sáu hào, Bát cung, 12 quẻ tháng, cặp Văn Vương, thác, tổng, hỗ | “Ý chính”, dịch nghĩa, ứng dụng đời sống | Thêm nhãn “ứng dụng soạn” cho lời giải quẻ |
| Biến đổi | Vị trí hào, cửu/lục, chính vị, trung, ứng, tỷ, thừa, biến | Cột “Thường ứng với”; phép “giao”; “ý chính” của quẻ | Ghi dị thuyết Vương Bật về hào 1 và 6 |
| Lập & giải quẻ | Gieo tiền (sớ Nghi lễ), quy tắc Chu Hy, 吉凶悔吝无咎貞 | Mặt nào tính 3; quy trình năm bước; gợi ý đọc quẻ biến/hỗ/thác/tổng; lời giải 厲, 悔亡 | Gắn nhãn các phần trên |
| Tâm pháp | Mỗi điều kèm một câu cổ để đối đọc | Cả sáu điều | Nói rõ câu cổ không phải nguyên văn của điều ấy |
| Can Chi | 60 hoa giáp, Ngũ hổ độn, Ngũ thử độn, con giáp | — | Ghi chú Mão là thỏ trong sách Trung Hoa |
| Quan hệ | Quy tắc của cả 13 loại quan hệ | Phần “Diễn giải” của mỗi loại; hành hóa của Lục hợp | “Trì thế” → “thị thế” (恃勢) |
| Kiến Trừ | Phép tính; nghĩa 12 Trực; nên/kỵ | — | Danh mục nên/kỵ làm lại (xem dưới) |
| Tiết khí | Nghĩa 24 tiết (《月令七十二候集解》), phép nhuận theo trung khí | Lưu ý khí hậu Hoàng Hà | Sửa 9 lời nghĩa cho khớp sách |

## Thay đổi làm kết quả khác trước

### Nên / kỵ của 12 Trực

Trước đây là bảng tóm lược gõ tay. Nay rút tự động từ các câu 宜 / 忌 trong 《欽定協紀辨方書》 quyển 11: một việc vào danh sách của một Trực khi câu đó nhắc tên Trực (hoặc tên khác của Trực theo quyển 4). Ngày Khai kỵ an táng lấy thêm từ quyển 10.

- Bỏ hai việc “kiện tụng” và “đi thuyền, leo cao”. “Cưới hỏi” đổi thành “Cưới gả” (嫁娶), “Cầu tài” thành “Nhập tiền, thu nợ” (納財).
- Ngày Bế không còn “nên an táng”. Ngày Nguy không còn việc nên hay kỵ nào trong danh sách.
- Danh sách **khác nhiều lịch Việt đang lưu hành**. Sách còn xét thêm nhiều thần sát, nên đây cũng không phải phép chọn ngày đầy đủ của sách.

### Dương công kỵ tháng 7

Đổi từ mùng 8, 29 thành **mùng 1, 29** theo 《協紀》 quyển 36; mùng 1 cũng đúng với phép đếm 28 ngày sinh ra danh sách 13 ngày. Nhiều lịch Việt (vd xemlicham.com) ghi mùng 8. Muốn theo lịch Việt thì sửa `DUONG_CONG` trong `src/calendar/ngay.ts` và test tương ứng.

## Sách cổ tự phản bác

Ứng dụng vẫn hiện các mục này vì người dùng gặp chúng trong lịch, kèm lời của sách:

- 楊公忌: 《協紀》 quyển 36 gọi là 「邪説誣民」.
- 月忌: 《協紀》 quyển 6 dẫn 《齊東野語》 「其說不經」.
- 12 thần hoàng đạo / hắc đạo: quyển 7 ghi là không rõ vì sao tốt hay xấu.
- Chọn ngày theo 28 tú: quyển 36 ghi là phép đến từ Tây Vực.

## Còn thiếu

- Nguồn cổ cho Tam nương, Tài thần, tuổi xung, phân loại tú tốt/xấu, hành hóa của Lục hợp, phép “giao”.
- Soát trích dẫn với bản in; đưa bản dịch Việt cho người đọc được Hán văn soát.
- Đối chiếu lời tiếng Việt với các bản dịch in (Ngô Tất Tố, Nguyễn Hiến Lê, Phan Bội Châu).
- Bảng dữ liệu gốc (tên quẻ, tượng…) chép theo tài liệu “Kinh Dịch từng phần”; đây là tài liệu học, không dùng làm căn cứ.

## Sách dẫn

Đường dẫn từng quyển ở `WORKS` trong `src/sources.ts`.

《周易》 (繫辭, 說卦, 文言, 蒙卦) · 朱熹《周易本義》 · 胡方平《易學啟蒙通釋》 · 周敦頤《太極圖說》 · 《朱子語類》 · 孔穎達《周易正義》 · 來知德《周易集註》 · 王弼《周易略例》 · 《周易乾鑿度》 · 《京氏易傳》 · 賈公彥《儀禮注疏》 · 《增刪卜易》 · 《梅花易數》 · 《淮南子》 · 《白虎通》 · 蕭吉《五行大義》 · 《三命通會》 · 《欽定協紀辨方書》 · 《漢書》律曆志 · 《月令七十二候集解》 · 《論語》 · 《荀子》 · Nghị quyết 28/2026/QH16.
