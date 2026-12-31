# Kinh Dịch 3D — Vũ trụ quan phương Đông

Mô phỏng 3D (Three.js + TypeScript + Vite) vũ trụ quan trong tài liệu **“Kinh Dịch từng phần”**: từ Thái cực đến cách lập và giải quẻ. Giao diện tiếng Việt, kéo chuột để xoay, cuộn để phóng to, phím ← → đổi chương.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # kiểm tra kiểu (tsc) rồi build ra dist/
npm test           # quy tắc Kinh Dịch (src/logic.ts), lịch pháp (src/calendar/) và lá số Tử Vi (src/calendar/tuvi.ts)
```

## Tám chương Kinh Dịch ↔ các mục của tài liệu

| # | Chương | Mục tài liệu | Có gì trong cảnh 3D |
|---|--------|--------------|---------------------|
| 1 | 太極 Thái cực | Mở đầu, 1 | Đĩa Thái cực, thiên hà hai nhánh âm–dương, ba lớp của Dịch |
| 2 | 生成 Sinh thành | 1 | Cây “một chia hai”: Thái cực → Lưỡng nghi → Tứ tượng → Bát quái → 64 quẻ (xếp vòng Phục Hy) |
| 3 | 八卦 Bát quái | 2, 3 | Tám quẻ đơn; chuyển mượt giữa **Tiên thiên**, **Hậu thiên** (có điểm sáng chạy theo 帝出乎震…) và **Lạc thư** (ma phương cộng 15) |
| 4 | 五行 Ngũ hành | 4 | Vòng ngũ hành / phương vị, tương sinh – tương khắc có dòng chảy, công cụ “xét hai quẻ” |
| 5 | 六十四卦 64 quẻ | 5, 7 | Một bộ 64 quẻ, năm cách xếp: bảng 8×8, vòng Phục Hy, 32 cặp Văn Vương, Bát cung (Kinh Phòng), Tiêu tức 12 quẻ tháng |
| 6 | 變化 Biến đổi | 6, 7 | Hào, vị trí, chính vị / trung / ứng / tỷ / thừa; các phép biến hào, thác, tổng, hỗ, giao |
| 7 | 占 Lập & giải quẻ | 8, 9 | Gieo thuần bằng 3 đồng xu (ngửa 3, sấp 2 → lão âm 6 / thiếu dương 7 / thiếu âm 8 / lão dương 9); quy trình giải 5 bước, quy tắc Chu Hi kèm **nguyên văn + dịch nghĩa** lời quẻ / lời hào cần đọc, quẻ thác–tổng–hỗ, nhật ký (localStorage) |
| 8 | 心法 Tâm pháp | 10 | Sáu điều tâm pháp, “buông quẻ”, sách nên đọc |

## Năm chương lịch pháp (mở rộng, theo đặc tả “Eastern Cosmology”)

| # | Chương | Nội dung | Tính toán thật |
|---|--------|----------|----------------|
| 9 | 干支 Can Chi | Ba vòng như thiên cầu nghi: 10 Can, 12 Chi, 60 Hoa giáp; chọn năm/tháng/ngày/giờ | Số học modulo, JDN; Ngũ hổ độn, Ngũ thử độn; Can–Chi phải cùng âm dương |
| 10 | 關係 Quan hệ | Mạng nút Địa chi / Thiên can / Ngũ hành; chọn 2–3 nút xem Sinh, Khắc, Hợp, Xung, Hình, Hại, Phá; mỗi loại một “ngữ pháp” hình ảnh | Cơ sở tri thức có cấu trúc (`relations.ts`): định nghĩa, quy tắc, ví dụ, diễn giải, nguồn, trường phái, loại chứng cứ. Không có trong CSDL thì báo là không có |
| 11 | 建除 Kiến Trừ | 12 trụ, vòng Chi quay để Chi tháng nằm dưới “Kiến”; hiện từng bước tính | `(chiNgày − chiTháng + 12) mod 12`, Chi tháng theo **tiết khí**; ngày đổi tháng lặp Trực |
| 12 | 節氣 Tiết khí | Mặt Trời, Trái Đất nghiêng 23,44° (có chiếu sáng ngày/đêm), 24 mốc kinh độ, bốn mùa | Kinh độ Mặt Trời bằng VSOP87 rút gọn + chương động + quang sai; ΔT Espenak–Meeus |
| 13 | 曆 Tra lịch | Lưới tháng 3D tô màu theo Trực, mỗi ô có kèm ngày âm lịch (mùng 1 ghi tháng) và dấu ✦ ngày Hoàng đạo; ngày, tuổi, việc định làm; giờ Hoàng đạo, tuổi xung ngày, Nhị thập bát tú, nạp âm ngày, ngày kỵ dân gian (Nguyệt kỵ, Tam nương, Dương công kỵ), hướng xuất hành (Hỷ thần, Tài thần), ngày lễ âm/dương lịch | Tách hai khối: **Tính toán lịch pháp** (kiểm chứng) và **Diễn giải truyền thống**; có mục dị bản |

> Hiện tại chương **Lịch** tạm được đặt đầu thanh điều hướng và là chương mở mặc định (thứ tự ở `src/chapters/list.ts`).

## Chương 14 — Tử Vi Đẩu Số (紫微斗數)

| # | Chương | Nội dung | Tính toán thật |
|---|--------|----------|----------------|
| 14 | 紫微 Tử Vi | Lá số 4×4 như lá số giấy (Nam ở trên): 12 cung đặt lên 12 Địa chi, 14 chính tinh, Lục cát/Lục sát, Lộc Tồn, Thiên Mã, Hồng Loan–Thiên Hỉ, 13 phụ tinh nhỏ (Hình, Riêu, Y, Khốc, Hư, Long, Phượng, Cô, Quả, Tam Thai, Bát Tọa, Ân Quang, Thiên Quý — ẩn mặc định, bật bằng ô chọn), Tứ hóa, Tuần–Triệt, vòng Trường Sinh, vòng Thái Tuế, vòng Bác Sĩ, Đại hạn, và **vận một năm** (Đại hạn đang đi, Tiểu hạn, Lưu Thái Tuế, Lưu Lộc–Kình–Đà, Lưu Tứ hóa; đánh dấu ĐH/TH/Lưu trên ô). Chạm một cung: đường vàng nối **tam phương tứ chính**; bảng bên cạnh liệt kê sao, Đại hạn, và từng bước tính | Lịch âm Việt Nam thiên văn (`lunar-vn.ts`) → Mệnh/Thân (tháng, giờ) → Can cung (Ngũ hổ độn) → Cục theo nạp âm → Tử Vi theo (Cục, ngày) → Thiên Phủ đối xứng qua trục Dần–Thân → các sao theo tháng/giờ/Can–Chi năm |

Mở thẳng một lá số: `/?b=1990-05-15&h=10&g=nam&p=quanloc#tuvi` (`b` ngày sinh dương, `h` giờ 0–23, `g` = `nam`/`nu`, `y` năm xem vận (âm lịch), `p` mã cung: `menh`, `huynhde`, `phuthe`, `tutuc`, `taibach`, `tatach`, `thiendi`, `nobo`, `quanloc`, `dientrach`, `phucduc`, `phumau`).

