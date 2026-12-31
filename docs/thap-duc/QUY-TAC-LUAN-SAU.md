# Quy tắc viết luận sâu

Bổ sung cho [QUY-TAC.md](QUY-TAC.md); mọi quy tắc về nguồn và lời văn ở đó vẫn áp dụng, trừ chỗ nói khác dưới đây. Kiểu dữ liệu: [luan-sau.ts](../../src/kinh/luan-sau.ts). Mẫu: quẻ 5 trong [luan-sau-01-16.ts](../../src/kinh/luan-sau-01-16.ts).

## Ba lớp phải tách nhau

| Lớp | Ở đâu | Được viết gì |
|---|---|---|
| Kinh, Thập Dực, Chu Hi | `viSao`, `hao`, `dung`, bốn đoạn `luan` | Chỉ điều nguồn có nói, hoặc điều suy thẳng ra từ câu ấy |
| Căn cứ | `can`, `nghia` | Câu chữ Hán và nghĩa của **đúng câu ấy**, không giảng thêm |
| Lời khuyên | `goiY` | Lời chủ quan của chủ ứng dụng, có thể tham khảo. Giao diện gắn nhãn này, câu không cần nhắc |

Bốn đoạn `luan` cũ có câu khuyên người đọc không có trong nguồn (vd quẻ 31: “Khi nghe ai nói, hãy khoan định sẵn câu trả lời”). Bỏ những câu ấy khỏi `luan`; ý nào hay thì đưa vào `goiY`. Lời răn mà nguồn có nói (vd Chu Hi: “戒占者…”) thì giữ. Sau khi bỏ, đoạn vẫn phải đủ 120 ký tự và đọc liền mạch.

## Từng phần

- **`viSao`** (220–620 ký tự): lời quẻ tốt, xấu, hay có điều kiện, vì sao. Nối lời quẻ với Thoán truyện, chú Chu Hi và hào làm chủ quẻ. Không kể lại `cotLoi`.
- **`hao`** (mỗi hào 130–480 ký tự): vì sao hào ấy được lời ấy. Dùng chỗ đứng của hào khi nguồn dùng tới: cứng hay mềm, đúng ngôi, ở giữa, có ứng, cưỡi lên hay kề bên. Nói rõ hình ảnh trong lời hào chỉ cái gì. Lời đoán có điều kiện thì nêu điều kiện. Tiểu tượng và Chu Hi nói khác nhau thì nói ra cả hai, theo Chu Hi. Phải nói thêm được điều gì so với câu giảng ở `viet.ts`, không diễn lại câu ấy bằng chữ khác.
- **`nghia`**: dịch từng câu trong `can` của bốn đoạn `luan`, đúng số và thứ tự. Cùng một câu chữ Hán trong một quẻ thì dùng đúng một câu dịch.
- **`goiY`** (80–320 ký tự): một câu hỏi hoặc một việc nhỏ để tự xét, bám vào điều riêng của quẻ này. Không lặp `song.ts`. Không bàn bệnh tật, tiền bạc, vận số.

## Để đáng tin

- Chu Hi ghi 未詳, hoặc nêu hai cách hiểu, thì nói thẳng như vậy.
- Nguồn không nói vì sao thì viết là không nói rõ. Không tự đặt lý do rồi viết như thể của Chu Hi.
- Viết “Chu Hi” chỉ khi câu chú thật có ý ấy. Viết “Tiểu tượng”, “Thoán truyện” cũng vậy.
- Chỗ đứng của hào phải đúng với bảng tính bằng máy đi kèm gói nguồn. Bảng chỉ để khỏi viết sai; bản thân nó không phải là căn cứ cho lời tốt xấu.
- Câu chú đọc không thông thì đừng dùng làm căn cứ, và báo lại.

## Kiểm

`QUE=1-16 npx tsx tests/luan-sau.test.ts` và `npx tsx tests/thap-duc.test.ts`. Máy không biết lời luận có hiểu đúng câu chữ Hán không; việc đó người soát làm.
