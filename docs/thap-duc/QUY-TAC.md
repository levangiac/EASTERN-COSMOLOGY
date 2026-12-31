# Quy tắc viết phần Thập Dực và lời luận 64 quẻ

Dành cho người viết, người soát và người dịch. Nội dung dùng chung cho web, Android và iOS. Mẫu để theo: quẻ 1, 2, 47, 48 trong [src/kinh/thap-duc.ts](../../src/kinh/thap-duc.ts).

## Nguồn: theo thứ tự này

1. **Chu Hi**, 《周易本義》. Có chú thì hiểu theo chú, kể cả khi khác Thập Dực.
2. **Thập Dực**, khi Chu Hi không nói.
3. Không dùng chú giải nào khác. Chỗ chính Chu Hi dẫn lời người khác (vd Trình Tử) và chấp nhận thì tính là theo Chu Hi.

Nguyên văn nằm ở [thap-duc-han.ts](../../src/kinh/thap-duc-han.ts), chú Chu Hi ở [chu-hi.json](chu-hi.json). Cả hai do `scripts/fetch-thap-duc.ts` sinh ra, không sửa tay. Không chép chữ Hán từ trí nhớ. Bản Tứ khố trên Wikisource chưa được soát với bản in và có chỗ rơi chữ; câu chú nào đọc không thông thì ghi lại để hỏi, đừng tự đoán.

Chỗ Chu Hi đọc khác nguyên văn thì ghi ngắn trong ngoặc ngay câu dịch: “(Chu Hi: …)”.

## Mỗi quẻ có gì

| Trường | Nội dung |
|---|---|
| `thoan`, `tieu`, `dung`, `tuQuai`, `tapQuai`, `heTu`, `vanNgon` | Bản dịch, từng mục ứng với nguyên văn. Không giảng thêm |
| `luan.cotLoi` | Quẻ nói điều gì |
| `luan.tuong` | Hình tượng hai quái, người học theo ra sao |
| `luan.thoi` | Vào lúc nào, vì sao đứng sau quẻ trước |
| `luan.hao` | Sáu hào đi qua quẻ thế nào |

Mỗi đoạn luận kèm `can`: các câu chữ Hán làm căn cứ, lấy đúng từ nguồn của **chính quẻ ấy**. `can` hiện ra ở mục “Căn cứ” kèm nghĩa tiếng Việt. Câu nào trong đoạn luận nói về nghĩa của quẻ mà không có căn cứ thì bỏ; lời khuyên chỉ nằm ở `goiY` (xem [QUY-TAC-LUAN-SAU.md](QUY-TAC-LUAN-SAU.md)).

Tự quái của Càn và Khôn là một câu chung. Tạp quái của một cặp là một câu chung: hai quẻ dùng **đúng một câu dịch**.

## Lời văn

- Câu ngắn, chữ thường ngày, người chưa đọc Kinh Dịch vẫn hiểu. Thuật ngữ nào dùng thì nghĩa phải rõ ngay trong câu.
- Mỗi đoạn luận 120–480 ký tự, 2–6 câu.
- Nói về cảnh huống và cách ứng xử, không đoán vận số, không khuyên về bệnh tật hay tiền bạc.
- Không lặp lại “Ứng dụng đời sống” (`song`) và câu giảng sẵn có của từng hào.
- Câu trích lời hào đặt trong “ ” và giữ đúng chữ của bản dịch ở [viet.ts](../../src/kinh/viet.ts).
- Từ đoán theo bảng ở đầu `viet.ts`: 吉 tốt, 凶 xấu, 悔 hối, 吝 đáng tiếc, 厲 nguy, 无咎 không lỗi, 元吉 rất tốt.
- 子曰 dịch là “Thầy nói”. 君子 là “quân tử”, 大人 là “bậc đại nhân”, 剛 là “cứng”, 柔 là “mềm”.

## Để dùng chung được cho ba bản

- **Câu tiếng Việt là khóa tra bản tiếng Anh.** Chốt xong tiếng Việt mới dịch; sửa một dấu phẩy sau đó thì phải sửa cả khóa.
- Unicode dạng NFC. Swift coi hai cách ghép dấu là một, Kotlin thì không.
- Không dùng “ — ”: ứng dụng dùng dấu này để tách lời dịch với lời giảng.
- Chữ thuần: không HTML, Markdown, `{}`, xuống dòng hay nháy thẳng `"`.
- Không nhắc thao tác hay tên máy. Nhãn “ứng dụng soạn” do giao diện gắn, không viết trong câu.

## Kiểm

`npx tsx tests/thap-duc.test.ts` kiểm phần máy kiểm được. Máy chỉ biết câu căn cứ có thật, **không biết lời luận có hiểu đúng câu ấy không**; việc đó người soát làm, và người viết không tự soát phần của mình.