**Kiểm chứng** (`tests/tuvi.test.ts`, ~72 600 kiểm tra): bảng nạp âm 30 tên đối chiếu với công thức số độc lập; Tử Vi theo Cục đối chiếu bảng mùng 1 đã biết và công thức đóng của Thủy nhị cục; toàn bộ các cặp **chính tinh đồng cung kinh điển** (Tử Phủ Dần–Thân, Tử Tham Mão–Dậu, Vũ Tướng Dần–Thân, Nhật Nguyệt Sửu–Mùi, v.v. — 24 cặp) phải khớp đúng cả hai chiều trên mẫu lá số phủ đủ 12 vị trí Tử Vi; Mệnh–Thân, Đại hạn, Trường Sinh, Hỏa/Linh thuận–nghịch theo giới tính, Tuần/Triệt, hai vòng Thái Tuế–Bác Sĩ, các phụ tinh nhỏ, Tiểu hạn và Lưu niên, và 1 000+ lá số 1901–2099 dựng được. **Đối chiếu nguyên văn 《紫微斗數全書》** (Wikisource, quyển 1–3): năm bảng an Tử Vi theo Cục khớp 148/148 ô đọc được (2 ô còn lại là lỗi chép của bản Wikisource); khẩu quyết Lộc Tồn, Khôi–Việt, Mã, cung khởi Hỏa–Linh, Triệt, Tuần, Tiểu hạn, Trường Sinh, Mệnh chủ/Thân chủ, vòng Bác Sĩ, Tứ hóa đều thành test. **Đối chiếu Tử Vi Đẩu Số Tân Biên** (Thái Thứ Lang, bản quét): bảng lập Cục 60/60 ô và bảng an Tử Vi 150/150 ngày khớp; Tứ hóa (kể cả Nhâm Tả Phụ), Trường Sinh, Hỏa–Linh theo giờ, vòng Thái Tuế, Thiên Y, Cô–Quả, Quang–Quý khớp; lá số mẫu A ở phụ lục sách khớp đủ 43 sao, mẫu B khớp mọi sao đọc được. **Đối chiếu Tử Vi Nghiệm Lý Toàn Thư** (Thiên Lương, bản gõ): Tứ hóa khớp 38/40 ô, Khôi–Việt 10/10 Can; năm quan hệ ổn định giữa sao và cung chức ở cuối sách (Văn Xương theo tháng, Tả Phù theo giờ, Thiên Hình theo cung an Thân, Địa Không tháng chẵn, Long–Phượng–Mã–Cô–Quả theo vòng Thái Tuế) đúng trên mọi lá số hai năm 1990–1991. **Đối chiếu Tứ Hóa Phái** (Nguyễn Anh Vũ, bản quét): bảng lập Cục 60/60, bảng Tử Vi 150/150, Tứ hóa theo Khâm Thiên môn 40/40, 12 lá số in sẵn khớp Mệnh, Cục và chính tinh; sách đếm Hỏa–Linh thuận cả hai (khác app). Tập 2 của bộ sách: 14 chính tinh trên 42 hình khớp, Tứ hóa khớp 39/39 ô gặp được, Tuần Không khớp 60 năm. Bảng đối chiếu từng quy tắc, các chỗ app chọn khác nguồn, hai bảng độ sáng và danh sách việc cần hiệu đính ở [docs/tu-vi-doi-chieu.md](docs/tu-vi-doi-chieu.md).

**Giới hạn của chương Tử Vi:** (1) mới có một lá số mẫu in đủ 43 sao (mẫu A của Tân Biên); các lá của Tứ Hóa Phái (12 ở tập 1, 8 ở tập 2 có phụ tinh) chỉ in chính tinh và một phần phụ tinh. Giờ sinh luôn hiểu theo chuẩn UTC+7, không quy đổi giờ UTC+8 mà miền Nam từng dùng. (2) Tứ hóa, Thiên Khôi–Việt, Hỏa–Linh có dị bản giữa các sách; ứng dụng chọn một quy ước phổ biến và ghi dị bản trong mục "Dị bản & phần chưa có" của chương. Bảng Tứ hóa khớp 全書 ở 39/40 ô (khác ở Nhâm hóa Khoa: app dùng Tả Phụ, 全書 ghi Thiên Phủ). Cung khởi Hỏa–Linh khớp 全書, còn cách đếm theo giờ (Dương nam–Âm nữ: Hỏa thuận, Linh nghịch) khớp Tân Biên. App còn khác 全書 ở chiều vòng Trường Sinh (全書: nam thuận, nữ nghịch; Tân Biên như app) và tháng nhuận (全書: cả tháng tính sang tháng sau; Tân Biên không bàn). Khôi–Việt của Can Canh và giờ 23h–24h theo sách Việt (Tân Biên, Nghiệm Lý): Canh Khôi Ngọ – Việt Dần (全書: Sửu–Mùi), sinh 23h tính sang ngày âm hôm sau (phái Tý muộn: giữ ngày đó). Riêng chương Tứ trụ vẫn theo Tý muộn. Nghiệm Lý còn ghi Tứ hóa Can Canh khác (Đồng hóa Khoa, Âm hóa Kỵ); app giữ cách của 全書 và Tân Biên. (3) **Chưa có độ sáng chính tinh** (Miếu/Vượng/Đắc/Bình/Hãm) trên lá số: 全書 có hai bảng 7 mức khớp nhau trừ 2 ô (đã chép vào tài liệu đối chiếu), Tân Biên có bảng 5 mức khác ở một số ô (cũng đã chép); chưa chốt dùng bảng nào. Thiên Y, Cô Thần–Quả Tú, Ân Quang–Thiên Quý và 8/12 sao vòng Thái Tuế không có trong 全書 nhưng có trong Tân Biên, khớp app. Chưa có Lưu tháng/ngày, Phi hóa. (4) Ý nghĩa sao và cung là tóm lược truyền thống, không ghép thành lời đoán. Mỗi mục trong app kèm nguyên văn và vị trí trong sách (《紫微斗數全書》 cho 32 sao; Nguyễn Phát Lộc, *Tử Vi Tổng Hợp* cho 11 sao còn lại; 12 cung dẫn cả hai), lưu ở `src/calendar/tuvi-sources.ts`; đã lược các lời phán về thọ yểu, tù tội, trinh tiết.

**Độ chính xác và kiểm chứng** (`tests/calendar.test.ts`): sai lệch ≤ 0,6 phút so với 12 mốc phân/chí 2024–2026 (USNO/NASA); Lập xuân 2024 khớp lịch thiên văn trong 2 phút; kỳ sóc (Meeus ch. 49 đầy đủ) khớp ví dụ có lời giải của Meeus và 5 mốc trăng mới đã công bố trong ≤ 20 giây; âm lịch tính ở UTC+8 khớp `Intl` (ICU) 99,3% số ngày 1950–2060 và mọi chỗ lệch đều rơi vào sóc/trung khí cách nửa đêm ≤ 15 phút (ngưỡng độ chính xác của ICU); Can Chi ngày khớp các mốc đã biết (01/01/2000 Mậu Ngọ, 01/01/2024 Giáp Tý, Tết Giáp Thìn, Tết Ất Tỵ); tính chất “trùng trực” kiểm trên cả ba năm 2023–2025; các tập quy tắc độc lập tự kiểm chéo (Can hợp hóa = hành của Can tháng Thìn theo Ngũ hổ độn; Lục hại = chi bị chi hợp của đối phương xung; Tam hợp cùng số dư mod 4…).

**Giới hạn đã biết:** các quan hệ Hợp/Xung/Hình/Hại/Phá và danh mục “nên/kỵ” theo Trực đã có trích nguyên văn (xem [docs/doi-chieu-noi-dung.md](docs/doi-chieu-noi-dung.md)), nhưng trích từ bản điện tử chưa soát với bản in. Ngày/giờ Hoàng đạo dùng 12 vị thần trực theo khẩu quyết 「寅申需加子…」 (giờ Hoàng đạo khớp lịch Báo Hà Tĩnh, ngaydep.com và Báo Lâm Đồng ở 6 ngày lấy mẫu, phủ đủ 6 nhóm Chi ngày; giờ Tý 23h–1h của một ngày tính từ 23h đêm hôm trước); ngày lấy mốc là **tháng âm lịch** như lịch Việt thông dụng, còn Hiệp kỷ biện phương thư lấy tháng tiết khí. Hai cách cho vị thần khác nhau ở khoảng 1/4 số ngày (2024–2026: 265/1096 ngày, trong đó 177 ngày đổi tốt ↔ xấu) và chương lịch ghi cả hai. Tuổi xung ngày có ba lớp: danh sách 2–4 tuổi như lịch Việt thông dụng ghi (tuổi Chi đối xung hoặc Can xung Can ngày, chỉ giữ tuổi có nạp âm khắc nạp âm ngày; quy tắc suy từ dữ liệu, khớp ngaydep.com 10/10 ngày 16–25/12/2026), đủ 5 tuổi cùng Chi đối xung, và 2 tuổi thiên khắc địa xung. Hướng xuất hành và nạp âm cũng khớp 10/10 ngày đó. Nhị thập bát tú lấy mốc 16/12/2025 là Vĩ (xemlicham.com, hoàng lịch Trung Quốc) và được kiểm là luôn khớp thất diệu (tú Nhật vào Chủ nhật…); ngaydep.com lệch vòng này 4 ngày. Chưa có Sát chủ, Thọ tử vì các sách ghi quy tắc khác nhau. Chưa dẫn được sách cổ cho Tam nương, Tài thần, danh sách tuổi xung và cách xếp tú tốt/xấu; hành hóa của Lục hợp cũng vậy. Âm lịch được kiểm bằng mốc Tết 2020–2030, các tháng nhuận 2020/2023/2025/2028 và tính chất toàn dải 1901–2099, nhưng chưa so với lịch in chính thức của Việt Nam. So với thuật toán Hồ Ngọc Đức (bản phổ biến trên mạng), 1901–2099 khác 122 ngày trong 6 đợt (1944, 1967, 2054, 2062, 2072, 2077); mọi đợt đều là sóc rơi trong vòng 16 phút quanh nửa đêm giờ VN, nơi công thức gần đúng kia sai (có đợt cho ra “ngày 0”). Ngày có sóc sát nửa đêm (±20 phút) được ghi cảnh báo trong chương lịch. Phạm vi kiểm chứng thiên văn 1901–2099; trước 1968 Việt Nam từng có hai múi giờ khác nhau nên kết quả lịch sử có thể khác lịch in thời đó.

## Căn cứ hiển thị

Lời trình bày như kiến thức cổ đi kèm khối “Căn cứ (n)” (sách, vị trí, nguyên văn chữ Hán kèm nghĩa tiếng Việt); lời do ứng dụng soạn hoặc quy ước dân gian chưa dẫn được sách thì ghi rõ. Trích dẫn ở `src/sources.ts` (Tử Vi: `src/calendar/tuvi-sources.ts`); sửa trích dẫn thì phải dò lại nguồn. Nghĩa tiếng Việt ở `src/quote-vi.ts` là do ứng dụng dịch, chưa đối chiếu với bản dịch in; `tests/quote.test.ts` kiểm tra câu nào cũng có nghĩa. Nhãn và tiêu đề trên giao diện chỉ dùng tiếng Việt; chữ Hán còn lại ở nguyên văn và ghi chú về chữ chép sai. Kết quả soát, các thay đổi và phần còn thiếu: [docs/doi-chieu-noi-dung.md](docs/doi-chieu-noi-dung.md).

## Cấu trúc mã

```
src/
  data.ts          bảng dữ liệu chép từ tài liệu (quẻ đơn, bảng 64 quẻ, tiêu tức, tâm pháp…)
  sources.ts       trích dẫn và danh sách sách dẫn của 13 chương; cite.ts vẽ khối “Căn cứ”
  quote-vi.ts      nghĩa tiếng Việt của từng câu trích chữ Hán
  logic.ts         quy tắc thuần hàm: biến/thác/tổng/hỗ/giao, bát cung, ngũ hành, Mai Hoa, Chu Hi
  lunar.ts         đổi ngày dương → âm lịch (Intl)
  kinh/            lời Kinh 64 quẻ: han.ts (nguyên văn, sinh tự động), viet.ts (dịch nghĩa), song.ts (ứng dụng đời sống), index.ts (tra theo quy tắc Chu Hi)
                   thap-duc-han.ts (nguyên văn Thập Dực, sinh tự động), thap-duc.ts (dịch và luận: docs/thap-duc/QUY-TAC.md),
                   luan-sau.ts (vì sao, từng hào, nghĩa căn cứ, lời gợi ý: docs/thap-duc/QUY-TAC-LUAN-SAU.md),
                   luan-html.ts + luan-muc.ts (mục “Luận theo Thập Dực” ở chương 64 quẻ và giải quẻ, chỉ tải khi mở)
  calendar/        lịch pháp thuần hàm: jdn, astronomy (VSOP87), terms (24 tiết khí), sexagenary (Can Chi), officers (Kiến Trừ), relations (CSDL quan hệ), almanac; tuvi (an lá số Tử Vi) + tuvi-text (diễn giải)
  core/            Stage (renderer, bloom, camera), GlyphField (instancing), tiện ích
  chapters/        mỗi chương một lớp: cảnh 3D + panel thông tin. Tên tệp/mã chương dùng tiếng Anh kebab-case:
                   taiji, genesis, bagua, wuxing, hexagrams, transformations, divination, mindset, ganzhi, relations, officers, solar-terms, almanac, tuvi
                   (liên kết cũ như #taicuc, #lapque vẫn dùng được)
tests/logic.test.ts      kiểm chứng bảng 64 quẻ bằng chính quy tắc “二二相耦，非覆即變”, các ví dụ trong tài liệu
tests/calendar.test.ts   lịch pháp với dữ liệu tham chiếu độc lập
tests/kinh.test.ts       lời Kinh: đầu hào khớp bảng 64 quẻ, đủ lời cho 4 096 kết quả gieo
tests/luan-sau.test.ts   Luận sâu: đủ 64 quẻ, căn cứ có thật trong nguồn, nghĩa khớp số câu
tests/thap-duc.test.ts   Thập Dực: dịch đủ mục, căn cứ của lời luận có thật trong nguồn, chữ dùng chung được cho ba bản
tests/luan-html.test.ts   mục “Luận theo Thập Dực”: đủ đoạn cho 64 quẻ và 4 096 kết quả gieo
tests/quote.test.ts      câu trích chữ Hán nào cũng có nghĩa tiếng Việt, không thừa
tests/tuvi.test.ts       lá số Tử Vi: bảng đồng cung kinh điển, nạp âm, Cục, Mệnh/Thân, Đại hạn…
```

Ý tưởng kỹ thuật chính: mọi quẻ (từ 3 đến 126 ký tự trên màn hình) đều là **một `InstancedMesh`**; mỗi vạch gồm hai nửa, vạch dương khép lại, vạch âm tách ra — nên biến đổi dương ↔ âm là một chuyển động liền, và các bố cục khác nhau chỉ là các ánh xạ vị trí.

## Ghi chú

- Phương vị vẽ theo lối cổ: **Nam ở trên**, Bắc ở dưới, Đông bên trái, Tây bên phải.
- Âm lịch Việt Nam tính trực tiếp từ thiên văn theo UTC+7 (`src/calendar/lunar-vn.ts`: kỳ sóc Meeus ch. 49 đầy đủ + kinh độ Mặt Trời VSOP87, tháng 11 chứa Đông chí, tháng nhuận là tháng đầu không có trung khí). Không dùng `Intl` làm nguồn chính vì lịch Trung Quốc (UTC+8) lệch lịch Việt ~4% số ngày (đo 1950–2060).
- **Lời Kinh** (`src/kinh/`): nguyên văn lời quẻ, Đại tượng, 384 lời hào và 用九/用六 của 64 quẻ, sinh bằng `npx tsx scripts/fetch-zhouyi.ts` từ hai nguồn công khai — lời hào theo bản 《御纂周易折中》 Vũ Anh điện 1715 (yigua.art chép, soát với ảnh quét Harvard-Yenching), lời quẻ / Đại tượng / dấu câu theo Wikisource 《周易》; script in ra mọi chỗ hai nguồn khác chữ (56 lời hào, phần lớn là dị thể hoặc lỗi chép của Wikisource như 「君子德車」 → 「君子得輿」). `tests/kinh.test.ts` đối chiếu đầu hào (初九, 六二…) với bảng 64 quẻ của ứng dụng cho cả 384 vạch, và kiểm đủ lời cho mọi kết quả gieo (4 096 tổ hợp). **Dịch nghĩa, câu giảng và “ý chính” (`src/kinh/viet.ts`) do ứng dụng tự soạn**, lấy Chu Hi 《周易本義》 làm căn cứ (chỗ Bản nghĩa ghi 未詳 hoặc không giải thì theo Thập Dực). Hiệu đính hai vòng: vòng 1 thẩm định nghĩa; vòng 2 theo một chuẩn viết sẵn (bảng từ đoán, khuôn từng trường, mọi hào có câu giảng) — 4 biên tập viên + 2 người soát chéo độc lập, mọi chỗ sửa nghĩa phải trích nguyên văn chú Bản nghĩa và được dò máy với bản Tứ khố trên Wikisource (vòng này phát hiện vòng 1 đã trích chú từ trí nhớ sai ở ~10 chỗ). `tests/kinh.test.ts` giữ chuẩn: từ đoán dịch theo bảng, mọi hào có giảng, không còn cụm mơ hồ. Vòng soát thứ ba (12/2026) đối chiếu toàn bộ 386 lời giảng với chú Bản nghĩa từng hào, sửa 3 hào và thêm ghi chú cho 1 hào. Bảng đối chiếu đầy đủ ở [docs/doi-chieu-ban-nghia.md](docs/doi-chieu-ban-nghia.md). Chưa đối chiếu bản dịch in — giao diện ghi rõ điều này. **Ứng dụng vào đời sống** (`src/kinh/song.ts`): mỗi quẻ năm mục công việc / quan hệ / tự thân / nên làm / nên tránh, rút từ tượng quẻ và lời Kinh; test chặn lời đoán vận số, tiền bạc, y khoa và “nên làm” trùng nhau. Đây là mô phỏng cấu trúc và quy tắc, không phải lời tiên đoán.
- Tham số URL để mở thẳng một trạng thái (tiện kiểm thử): `/?m=hau#bagua`, `/?l=palace#hexagrams`, `/?l=6#genesis`, `/?v=9,7,8,6,7,8#divination`, và `dt=0.3` (tua nhanh hoạt ảnh).
