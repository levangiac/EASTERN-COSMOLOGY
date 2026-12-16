# Đối chiếu cách an lá số Tử Vi với 《紫微斗數全書》, *Tử Vi Đẩu Số Tân Biên* và *Tử Vi Nghiệm Lý Toàn Thư*

Soát ngày 16/12/2026. Cũng ngày này app đổi hai chỗ theo sách Việt: Khôi – Việt của Can Canh và giờ Tý 23h (mục 5.5, 5.6). Bổ sung cùng ngày bằng bản quét *Tử Vi Đẩu Số Tân Biên* của Vân Đằng Thái Thứ Lang (mục 9) và bản gõ *Tử Vi Nghiệm Lý Toàn Thư* của Thiên Lương (mục 10). Tài liệu này dùng để nghiên cứu và hiệu đính chương Tử Vi. Nó ghi lại từng quy tắc an sao mà app đang dùng, câu khẩu quyết tương ứng trong sách cổ, chỗ nào khớp, chỗ nào app chọn cách khác, và những gì còn thiếu nguồn.

Đối tượng soát:
- [src/calendar/tuvi.ts](../src/calendar/tuvi.ts): phần tính toán (an cung, Cục, sao, Tứ hóa, hạn).
- [src/calendar/tuvi-text.ts](../src/calendar/tuvi-text.ts): mục "Dị bản & phần chưa có" hiển thị trong app.
- [tests/tuvi.test.ts](../tests/tuvi.test.ts): kiểm thử. Từ đợt soát này có thêm hai khối kiểm theo nguyên văn 全書, xem mục 3.

---

## 1. Nguồn

| Nguồn | Dùng làm gì | Ghi chú |
|---|---|---|
| **紫微斗數全書**, quyển 1–3 trên Wikisource: `zh.wikisource.org/wiki/紫微斗數全書/卷二` (và `/卷一`, `/卷三`) | Nguồn chính: khẩu quyết an sao (quyển 2), bảng 起紫微 theo 5 Cục (quyển 2), hai bảng độ sáng (quyển 2 và 3) | Bản chép **chữ giản thể**, không ghi rõ chép từ bản khắc nào. Có lỗi chép, xem mục 6. Trích dẫn trong tài liệu này giữ nguyên chữ của Wikisource. |
| **紫微斗數** (續道藏, đề 陳摶), Wikisource: `zh.wikisource.org/wiki/紫微斗數` | Chỉ để tham khảo | Đây là **hệ sao khác** (天虛, 天貴, 天印, 天壽, 天庫, 天杖…, gần lối "thập bát phi tinh"), không có 14 chính tinh theo cách an của 全書. Không dùng để kiểm chéo, trừ hai câu trùng: 天刑 khởi 酉 thuận theo tháng, 天姚 khởi 丑 thuận theo tháng. |
| **Tử Vi Đẩu Số Tân Biên** (Vân Đằng Thái Thứ Lang; phần Lập thành – Luận đoán; Sài Gòn, Tín Đức Thư Xã). Bản quét 180 trang PDF, sách tr. 1–357 | Nguồn tiếng Việt chính: cách an sao, bảng lập Cục, bảng an Tử Vi, độ sáng 5 mức, sao phụ, 4 lá số mẫu ở phụ lục | Bản quét, một số trang xoay ngang và mờ. Kết quả ở mục 9. Số trang trong tài liệu này là số trang sách. |
| **Tử Vi Nghiệm Lý Toàn Thư** (Thiên Lương; bản hải ngoại 1985 do Lê Hồng Đức và Hội Nghiên Cứu Tử Vi Lý Số thực hiện). Bản gõ lại 2007 trên FlipHTML5, 186 trang | Kiểm chéo Tân Biên: Tứ hóa, Khôi – Việt, giờ Tý, Văn Tinh, Thiên Trù, các quan hệ ổn định giữa sao và cung chức | Tập bài luận, không có phần dạy an sao. Bản gõ, không phải bản quét. Kết quả ở mục 10. |
| Sách tiếng Việt khác (mục 8) | Kiểm chéo | Chưa có trong tay. *Tử Vi Tổng Hợp* (Nguyễn Phát Lộc) đã có ghi chép ở [docs/tu-vi-tong-hop/](tu-vi-tong-hop/), nhưng sách gần như không bàn cách an sao. |

---

## 2. Cách soát

1. Tải nguyên văn ba quyển 全書 (wikitext thô của Wikisource).
2. Đọc từng khẩu quyết ở quyển 2 (mục 安身命例 tới 安流祿流羊流陀訣), chép thành bảng chỉ số Địa chi, rồi so với hằng số và công thức trong `tuvi.ts`.
3. Viết script đọc **năm bảng 起紫微** (sơ đồ 12 cung ghi ngày âm, mỗi bảng 30 ngày) và so từng ngày với `tuViPosition()`.
4. Viết script đọc **lưới độ sáng** ở quyển 2 (12 hàng Địa chi × 7 mức) và so với các dòng 「紫微 廟丑未午 旺…」 ở quyển 3.

Hai script nằm ngoài repo, vì chúng cần mạng để tải nguồn. Kết quả của bước 2 và 3 đã được chép cứng vào `tests/tuvi.test.ts`, nên chạy `npm test` là kiểm lại được mà không cần mạng.

---

## 3. Kết quả tổng quát

- **Bảng an Tử Vi:** khớp **148/148** ô đọc được trong năm bảng 起紫微. Hai ô còn lại là lỗi chép của bản Wikisource, không phải chỗ lệch (mục 6).
- **Khẩu quyết an sao:** mọi sao mà 全書 có khẩu quyết đều khớp app về **cung khởi**. App khác 全書 ở **5 chỗ**, đều là chỗ app đã chọn theo cách khác (mục 5):
  1. Nhâm hóa Khoa.
  2. Chiều của vòng Trường Sinh.
  3. Tháng nhuận.
  4. Hỏa Tinh, Linh Tinh đếm theo giờ.
  5. Khôi – Việt của Can Canh (đổi theo sách Việt từ 16/12/2026).

  Ngoài ra app tính giờ Tý 23h sang ngày hôm sau (5.6). 全書 không bàn chỗ này.
- **Phần app có mà 全書 không có:** Thiên Y, Cô Thần – Quả Tú, Ân Quang – Thiên Quý, tám sao còn lại của vòng Thái Tuế, và cách đếm giờ của Hỏa – Linh. Các phần này vẫn cần một nguồn khác (mục 7.1).
- **Độ sáng:** 全書 có đủ bảng cho 14 chính tinh cùng Xương, Khúc, Kình, Đà, Hỏa, Linh, Lộc Tồn. Hai bảng trong cùng sách khớp nhau, chỉ khác 2 ô (mục 4.3). Tân Biên có bảng 5 mức riêng (phụ lục C). App **chưa** dùng bảng nào.
- **Tân Biên (mục 9):** khớp app ở gần như mọi quy tắc, và là nguồn in cho hầu hết những gì 全書 không có hoặc app chọn khác 全書: Nhâm hóa Khoa Tả Phụ, chiều Trường Sinh, Hỏa – Linh đếm theo giờ, Thiên Y, Cô – Quả, Quang – Quý, cả vòng Thái Tuế. Lá số mẫu A ở phụ lục khớp app ở **mọi sao đọc được**. Tân Biên từng khác app ở 2 chỗ: **Khôi – Việt của Can Canh** và **giờ Tý từ 23h**. App đã đổi theo Tân Biên ở cả hai chỗ (5.5, 5.6).
- **Nghiệm Lý (mục 10):** khớp Tân Biên ở **cả hai chỗ trên** (Canh Khôi Ngọ – Việt Dần; ngày mới bắt đầu từ giờ Tý). Tứ hóa khớp app 38/40 ô; khác ở Canh (sách ghi Đồng hóa Khoa, Âm hóa Kỵ). Sơ đồ Văn Tinh giải được ô Nhâm còn ngờ ở phụ lục D (Nhâm → Dần). Năm quan hệ ổn định giữa sao và cung chức ở cuối sách đều đúng trên mọi lá số của app và đã thành test.

Kiểm thử mới trong `tests/tuvi.test.ts`:
- Khối "Đối chiếu nguyên văn 《紫微斗數全書》": 148 ô bảng Tử Vi, cộng ví dụ 「正月初一…火局，酉宮起紫微」.
- Khối "Bảng an sao ↔ khẩu quyết": Lộc Tồn, Khôi – Việt, Thiên Mã, cung khởi Hỏa – Linh, Triệt, Tiểu hạn, Trường Sinh, Mệnh chủ, Thân chủ, vòng Bác Sĩ, ví dụ 流祿 năm 己丑, và Tứ hóa 40 ô.
- Ở Tứ hóa, những ô app cố ý khác 全書 được **khai báo** trong biến `DEVIATE`. Nếu ai sửa bảng Tứ hóa, test sẽ báo, và phải cập nhật cả tài liệu này.

---

## 4. Bảng đối chiếu từng quy tắc

Quy ước: **Khớp** = app cho cùng kết quả với câu trích. **Khác** = app chọn cách khác, có ghi ở mục 5. **Không có** = 全書 (quyển 1–3) không có khẩu quyết cho sao hay quy tắc này.

### 4.1 An cung, Cục, chính tinh

| Quy tắc | App ([tuvi.ts](../src/calendar/tuvi.ts)) | 全書 quyển 2 | Kết luận |
|---|---|---|---|
| An Mệnh, Thân | Dần + (tháng − 1), Mệnh lùi theo giờ, Thân tiến theo giờ | 「从寅上起正月，顺数至本生月止，又自人生月起子时逆至本生时安命，顺至本生时安身」 | Khớp |
| Tháng nhuận | Ngày 1–15 tính tháng đó; từ ngày 16 tính tháng sau | 「闰月正月生者要在二月内起安身命，凡有闰月具要依此为例」 | **Khác** (5.3) |
| Thứ tự 12 cung | Từ Mệnh đi nghịch | 「男女俱从逆转切忌莫顺去：一命宫、二兄弟、三妻妾…十二父母」 | Khớp |
| Can cung (Ngũ hổ độn) | `palaceStem` = Can tháng | 「甲己之岁起丙寅，乙庚之岁起戊寅…戊癸之岁起甲寅」 | Khớp |
| Cục theo nạp âm cung Mệnh | `NAP_AM`, `CUC` | 六十花甲子纳音歌, cùng ví dụ 「甲生人安命在寅…丙寅丁卯炉中火，却去火局」 | Khớp. Bản chép ghi 「甲戊乙亥」, phải là 甲戌 (lỗi chép) |
| An Tử Vi theo Cục và ngày | `tuViPosition` | Năm bài thơ 起紫微 và năm sơ đồ 30 ngày | **Khớp 148/148** (mục 4.2) |
| 14 chính tinh từ Tử Vi, Thiên Phủ | Cơ −1, Dương −3, Vũ −4, Đồng −5, Liêm −8; Phủ = 4 − Tử; Âm +1 … Phá +10 | 「紫微天机逆行旁，隔一阳武天同当，又隔二位廉贞地…天府太阴与贪狼，巨门天相及天梁，七杀空三破军位」 | Khớp |
| Đại hạn | Bắt đầu ở tuổi = số Cục, tại Mệnh; Dương nam – Âm nữ thuận | 「阳男阴女从命前一宫起顺行 是父母宫。阴男阳女从命后一宫起逆行 是兄弟宫」; tuổi khởi đầu theo các câu 「二岁行」「三岁起」「四岁花」… | **Chiều: khớp. Cung khởi: nhiều khả năng khác.** Câu này nói đại hạn khởi ở cung trước hoặc sau Mệnh (Phụ Mẫu khi thuận, Huynh Đệ khi nghịch). Tân Biên tr. 31 ghi đúng cách này là "cách thứ hai" và nói cách thông dụng là khởi tại Mệnh, như app (mục 9.2). Lần soát đầu đọc câu này là khớp; đã sửa |
| Tiểu hạn | Khởi Thìn, Tuất, Mùi, Sửu theo nhóm Chi; nam thuận, nữ nghịch | 「不论阴阳男俱顺数不论阴阳女俱逆数：寅午戌人起辰宫，申子辰人自戌宫，巳酉丑人起未宫，亥卯未人起丑宫」 | Khớp |
| Mệnh chủ, Thân chủ | `MENH_CHU`, `THAN_CHU` | 「贪狼子宫，巨门丑亥宫，禄存寅戌宫，文曲卯酉宫，廉真申辰宫，武曲巳未宫，破军午宫」; 「子午人火玲星，丑未人天相星…巳亥人天机星」 | Khớp |

### 4.2 Bảng an Tử Vi theo Cục (150 ô)

Đọc từ năm sơ đồ ở quyển 2. Ký tự thứ *d* là cung của Tử Vi khi sinh ngày *d*.

| Cục | Ngày 1 → 30 |
|---|---|
| 水二局 | 丑寅寅卯卯辰辰巳巳午午未未申申酉酉戌戌亥亥子子丑丑寅寅卯卯辰 |
| 木三局 | 辰丑寅巳**?**卯午卯辰未辰巳申巳午酉午未戌未申亥申酉子酉戌丑戌亥 |
| 金四局 | 亥辰丑寅子巳寅卯丑午卯辰寅未辰巳卯申巳午辰酉午未巳戌未申午**?** |
| 土五局 | 午亥辰丑寅未子巳寅卯申丑午卯辰酉寅未辰巳戌卯申巳午亥辰酉午未 |
| 火六局 | 酉午亥辰丑寅戌未子巳寅卯亥申丑午卯辰子酉寅未辰巳丑戌卯申巳午 |

- Hai dấu **?** là lỗi chép, giải thích ở mục 6. Theo công thức của app, hai ô đó là 木三局 ngày 5 → Dần và 金四局 ngày 30 → Hợi.
- Bảng này là nguồn in độc lập đầu tiên mà dự án đối chiếu được trọn cho phép an Tử Vi. Trước đây test chỉ có công thức đóng của Thủy nhị cục và các tính chất cấu trúc.

### 4.3 Phụ tinh

| Sao | App | 全書 quyển 2 | Kết luận |
|---|---|---|---|
| Văn Xương, Văn Khúc | Xương: Tuất lùi theo giờ; Khúc: Thìn tiến theo giờ | 「子时戌上起文昌，逆到生时…文曲数从辰上起，顺到生时」 | Khớp |
| Tả Phụ, Hữu Bật | Phụ: Thìn tiến theo tháng; Bật: Tuất lùi theo tháng | 「左辅正月起于辰，顺逢生月…右弼正月宫寻戌，逆至」 | Khớp |
| Thiên Khôi, Thiên Việt | Giáp Mậu: Sửu–Mùi; Ất Kỷ: Tý–Thân; Bính Đinh: Hợi–Dậu; Canh Tân: Ngọ–Dần; Nhâm Quý: Mão–Tỵ | 「甲戊庚牛羊，乙己鼠猴乡，六辛逢虎马，壬癸免蛇藏，丙丁猪狗位」 | Khớp 9/10 Can. **Khác ở Canh** (5.5): 全書 xếp Canh cùng Giáp Mậu, app theo Tân Biên và Nghiệm Lý xếp Canh cùng Tân (Ngọ–Dần). Chữ 狗 và 免 là lỗi chép (mục 6) |
| Lộc Tồn | `LOC_TON` | 「甲生禄存在寅宫，乙生在卯丙戊巳，丁己禄存停午方，庚禄居申辛禄酉，壬禄在亥癸禄子」 | Khớp |
| Kình Dương, Đà La | Lộc Tồn +1 và −1 | 「禄前擎羊后陀罗…假如癸禄在子，丑宫安擎羊，亥宫安陀罗」 | Khớp |
| Thiên Mã | `THIEN_MA` | 「寅午戍人马居申，申子辰人马居寅，巳酉丑人马居亥，亥卯未人马居巳」 | Khớp |
| Hỏa Tinh, Linh Tinh: cung khởi | `HOA_LINH_START` | 「寅午戌人丑卯方，申子辰人寅戌扬，巳酉丑人卯戌位，亥卯未人酉戌房」 | Khớp: sao đứng trước trong cặp là Hỏa |
| Hỏa Tinh, Linh Tinh: đếm theo giờ | Dương nam – Âm nữ: Hỏa thuận, Linh nghịch; ngược lại thì đổi chiều | Không có câu nào về giờ hay chiều | **Không có** trong 全書 (5.4); Tân Biên khớp app |
| Địa Kiếp, Địa Không | Hợi, Kiếp tiến theo giờ, Không lùi theo giờ | 「亥上起子顺安劫，逆向便是天空乡」 (全書 gọi là **天空**) | Khớp |
| Thiên Hình, Thiên Riêu | Hình: Dậu tiến theo tháng; Riêu: Sửu tiến theo tháng | 「天刑星从酉上起正月顺至本生月…天姚星从丑上起正月顺至本生月」 | Khớp, và trùng với 續道藏 |
| Tam Thai, Bát Tọa | Từ Tả Phụ tiến theo ngày; từ Hữu Bật lùi theo ngày | 「三台寻左辅将初一日加在左辅宫，顺数至本生日…八座寻右弼将初一加右弼宫逆数」 | Khớp |
| Thiên Khốc, Thiên Hư | Ngọ, Khốc lùi theo Chi năm, Hư tiến | 「天哭天虚起午宫。午宫起子两分踪。哭逆巳兮虚顺未」 | Khớp |
| Long Trì, Phượng Các | Thìn tiến theo Chi năm; Tuất lùi | 「龙池子顺辰，凤阁子戌逆」 | Khớp |
| Hồng Loan, Thiên Hỉ | Mão lùi theo Chi năm; Hỉ ở cung đối | 「卯上起子逆数之，数到当生太岁支…对宫天喜」 | Khớp |
| Triệt (截路空亡) | `TRIET` | 「甲己申酉宫，乙庚午未宫，丙辛辰巳宫，丁壬寅卯宫，戊癸子丑宫」 | Khớp |
| Tuần (旬中空亡) | Hai Chi trống của tuần chứa năm sinh | 「甲子旬中空戌亥，甲寅旬中空子丑…甲戌旬中空申酉」 | Khớp |
| Vòng Trường Sinh: cung khởi | Thủy, Thổ: Thân; Mộc: Hợi; Kim: Tỵ; Hỏa: Dần | 「火局命寅…木局命亥…水局命申…金局命巳…土局命申起长生」 | Khớp |
| Vòng Trường Sinh: chiều | Dương nam – Âm nữ thuận | 「男命顺数、女命逆数」 | **Khác** (5.2) |
| Vòng Bác Sĩ | Từ Lộc Tồn; Dương nam – Âm nữ thuận | 「博士力士青龙续，小耗将军及奏书，蜚廉喜神病符录，天耗伏兵至宫府…寻禄存星起，阳男阴女顺推轮，阴男阳女逆流行」 | Khớp (天耗 là Đại Hao, 宫府 là Quan Phủ) |
| Vòng Thái Tuế (12 sao) | Từ Chi năm đi thuận | Chỉ có 4 sao, dạng sao lưu niên: 「岁君前二是丧门，后二宫中吊客存，对照丧门安白虎，吊客对照安官府」 | Khớp cho 4 sao Tang Môn (+2), Điếu Khách (+10), Bạch Hổ (+8), Quan Phù (+4). Tám sao còn lại: **Không có** trong 全書; Tân Biên có đủ 12 sao, khớp app |
| Thiên Y | Cùng cung Thiên Riêu | Không có | Không có trong 全書; Tân Biên: cùng cung Riêu, khớp |
| Cô Thần, Quả Tú | `CO_QUA` | Không có khẩu quyết (chỉ có chữ 孤辰 trong lời luận) | Không có trong 全書; Tân Biên khớp |
| Ân Quang, Thiên Quý | Từ Xương, Khúc theo ngày, lùi 1 cung | Không có | Không có trong 全書; Tân Biên khớp (câu của Thiên Quý viết hơi mơ hồ, xem 9.2) |

### 4.4 Tứ hóa

全書: 「甲廉破武阳为伴，乙机梁紫月交侵，丙同机昌廉贞位，丁月同机巨门寻，戊贪月弼机为主，己武贪梁曲最平，庚日武阴同为首，辛巨阳曲昌至临，壬梁紫府武宿是，癸破巨阴贪狼停。如甲生人廉贞化禄、破军化权、武曲化科、太阳化忌是也，余仿此。」

| Can | 全書 (Lộc · Quyền · Khoa · Kỵ) | App | |
|---|---|---|---|
| Giáp | Liêm · Phá · Vũ · Dương | như 全書 | Khớp |
| Ất | Cơ · Lương · Tử · Âm | như 全書 | Khớp |
| Bính | Đồng · Cơ · Xương · Liêm | như 全書 | Khớp |
| Đinh | Âm · Đồng · Cơ · Cự | như 全書 | Khớp |
| Mậu | Tham · Âm · 弼 · Cơ | Hữu Bật hóa Khoa | Khớp (全書 chỉ ghi 弼) |
| Kỷ | Vũ · Tham · Lương · Khúc | như 全書 | Khớp |
| Canh | Dương · Vũ · **Âm** · **Đồng** | như 全書 | Khớp |
| Tân | Cự · Dương · Khúc · Xương | như 全書 | Khớp |
| Nhâm | Lương · Tử · **Phủ** · Vũ | **Tả Phụ** hóa Khoa | **Khác** (5.1); Tân Biên ghi Tả Phụ, như app |
| Quý | Phá · Cự · Âm · Tham | như 全書 | Khớp |

### 4.5 Lưu niên

| Quy tắc | 全書 | Kết luận |
|---|---|---|
| Lưu Lộc, Lưu Kình, Lưu Đà theo Can năm xem | 「假如己丑流年流禄在午、流羊在未、流陀在巳」 | Khớp (đã thành test cho năm 2009 Kỷ Sửu) |
| Lưu Thái Tuế, Lưu Tứ hóa | Không có câu riêng | Theo thông lệ, chưa có nguồn in |

---

## 5. Những chỗ app khác 全書

Mọi chỗ này đều đã hiện trong mục "Dị bản & phần chưa có" của app ([tuvi-text.ts](../src/calendar/tuvi-text.ts)). Người hiệu đính cần chốt từng chỗ: giữ cách hiện tại (kèm nguồn tiếng Việt), hay đổi theo 全書, hay cho người dùng chọn.

### 5.1 Nhâm hóa Khoa: Tả Phụ (app) hay Thiên Phủ (全書)
- 全書 ghi rõ 「壬梁紫府武」, tức Thiên Phủ hóa Khoa.
- App dùng Tả Phụ. Đây là cách của nhiều sách đời sau, và đi đôi với Mậu dùng Hữu Bật (hai sao phụ hóa Khoa ở hai Can dương đối nhau).
- **Tân Biên** (tr. 22) ghi 「Nhâm: Lương, Vi, Phụ, Vũ」, tức Tả Phụ hóa Khoa. Vậy app theo cách Việt Nam và đã có nguồn in.
- **Còn cần:** một sách Việt thứ hai để kiểm chéo, nếu muốn chắc hơn.
- **Nếu đổi:** sửa `TU_HOA[8][2]` thành `'thienphu'`, bỏ `'8.2'` khỏi `DEVIATE` trong test, rồi sửa mục 4.4 ở đây.
- Ngoài Nhâm, Can **Canh** cũng là chỗ tranh luận lớn trong sách Trung Hoa đời sau. Có ít nhất ba cách đọc câu Canh: 日武陰同, 日武同陰, 日武府同. App đang theo cách của 全書 (日武陰同).

### 5.2 Chiều vòng Trường Sinh
- 全書: 「男命顺数、女命逆数」, tức chỉ xét giới tính.
- App: Dương nam và Âm nữ đi thuận; Âm nam và Dương nữ đi nghịch. App làm vậy cho đồng bộ với chiều Đại hạn và vòng Bác Sĩ.
- Hai cách **cho kết quả khác nhau ở Âm nam và Dương nữ**, tức một nửa số lá số.
- **Tân Biên** ghi vòng Trường Sinh đi thuận cho Dương nam – Âm nữ, nghịch cho Âm nam – Dương nữ, đúng như app. Có nguồn in.

### 5.3 Tháng nhuận
- 全書: cả tháng nhuận tính sang tháng sau.
- App: chia đôi tháng, ngày 1–15 tính tháng đó, từ ngày 16 tính tháng sau. Đây là cách được nhắc nhiều trong sách Việt nhưng chưa có trích dẫn cụ thể.
- Ảnh hưởng: chỉ lá số sinh **ngày 1–15 của tháng nhuận** là cho kết quả khác nhau. Khi đó Mệnh, Thân và mọi sao an theo tháng (Phụ, Bật, Hình, Riêu, Y, và Tam Thai, Bát Tọa vốn an theo Phụ, Bật) dời đi một cung.
- App đã hiện cảnh báo trong "Các bước tính" cho trường hợp này.
- Tân Biên không bàn tháng nhuận, nên chỗ này **vẫn chưa có nguồn Việt**.

### 5.4 Hỏa Tinh, Linh Tinh: đếm theo giờ
- 全書 chỉ cho cặp cung khởi, không có câu nào nói đếm theo giờ hay chiều thuận nghịch.
- Cách của app (khởi theo Chi năm, đếm theo giờ, Dương nam – Âm nữ thì Hỏa thuận Linh nghịch) là cách phổ biến trong sách tiếng Việt. App mới đối chiếu cách này qua hai trang web.
- Dị bản đã ghi trong app: Đắc Lộc, Việt Viêm Tử, Nguyễn Mạnh Long.
- **Tân Biên** ghi đúng cách của app: khởi theo nhóm Chi năm, đếm đến giờ sinh, Dương nam – Âm nữ thì Hỏa thuận Linh nghịch, Âm nam – Dương nữ thì ngược lại. Có nguồn in.

### 5.5 Khôi – Việt của Can Canh (đổi ngày 16/12/2026)
- 全書: 「甲戊庚牛羊…六辛逢虎馬」, tức Canh cùng Giáp Mậu ở Sửu – Mùi. App từng theo cách này.
- **Tân Biên** và **Nghiệm Lý** cùng xếp Canh với Tân: Khôi ở Ngọ, Việt ở Dần (9.2, 10.2). Nghiệm Lý còn nhắc cách Sửu – Mùi là "có sách lại ghi" và tỏ ý khó hiểu.
- **Đã đổi:** `KHOI_VIET[6] = [6, 2]`. Test khối 全書 khai báo Can Canh là dị bản; hai khối Tân Biên và Nghiệm Lý nay so bằng nhau cả 10 Can. Cách của 全書 ghi trong mục dị bản của app.

### 5.6 Giờ Tý 23h–24h (đổi ngày 16/12/2026)
- 全書 không bàn. App từng theo phái "Tý muộn" (夜子時): sinh 23h–24h vẫn tính ngày âm của ngày đó.
- Ba sách Việt cùng theo cách đổi ngày. Tân Biên ghi "từ 23 giờ (ngày hôm trước) đến 1 giờ". Nghiệm Lý ghi "Tí là khởi điểm ngày hôm sau". Tử Vi Tổng Hợp ghi giờ Tý ban đêm "phải tính sang ngày mới".
- **Đã đổi:** khi `h = 23`, `tuvi()` lấy ngày âm của ngày dương hôm sau. Ngày âm, tháng, năm, Cục, Tử Vi và mọi sao theo ngày đều theo ngày đó. Phần "Các bước tính" và cảnh báo trong app ghi rõ việc này.
- **Test:** trên mọi ngày của hai năm 1990–1991, cả hai giới, lá số sinh 23h phải trùng hoàn toàn với lá số sinh 0h hôm sau. Có thêm ca đêm giao thừa 26/1/1990: sinh 22h còn năm Kỷ Tỵ, sinh 23h đã là mùng 1 Giêng Canh Ngọ.
- **Chỉ áp dụng cho Tử Vi.** Chương Tứ trụ (`almanac.ts`) vẫn theo Tý muộn: giữ trụ ngày, Can giờ lấy theo ngày hôm sau. Đây là cách thông dụng của Tử Bình và không thuộc phạm vi đợt đổi này.

---

## 6. Lỗi chép trong bản Wikisource

Mọi trích dẫn dưới đây phải soát lại với bản quét trước khi dùng làm căn cứ.

| Chỗ | Bản Wikisource | Nên đọc | Căn cứ |
|---|---|---|---|
| 安天魁天钺诀 | 丙丁猪**狗**位 | 丙丁猪**鸡**位 (Hợi–Dậu) | 狗 là Tuất. Nếu đọc là Tuất thì Khôi – Việt của Bính Đinh rơi vào Hợi – Tuất, hai cung liền nhau, trái với cách an Khôi – Việt ở mọi Can khác. Các sách đời sau thường ghi 豬雞; cần soát bản quét |
| 安天魁天钺诀 | 壬癸**免**蛇藏 | 壬癸**兔**蛇藏 | Tự dạng gần nhau |
| Sơ đồ 木三局, ô Dần | 初三、初**九** | 初三、初**五** | Ngày 9 đã có ở ô Thìn; ngày 5 bị thiếu |
| Sơ đồ 金四局, ô Hợi | chỉ có 初一 | 初一、**三十** | Ngày 30 không có ở ô nào |
| 纳音歌 | **甲戊**乙亥山头火 | 甲戌乙亥 | Can Chi phải cùng âm dương |
| 卷三 dòng độ sáng | 贪**狠** 庙辰戌丑未… | 贪狼 | Tự dạng gần nhau |

---

## 7. Danh sách việc cho người hiệu đính

### 7.1 Cần nguồn in (app đang dùng mà chưa có trích dẫn)
- [x] Thiên Y (cùng cung Thiên Riêu): Tân Biên.
- [x] Cô Thần, Quả Tú theo nhóm Chi năm: Tân Biên.
- [x] Ân Quang, Thiên Quý: Tân Biên. Riêng câu của Thiên Quý ("lùi lại một cung") có thể đọc hai cách; app dùng cách đối xứng với Ân Quang (9.2).
- [x] Tám sao còn lại của vòng Thái Tuế: Tân Biên.
- [x] Hỏa Tinh, Linh Tinh đếm theo giờ (5.4): Tân Biên.
- [ ] Ngày 1–15 của tháng nhuận (5.3): Tân Biên không bàn.
- [x] Âm dương thuận lý, nghịch lý: Tân Biên tr. 75, cùng định nghĩa với app.
- [ ] Lưu Tứ hóa: Tân Biên không có.

### 7.2 Cần chốt dị bản
- [x] Nhâm hóa Khoa (5.1): Tân Biên ghi Tả Phụ, như app. Canh (Nhật Vũ Âm Đồng) và Mậu (Hữu Bật) trong Tân Biên cũng như app.
- [x] Chiều vòng Trường Sinh (5.2): Tân Biên theo Dương nam – Âm nữ, như app.
- [x] **Khôi – Việt của Can Canh:** 全書 xếp vào Sửu – Mùi, Tân Biên và Nghiệm Lý xếp vào Ngọ – Dần. **Đã đổi theo sách Việt** (5.5).
- [x] **Giờ Tý từ 23h:** Tân Biên ghi "từ 23 giờ (ngày hôm trước) đến 1 giờ", nghĩa là sinh lúc 23h đã tính sang ngày hôm sau. Nghiệm Lý ghi "Tí là khởi điểm ngày hôm sau"; Tử Vi Tổng Hợp ghi giờ Tý ban đêm "phải tính sang ngày mới". **Đã đổi theo sách Việt**: sinh 23h tính sang ngày hôm sau (5.6).
- [x] Tứ hóa Can Canh: Nghiệm Lý ghi Nhật Vũ Đồng Âm, khác app, 全書 và Tân Biên (Nhật Vũ Âm Đồng). Giữ app, đã ghi vào mục dị bản (10.2).
- [ ] Đại hạn khởi tại Mệnh (app, Tân Biên cách 1) hay tại cung kế bên (全書, Tân Biên cách 2): app giữ cách thông dụng; có thể ghi thêm vào mục dị bản.

### 7.3 Độ sáng sao
Bảng ở phụ lục A có thể làm căn cứ cho tính năng Miếu, Vượng, Hãm. Trước khi đưa vào app cần chốt ba việc:
- [ ] Theo thang 7 mức của 全書 (廟 旺 得地 利益 平和 不得地 落陷), hay thang 5 mức của sách Việt (Miếu, Vượng, Đắc, Bình, Hãm). Nếu dùng thang 5 mức thì cần một quy tắc quy đổi có nguồn.
- [ ] Hai ô hai bảng trong 全書 khác nhau: Thiên Cơ ở Thìn (lưới ghi 利益, dòng quyển 3 ghi 旺) và Văn Khúc ở Dần (lưới ghi 平和, dòng quyển 3 ghi 陷).
- [x] Đối chiếu với bảng độ sáng trong một sách tiếng Việt: bảng Tân Biên chép ở phụ lục C.
- [ ] So từng ô bảng Tân Biên (5 mức) với bảng 全書 (7 mức) và chọn bảng cho app. Gợi ý: app ghi là "cách Việt Nam", nên dùng bảng Tân Biên, rồi ghi các ô lệch so với 全書 vào mục dị bản.

### 7.4 Ứng viên bổ sung: sao có khẩu quyết trong 全書 mà app chưa an

| Sao | Khẩu quyết (quyển 2) | Ghi chú |
|---|---|---|
| Thiên Thương, Thiên Sứ | 「天伤安在奴仆宫，天使安在疾厄宫」 | Cố định theo cung Nô Bộc và Tật Ách; dễ thêm |
| Thai Phụ (台辅) | 「由午宫起子顺数至本生时安之」 | Theo giờ |
| Phong Cáo (封诰) | 「由寅起宫子顺数至本生时安之」 | Theo giờ |
| Thiên Đức, Nguyệt Đức | 「天德星从酉上起子，顺数至流年太岁…月德星从子上起子，顺数至流年太岁」 | Theo năm (全書 ghi 流年太岁) |
| Giải Thần (解神) | 「解神从戌上起子，逆数至当生年太岁上」 | Theo Chi năm sinh |
| Đẩu Quân (斗君) | 「于流年太岁宫起正月逆至本生月，又从本生月起子顺数至本生时安斗君」 | Dùng cho lưu tháng |
| Phi thiên tam sát (奏书、将军、直符) | 「寅午戍年飞入亥卯未宫…」 | Sao lưu niên |
| Đồng hạn (童限) | 「一命二财三疾厄，四妻五福六官禄」 | Hạn tuổi nhỏ, trước Đại hạn đầu |
| Cung "nhàn" (落闲) | 「紫微在子辰亥为闲宫，贪狼在寅辰为闲宫…」 | Bổ sung cho độ sáng |

### 7.5 Đối chiếu trọn một lá số
- [x] Tân Biên có 4 lá số mẫu ở phụ lục. Kết quả ở 9.3: mẫu A khớp mọi sao đọc được.
- [ ] (Cũ) Tìm **một lá số in sẵn** (trong sách, có đủ ngày giờ sinh và toàn bộ sao) để so trọn với app. Ba quyển của 全書 trên Wikisource không có lá số mẫu: các sơ đồ sau năm bảng 起紫微 chỉ là 安天府图 và 殇使祸福紧慢图. Những bản in đầy đủ hơn của 全書 (nhiều quyển hơn) thường được nói là có phần lá số mẫu của người xưa. Đó là chỗ nên tìm trước, kế đến là các ví dụ trong sách tiếng Việt.

---

## 8. Tài liệu tham khảo để nghiên cứu tiếp

Mức tin cậy ghi theo những gì dự án **đã tự xem**. Sách chưa có trong tay thì chỉ ghi tên, không ghi năm hay nhà xuất bản, để tránh chép sai.

**Cổ thư (đã xem bản số hóa)**
- 《紫微斗數全書》, đề Hi Di Trần Đoàn (陳希夷) thuật; tương truyền La Hồng Tiên (羅洪先) đời Minh hiệu đính. Wikisource, ba quyển. Đã dùng trong tài liệu này.
- 《紫微斗數》 (續道藏, đề 陳摶). Wikisource. Là hệ sao khác, chỉ tham khảo.

**Cổ thư (chưa xem)**
- 《紫微斗數全集》: một bản biên tập khác đời Minh – Thanh. Nên tìm bản số hóa để kiểm chéo các chỗ ở mục 5 và 6, nhất là câu Khôi – Việt và câu Tứ hóa của Can Canh, Can Nhâm.

**Sách tiếng Trung hiện đại (chưa xem)**
- Vương Đình Chi (王亭之), các sách về Trung Châu phái (中州派紫微斗數). Hay được dẫn khi bàn về Tứ hóa của Mậu, Canh, Nhâm.
- Lục Bân Triệu (陸斌兆), 《紫微斗數講義》.

**Sách tiếng Việt (đã xem bản quét)**
- Vân Đằng Thái Thứ Lang, *Tử Vi Đẩu Số Tân Biên* (Lập thành – Luận đoán), Sài Gòn, Tín Đức Thư Xã. Đã dùng ở mục 9.
- Thiên Lương, *Tử Vi Nghiệm Lý Toàn Thư* (bản hải ngoại 1985; bản gõ 2007). Đã dùng ở mục 10. Sách đầu tay *Tử Vi Nghiệm Lý* (1974) chưa đối chiếu.
- Nguyễn Phát Lộc, *Tử Vi Tổng Hợp* (1974). Đã ghi chép ở [docs/tu-vi-tong-hop/](tu-vi-tong-hop/). Gần như không bàn cách an sao; chỉ dùng câu về giờ Tý (10.2).

**Sách tiếng Việt (chưa có trong tay; để kiểm chéo Tân Biên)**
- Song An Đỗ Văn Lưu, *Tử Vi Chỉ Nam*.
- Nguyễn Phát Lộc, *Tử Vi Hàm Số*.
- Các tác giả app đã nhắc qua trang web về dị bản Hỏa – Linh: Đắc Lộc, Việt Viêm Tử, Nguyễn Mạnh Long. Cần tìm đúng tên sách.

---

## 9. Đối chiếu với *Tử Vi Đẩu Số Tân Biên* (bản quét)

Sách của Vân Đằng Thái Thứ Lang, phần Lập thành – Luận đoán. Phần an sao nằm khoảng tr. 10–35, bảng độ sáng tr. 51–58, âm dương thuận lý tr. 75, bốn lá số mẫu ở phụ lục tr. 353–356. Bản quét không có trong repo. Những gì đọc được đã chép vào khối test `Đối chiếu Vân Đằng Thái Thứ Lang` trong [tests/tuvi.test.ts](../tests/tuvi.test.ts).

### 9.1 Những chỗ khớp app

| Phần | Kết luận |
|---|---|
| Bảng giờ, an Mệnh – Thân, thứ tự 12 cung | Khớp, kể cả giờ Tý từ 23h sau khi app đổi (5.6) |
| Cung an Thân | Sách: Thân chỉ ở Mệnh, Phúc Đức, Quan Lộc, Thiên Di, Tài Bạch, Phu Thê. Đã thành test trên mọi lá số của năm 1990 |
| Bảng lập Cục (5 cặp Can × 12 cung) | Khớp **60/60** ô. Đã thành test |
| Bảng an Tử Vi theo 5 Cục | Khớp **150/150** ngày, kể cả hai ô bản Wikisource của 全書 chép hỏng (Mộc tam cục mùng 5 → Dần, Kim tứ cục ngày 30 → Hợi). Như vậy hai ô "?" ở mục 4.2 đã có nguồn in |
| 14 chính tinh, Thiên Phủ | Khớp |
| Vòng Thái Tuế 12 sao | Khớp. Đây là nguồn in cho 8 sao mà 全書 không có |
| Lộc Tồn, Kình, Đà, vòng Bác Sĩ | Khớp. Sách gọi sao cuối vòng Bác Sĩ là "Quan-phù", app gọi "Quan Phủ" |
| Vòng Trường Sinh | Cung khởi và chiều (Dương nam – Âm nữ thuận) khớp app, khác 全書 (5.2) |
| Địa Kiếp, Địa Không | Khớp |
| Hỏa Tinh, Linh Tinh | Cung khởi và cách đếm theo giờ khớp app (5.4) |
| Tả Phụ, Hữu Bật, Văn Xương, Văn Khúc, Long Trì, Phượng Các, Thiên Khốc, Thiên Hư, Tam Thai, Bát Tọa, Ân Quang, Thiên Quý | Khớp. Sách ghi "Thiên Hư bao giờ cũng đồng cung với Tuế Phá": đã thành test |
| Thiên Hình, Thiên Riêu, Thiên Y | Khớp. Thiên Y cùng cung Riêu: đã thành test |
| Hồng Loan, Thiên Hỉ, Cô Thần, Quả Tú, Thiên Mã | Khớp |
| Tuần, Triệt (bảng) | Khớp |
| Đại hạn (cách 1), Tiểu hạn | Khớp |
| Âm dương thuận lý (tr. 75) | Cùng định nghĩa với app |
| Tứ hóa (tr. 22) | Khớp 39 ô đọc được, **kể cả Nhâm hóa Khoa = Tả Phụ** (khác 全書). Ô Tân hóa Quyền mờ trên bản quét; nhiều khả năng là Thái Dương như app, nhưng test bỏ qua ô này |
| Lưu Lộc, Lưu Kình, Lưu Đà, Lưu Thái Tuế | Khớp |

### 9.2 Những chỗ khác app hoặc cần ghi chú

| Chỗ | Tân Biên | App | Đề xuất |
|---|---|---|---|
| **Khôi – Việt, Can Canh** | Canh xếp cùng Tân: Khôi Ngọ, Việt Dần | Trước đây theo 全書: Canh cùng Giáp Mậu, Sửu – Mùi | **Đã đổi theo Tân Biên** (5.5) |
| **Giờ Tý từ 23h** | "Từ 23 giờ (ngày hôm trước) đến 1 giờ: Tý", nghĩa là ai sinh 23h–24h thì tính sang ngày hôm sau | Trước đây theo Tý muộn: 23h–24h vẫn tính ngày đó | **Đã đổi theo Tân Biên** (5.6) |
| Đại hạn | Ghi hai cách. Cách 1: số Cục đặt tại Mệnh. Cách 2: đặt tại Phụ Mẫu (thuận) hoặc Huynh Đệ (nghịch). Sách nói cách 1 thông dụng | Cách 1 | Giữ. Có thể thêm cách 2 vào mục dị bản, kèm nguồn 全書 (sửa ở mục 4.1) |
| Ví dụ Triệt | Ví dụ ghi "Canh Ngọ → Thân Dậu", trái với chính bảng của sách (Ất, Canh → Ngọ – Mùi; Giáp, Kỷ → Thân – Dậu) | Theo bảng | Lỗi in trong ví dụ. Bảng khớp cả 全書 lẫn app |
| Thiên Quý | Câu chữ "lùi lại một cung" có thể đọc theo hai cách | Cách đối xứng với Ân Quang | Ghi chú, chưa cần đổi |
| Tên sao | "Quan-phù" (vòng Bác Sĩ) | Quan Phủ | Theo 全書 (官府) thì app đúng; chỉ cần ghi chú |
| Tháng nhuận, Lưu Tứ hóa | Không bàn | | Vẫn chưa có nguồn Việt |

### 9.3 Bốn lá số mẫu ở phụ lục

Dựng lại bằng `tuvi()` (ngày dương tìm từ ngày âm trong sách), rồi so với sao in trên từng cung.

| Mẫu | Sách ghi | Ngày dương | Kết quả |
|---|---|---|---|
| A | Nữ, Giáp Thìn, 10/9 âm, giờ Ngọ | 18/10/1904 | Mộc tam cục, Mệnh = Thân tại Thìn, Đại hạn 3–12 rồi đi nghịch. **Mọi sao đọc được trên 12 cung khớp app**: 14 chính tinh, Tứ hóa và 29 sao phụ, tức đủ cả 43 sao app an. Vòng Trường Sinh, Thái Tuế, Bác Sĩ khớp ở những ô đọc được. Đã thành test (so bằng nhau từng cung) |
| B | Nam, Tân Mùi, 30/11 âm, giờ Dần | 7/1/1932 | Mộc tam cục, Mệnh Tuất (Cơ, Lương), Thân Dần (Quan Lộc). Mọi sao đọc được ở 9 cung có trong cung tương ứng của app. Đã thành test (sao của sách là tập con) |
| C | Nam, Quý Sửu, 23/9 âm, giờ Dần | 22/10/1913 | Mộc tam cục, Mệnh Thân (Tử Vi, Thiên Phủ), khớp. Chưa so từng cung vì bản quét mờ |
| D | Nam, Tân Mão, 6/6 âm, giờ Mão | 11/7/1891 | Thủy nhị cục, Mệnh Thìn (Tử Vi, Thiên Tướng), Thân Tuất ở Thiên Di (Phá Quân, Kình Dương), khớp. Năm 1891 nằm ngoài khoảng lịch âm 1901–2099 mà app đã kiểm, nên không đưa vào test |

Ba mẫu A, B, C đều sinh 1–22h, và không mẫu nào là Can Canh, nên hai chỗ app đổi ngày 16/12/2026 (5.5, 5.6) không làm đổi kết quả so mẫu.

### 9.4 Sao phụ có trong Tân Biên mà app chưa an

Đây là danh sách ứng viên. Phụ lục D có bảng an chi tiết.
- Theo Lộc Tồn: Quốc Ấn, Đường Phù.
- Theo tháng: Thiên Giải, Địa Giải. Giải Thần đồng cung Phượng Các.
- Theo Văn Khúc: Thai Phụ, Phong Cáo. Hai sao này khớp 全書 nếu tính theo giờ.
- Theo Mệnh, Thân và Chi năm: Thiên Tài, Thiên Thọ.
- Cố định: Thiên Thương (Nô Bộc), Thiên Sứ (Tật Ách), Thiên La (Thìn), Địa Võng (Tuất).
- Theo Chi năm: Thiên Đức, Nguyệt Đức, Đào Hoa, Phá Toái, Kiếp Sát, Hoa Cái, Thiên Không.
- Theo Can năm: Thiên Quan, Thiên Phúc, Lưu Hà, Thiên Trù, Văn Tinh.
- Dùng cho hạn: Đẩu Quân, Lưu Đại hạn, lưu nguyệt (3 cách), lưu nhật, lưu thời, Lưu Tang Môn, Lưu Bạch Hổ, Lưu Khốc, Lưu Hư, Lưu Thiên Mã.

---

## 10. Đối chiếu với *Tử Vi Nghiệm Lý Toàn Thư* (Thiên Lương)

Sách của Thiên Lương (Lê Quang Khải, 1910–1984). Bản dùng ở đây là bản hải ngoại: con trai tác giả là Lê Hồng Đức và Hội Nghiên Cứu Tử Vi Lý Số (California) gom bài của cụ, in năm 1985. Bản đọc được là **bản gõ lại** năm 2007 của các hội viên diễn đàn, đăng trên FlipHTML5 (186 trang, sách tr. 1–234), đã OCR. Đây không phải bản quét của sách in, nên có thể có lỗi gõ. Số trang trong mục này theo mục lục của sách (số in xen trong thân bài), không theo số trang ở chân trang của bản gõ.

Sách là tập bài luận về ý nghĩa sao, không có phần dạy an sao. Tuy vậy nhiều bài có bảng an sao hoặc khẳng định về vị trí sao, đủ để đối chiếu. Phần cuối sách (tr. 228–234) là bài của Lê Hồng Đức, có mấy "quan hệ ổn định" giữa sao và cung chức; các quan hệ này kiểm được trên mọi lá số. Những gì đọc được đã thành khối test `Đối chiếu Thiên Lương` trong [tests/tuvi.test.ts](../tests/tuvi.test.ts).

### 10.1 Những chỗ khớp app

| Phần | Sách (trang) | Kết luận |
|---|---|---|
| Tứ hóa | Bảng ở tr. 201–202 | Khớp **38/40** ô, kể cả Nhâm hóa Khoa = Tả Phụ (「Lương Vi Phụ Vũ」) và Mậu hóa Khoa = Hữu Bật. Hai ô khác là Canh (10.2). Đã thành test |
| Khôi – Việt | Tr. 71–73 và 205–206 | Khớp **10/10** Can sau khi app đổi Can Canh (5.5). Đã thành test |
| Vòng Trường Sinh: cung khởi | Tr. 179 | Thủy Thân, Mộc Hợi, Kim Tỵ, Hỏa Dần; Thổ "được cho đứng chung với Thủy" (Thân). Khớp app |
| Vòng Trường Sinh, Đại hạn: chiều | Tr. 179 và 208 | Dương nam – Âm nữ đi thuận. Khớp app |
| Tiểu hạn | Tr. 208 | "Với tiểu hạn chỉ nói nam đi thuận nữ đi nghịch", tức cách của app. Tác giả nghi cách này, xem 10.2 |
| Lộc Tồn | Sơ đồ tr. 38 | Khớp `LOC_TON` |
| Cô Thần, Quả Tú | Tr. 22–23 | "Không bao giờ góp mặt chung với Thái Tuế", nghĩa là không rơi vào tam hợp Thái Tuế – Quan Phù – Bạch Hổ. Đúng với `CO_QUA` trên mọi lá số. Ví dụ Đinh Mão (Cô Thần nhập Mệnh ở Tỵ) khớp app. Đã thành test |
| Long Trì, Phượng Các | Tr. 211, 233 | "Tuổi Dương chỉ có 1 Long trong tam hợp Thái Tuế, tuổi âm đủ cả Long Phượng". Đúng trên mọi lá số của app. Đã thành test |
| Thiên Mã | Tr. 207, 211 | "Chỉ có tam hợp Tuế Phá – Tang Môn – Điếu Khách bất cứ tuổi nào đều có Mã". Đúng trên mọi lá số. Đã thành test |
| Thiên Không | Tr. 30–31 | "Có một vị trí nhất định liền sau Thái Tuế", tức Thái Tuế + 1, như Tân Biên (phụ lục D). App chưa an |
| Thiên Thương, Thiên Sứ | Tr. 63–64 | Thương ở Nô Bộc, Sứ ở Tật Ách, như Tân Biên và 全書. App chưa an |
| Thiên La, Địa Võng | Tr. 34 | Thìn và Tuất, như Tân Biên. App chưa an |
| Quốc Ấn, Đường Phù | Tr. 27 | "Quốc Ấn đứng cung thứ 9 đi xuôi sau Lộc Tồn… Đường Phù đứng cung thứ 8 từ Lộc Tồn đi ngược lại", tức Lộc Tồn + 8 và − 7, như Tân Biên. App chưa an |
| Thiên Trù | Tr. 39 | Giáp Tỵ, Ất Ngọ, Bính Tý, Đinh Tỵ, Mậu Ngọ, Kỷ Thân, Canh Dần, Tân Ngọ, Nhâm Dậu, Quý Tuất: khớp **10/10** bảng Tân Biên (phụ lục D). App chưa an |
| Văn Tinh (Lưu niên văn tinh) | Sơ đồ tr. 38 | Giáp Tỵ, Ất Ngọ, Bính Mậu Thân, Đinh Kỷ Dậu, Canh Hợi, Tân Tý, **Nhâm Dần**, Quý Mão. Khớp Tân Biên ở 9 Can, và giải được ô Nhâm còn ngờ (10.3). App chưa an |
| Đẩu Quân | Tr. 23, 32–33 | "Lấy Thái Tuế làm đích tính nghịch theo tháng, thuận theo giờ", như Tân Biên. Ví dụ Mậu Ngọ 9/4 giờ Mùi: tính theo cách này thì Đẩu Quân ở Tuất, đúng là cung Mệnh mà sách nói "Đẩu Quân độc thủ". App chưa an |
| Thiên Hỉ, Hồng Loan | Tr. 210 | Hỉ đối diện Hồng Loan. Khớp |
| Ngày âm của tiểu sử tác giả | Tr. 4 | 12/7/1910 "nhằm ngày 06 tháng 06" (Canh Tuất): lịch âm của app khớp. Ngày mất in là "17/09/1985 (nhằm ngày 22-08 Giáp Tý)"; 22/8 Giáp Tý là 17/9/1984, và lời giới thiệu nói sách ra "vào dịp giỗ đầu cụ" năm 1985, nên chữ 1985 là lỗi in. Đã thành test |

**Quan hệ ổn định (tr. 228–234, Lê Hồng Đức).** Mỗi câu dưới đây là một hệ quả của công thức an sao, nhưng được phát biểu theo cung chức chứ không theo Địa chi. Vì thế chúng kiểm được công thức của app theo một cách độc lập. Test chạy trên mọi lá số (cách 3 ngày, đủ 12 giờ) của hai năm 1990–1991, và tất cả đều đúng:

| Câu của sách | Kiểm |
|---|---|
| Văn Xương theo tháng sinh luôn ở một cung chức cố định: tháng Giêng Tài Bạch, tháng 2 Tật Ách, tháng 3 Thiên Di, … tháng 9 Mệnh, … tháng Chạp Tử Tức | Đúng 12/12 tháng |
| Tả Phụ theo giờ sinh luôn ở một cung chức cố định: giờ Tý Phúc Đức, Sửu Điền Trạch, Dần Quan Lộc, … Tuất Mệnh, Hợi Phụ Mẫu | Đúng 12/12 giờ |
| Văn Khúc, Hữu Bật "tán ở Thìn Tuất, tụ ở Sửu Mùi" với Xương, Phụ | Đã có test riêng: tổng chỉ số ≡ 2 (mod 12) |
| Thiên Hình gắn với cung an Thân: Thân cư Mệnh thì Hình ở Ách hoặc Phụ Mẫu; cư Quan → Tử hoặc Điền; cư Tài → Bào hoặc Nô; cư Di → Phối hoặc Quan; cư Phúc → Tài hoặc Phúc | Đúng. Riêng câu ví dụ "giờ Tý thì Thiên Hình ở Phụ Mẫu, giờ Ngọ thì ở Ách" (tr. 230) đảo hai giờ: theo công thức thì giờ Tý ở Ách, giờ Ngọ ở Phụ Mẫu, và chính sách ở tr. 233 cũng ghi "sinh giờ Tý thì cung Ách có Thiên Hình, sinh giờ Tỵ thì Mệnh có Thiên Hình". Test theo câu tr. 233 cùng hai ví dụ giờ Sửu, giờ Mùi |
| "Sinh vào các tháng âm thì Không Kiếp (nhất là Địa Không) luôn bám trụ ở Mệnh – Quan – Tài và Phúc – Di – Phối" (tr. 227) | Đúng với Địa Không ở mọi tháng chẵn |

Hai lá số ví dụ trong bài Cô Thần Quả Tú cũng đã thành test. Sách không ghi năm dương, nên test lấy năm trong khoảng lịch đã kiểm (1987 cho Đinh Mão, 1978 cho Mậu Ngọ). Phần được so chỉ phụ thuộc Can Chi năm và ngày giờ âm, nên năm nào trong vòng 60 năm cũng cho cùng kết quả:
- Đinh Mão, 11/5 âm, giờ Sửu: Mệnh ở Tỵ, có Cô Thần, ở vị trí Tang Môn; Thân ở vị trí Quan Phù.
- Mậu Ngọ, 9/4 âm, giờ Mùi: Hỏa mệnh, Mệnh vô chính diệu ở vị trí Quan Phù; Thân ở Tuế Phá.

### 10.2 Những chỗ khác app hoặc cần ghi chú

| Chỗ | Thiên Lương | App | Đề xuất |
|---|---|---|---|
| **Khôi – Việt, Can Canh** | "Sáu tuổi Canh Tân có Khôi ở Ngọ, Việt ở Dần" (tr. 205), như Tân Biên. Sách ghi tiếp: "Có sách lại ghi: Giáp Mậu Canh cùng ở Sửu Mùi… Thật là vạn nan khó hiểu" | Trước đây theo 全書: Canh cùng Giáp Mậu, Sửu – Mùi | Hai sách tiếng Việt (Tân Biên, Nghiệm Lý) cùng xếp Canh vào Ngọ – Dần. **App đã đổi theo** (5.5) |
| **Tứ hóa, Can Canh** | Lộc Nhật, Quyền Vũ, **Khoa Đồng, Kỵ Âm** (tr. 201, và "Canh: Nhật Vũ Đồng Âm" ở tr. 205). Sách ghi tiếp: "Lại có thuyết… Nhật (Lộc) Vũ (Quyền) Âm (Khoa) Đồng (Kỵ)" và bác thuyết này | Nhật Vũ **Âm Đồng**, như 全書 và Tân Biên | Giữ app (hai nguồn chống một). Ghi vào mục dị bản. Test khai báo hai ô này là chỗ lệch đã biết |
| **Giờ Tý 23h–24h** | "Riêng ngày chỉ sợ thời gian giữa Hợi và Tí vì Hợi thuộc ngày hôm trước, Tí là khởi điểm ngày hôm sau" (tr. 100) | Trước đây theo Tý muộn: 23h–24h vẫn tính ngày đó | Câu này nói ngày mới bắt đầu từ giờ Tý, tức đổi ngày lúc 23h, như Tân Biên. *Tử Vi Tổng Hợp* (Nguyễn Phát Lộc) cũng ghi "sinh giờ Tý, Sửu, Dần ban đêm phải tính sang ngày mới", tuy không nói rõ mốc 23h. Ba sách Việt cùng một phía; **app đã đổi theo** (5.6) |
| Tiểu hạn: chiều | Tác giả đề nghị riêng: Âm nam đi nghịch, Âm nữ đi thuận (tức theo âm dương như Đại hạn), dẫn hai lá số Phan Bội Châu và Đoàn Thị Điểm (tr. 208–209) | Nam thuận, nữ nghịch (全書, Tân Biên) | Không đổi. Chỉ là kiến giải của một tác giả, sách tự ghi là cổ thư nói nam thuận nữ nghịch. Có thể ghi vào mục dị bản |
| Trường Sinh của Thổ ngũ cục | Tác giả đề nghị riêng: khởi ở Ngọ thay vì Thân (tr. 179–181), có dẫn lá số Lưu Bang, Hàn Tín, và để ngỏ "nên an ở đâu cho trúng vị trí?" | Thân | Không đổi. Kiến giải riêng, chính tác giả cũng chưa kết luận |
| Khôi – Việt theo ngũ hành | Bài tr. 205–206 đề nghị một cách xếp khác lấy Thìn Tuất làm ranh (Canh Tân, Giáp Ất có Việt ở Tý…); bản gõ và sơ đồ ở đây rối, không đọc chắc | Không áp dụng | Bỏ qua. Bài này là "thỉnh ý quý vị cao học", không phải quy tắc |
| Giờ sinh theo mùa | Giờ của số "theo thời tiết": mùa hạ từ giờ Dần đến giờ Mùi có thể dài hơn 13 giờ đồng hồ (tr. 101) | Giờ đều nhau, 2 tiếng một giờ | Ghi chú. App không dùng giờ theo mùa; sách cũng không cho cách tính cụ thể |

### 10.3 Giải được ô Văn Tinh của Can Nhâm

Phụ lục D ghi Văn Tinh của Nhâm đọc trên bản quét Tân Biên là Dậu, có dấu hỏi. Sơ đồ ở tr. 38 của Nghiệm Lý đặt **Nhâm ở Dần**. Lời văn ngay trên sơ đồ cũng xác nhận theo hai cách độc lập:
- "Tuổi Kỷ và Nhâm luôn luôn có Triệt cắt xén". Triệt của Kỷ là Thân – Dậu, của Nhâm là Dần – Mão. Vậy Văn Tinh của Nhâm phải ở Dần hoặc Mão.
- "6 chỗ của Bính Đinh Mậu Kỷ Nhâm Quý được hợp thức hóa âm dương". Nhâm là Can dương nên Văn Tinh phải ở cung dương, tức Dần chứ không phải Mão hay Dậu.

Ở sơ đồ, Dậu đã là chỗ của Đinh và Kỷ. Vậy chữ "Dậu" đọc trên bản quét Tân Biên nhiều khả năng là đọc nhầm. Khi lập trình Văn Tinh nên dùng **Nhâm → Dần**.

### 10.4 Những gì sách không giúp được
- Tháng nhuận, Lưu Tứ hóa, Thiên Y, Ân Quang – Thiên Quý, Tam Thai – Bát Tọa: sách không bàn cách an.
- Độ sáng chính tinh: sách chỉ nhắc rời rạc trong lời luận ("Thái Âm ở Thìn" là xấu…), không có bảng.
- Các lá số ví dụ khác (Tương Phổ, Quang Trung, Lưu Bang, Phan Bội Châu…) sinh trước 1901, ngoài khoảng lịch âm app đã kiểm. Phần lớn chỉ ghi Mệnh, Thân và vài sao, nên chưa đưa vào test.

---

## Phụ lục A. Độ sáng sao theo 《紫微斗數全書》

Lấy từ lưới ở quyển 2: 12 hàng 子 → 亥, 7 cột 庙 · 旺 · 得地 · 利益 · 平和 · 不得地 · 落陷. Bảng được kiểm với dòng từng sao ở quyển 3, ví dụ 「紫微 庙丑未午 旺寅申卯酉巳亥 平子 无陷」.

- Quyển 3 ghi 地 (= 得地), 利 (= 利益), 平 (= 平和), 陷 (= 落陷).
- Ô in đậm là chỗ hai bảng khác nhau, ghi theo dạng "lưới quyển 2 ≠ dòng quyển 3".
- "—" là cung sao đó không bao giờ đóng.
- Chữ giản thể giữ như bản Wikisource.

| Sao | Tý | Sửu | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 紫微 | 平和 | 庙 | 旺 | 旺 | 得地 | 旺 | 庙 | 庙 | 旺 | 旺 | 得地 | 旺 |
| 天机 | 庙 | 落陷 | 得地 | 旺 | **利益 ≠ 旺** | 平和 | 庙 | 落陷 | 得地 | 旺 | 利益 | 平和 |
| 太阳 | 落陷 | 不得地 | 旺 | 庙 | 旺 | 旺 | 旺 | 得地 | 得地 | 平和 | 不得地 | 落陷 |
| 武曲 | 旺 | 庙 | 得地 | 利益 | 庙 | 平和 | 旺 | 庙 | 得地 | 利益 | 庙 | 平和 |
| 天同 | 旺 | 不得地 | 利益 | 平和 | 平和 | 庙 | 落陷 | 不得地 | 旺 | 平和 | 平和 | 庙 |
| 廉贞 | 平和 | 利益 | 庙 | 平和 | 利益 | 落陷 | 平和 | 利益 | 庙 | 平和 | 利益 | 落陷 |
| 天府 | 庙 | 庙 | 庙 | 得地 | 庙 | 得地 | 旺 | 庙 | 得地 | 旺 | 庙 | 得地 |
| 太阴 | 庙 | 庙 | 旺 | 落陷 | 落陷 | 落陷 | 不得地 | 不得地 | 利益 | 旺 | 旺 | 庙 |
| 贪狼 | 旺 | 庙 | 平和 | 利益 | 庙 | 落陷 | 旺 | 庙 | 平和 | 利益 | 庙 | 落陷 |
| 巨门 | 旺 | 不得地 | 庙 | 庙 | 落陷 | 旺 | 旺 | 不得地 | 庙 | 庙 | 落陷 | 旺 |
| 天相 | 庙 | 庙 | 庙 | 落陷 | 得地 | 得地 | 庙 | 得地 | 庙 | 落陷 | 得地 | 得地 |
| 天梁 | 庙 | 旺 | 庙 | 庙 | 庙 | 落陷 | 庙 | 旺 | 落陷 | 得地 | 庙 | 落陷 |
| 七杀 | 旺 | 庙 | 庙 | 旺 | 庙 | 平和 | 旺 | 庙 | 庙 | 旺 | 庙 | 平和 |
| 破军 | 庙 | 旺 | 得地 | 落陷 | 旺 | 平和 | 庙 | 旺 | 得地 | 落陷 | 旺 | 平和 |
| 文昌 | 得地 | 庙 | 落陷 | 利益 | 得地 | 庙 | 落陷 | 利益 | 得地 | 庙 | 落陷 | 利益 |
| 文曲 | 得地 | 庙 | **平和 ≠ 陷** | 旺 | 得地 | 庙 | 落陷 | 旺 | 得地 | 庙 | 落陷 | 旺 |
| 擎羊 | 落陷 | 庙 | — | 落陷 | 庙 | — | 落陷 | 庙 | — | 落陷 | 庙 | — |
| 陀罗 | — | 庙 | 落陷 | — | 庙 | 落陷 | — | 庙 | 落陷 | — | 庙 | 落陷 |
| 火星 | 落陷 | 得地 | 庙 | 利益 | 落陷 | 得地 | 庙 | 利益 | 落陷 | 得地 | 庙 | 利益 |
| 铃星 | 落陷 | 得地 | 庙 | 利益 | 落陷 | 得地 | 庙 | 利益 | 落陷 | 得地 | 庙 | 利益 |
| 禄存 | 庙 | — | 庙 | 庙 | — | 庙 | 庙 | — | 庙 | 庙 | — | 庙 |

Quyển 3 ghi Lộc Tồn 「十二宫中皆入庙」, khớp với lưới. Lưới quyển 2 không có Tả Phụ, Hữu Bật, Khôi, Việt, Thiên Mã.

## Phụ lục B. Mười khẩu quyết đã thành test

Xem khối `Bảng an sao ↔ khẩu quyết 《紫微斗數全書》` trong [tests/tuvi.test.ts](../tests/tuvi.test.ts). Mỗi `eq(...)` có câu khẩu quyết đặt ngay trên làm chú thích, để người đọc dò được từng dòng code ngược về nguyên văn.

## Phụ lục C. Độ sáng 14 chính tinh theo *Tử Vi Đẩu Số Tân Biên* (tr. 51–58)

Thang 5 mức của sách: Miếu, Vượng, Đắc địa, Bình hòa, Hãm. Ô trống trong cột Bình hoặc Hãm là sách không ghi mức đó cho sao này. Chép từ bản quét, **cần soát lại** trước khi đưa vào app.

| Sao | Miếu | Vượng | Đắc | Bình | Hãm |
|---|---|---|---|---|---|
| Tử Vi | Tỵ Ngọ Dần Thân | Thìn Tuất | Sửu Mùi | Hợi Tý Mão Dậu | |
| Liêm Trinh | Thìn Tuất | Tý Ngọ Dần Thân | Sửu Mùi | | Tỵ Hợi Mão Dậu |
| Thiên Đồng | Dần Thân | Tý | Mão Tỵ Hợi | | Ngọ Dậu Thìn Tuất Sửu Mùi |
| Vũ Khúc | Thìn Tuất Sửu Mùi | Dần Thân Tý Ngọ | Mão Dậu | | Tỵ Hợi |
| Thái Dương | Tỵ Ngọ | Dần Mão Thìn | Sửu Mùi | | Thân Dậu Tuất Hợi Tý |
| Thiên Cơ | Thìn Tuất Mão Dậu | Tỵ Thân | Tý Ngọ Sửu Mùi | | Dần Hợi |
| Thiên Phủ | Dần Thân Tý Ngọ | Thìn Tuất | Tỵ Hợi Mùi | Mão Dậu Sửu | |
| Thái Âm | Dậu Tuất Hợi | Thân Tý | Sửu Mùi | | Dần Mão Thìn Tỵ Ngọ |
| Tham Lang | Sửu Mùi | Thìn Tuất | Dần Thân | | Tỵ Hợi Tý Ngọ Mão Dậu |
| Cự Môn | Mão Dậu | Tý Ngọ Dần | Thân Hợi | | Thìn Tuất Sửu Mùi Tỵ |
| Thiên Tướng | Dần Thân | Thìn Tuất Tý Ngọ | Sửu Mùi Tỵ Hợi | | Mão Dậu |
| Thiên Lương | Ngọ Thìn Tuất | Tý Mão Dần Thân | Sửu Mùi | | Dậu Tỵ Hợi |
| Thất Sát | Dần Thân Tý Ngọ | Tỵ Hợi | Sửu Mùi | | Mão Dậu Thìn Tuất |
| Phá Quân | Tý Ngọ | Sửu Mùi | Thìn Tuất | | Mão Dậu Dần Thân Tỵ Hợi |

Đắc địa của sao khác, theo sách: Kình Dương, Đà La ở Thìn Tuất Sửu Mùi; Hỏa Tinh, Linh Tinh ở Dần Mão Thìn Tỵ Ngọ; Văn Xương, Văn Khúc ở Thìn Tuất Sửu Mùi Tỵ Hợi; Địa Kiếp, Địa Không ở Dần Thân Tỵ Hợi.

Một vài chỗ khác thấy ngay so với 全書 (phụ lục A): Thái Âm ở Tý, Sửu (全書 廟, Tân Biên Vượng ở Tý và Đắc ở Sửu); Hỏa – Linh (全書 廟 ở Dần Ngọ Tuất, Tân Biên Đắc ở Dần Mão Thìn Tỵ Ngọ). Chưa so hết từng ô.

## Phụ lục D. Bảng an các sao phụ trong Tân Biên mà app chưa có

Chép từ bản quét, **cần soát lại** trước khi lập trình.

| Sao | Cách an |
|---|---|
| Quốc Ấn | Lộc Tồn + 8 cung (thuận) |
| Đường Phù | Lộc Tồn − 7 cung |
| Thiên Giải | Khởi Thân là tháng Giêng, đếm thuận đến tháng sinh |
| Địa Giải | Khởi Mùi là tháng Giêng, đếm thuận đến tháng sinh |
| Giải Thần | Đồng cung Phượng Các |
| Thai Phụ | Văn Khúc + 2 cung |
| Phong Cáo | Văn Khúc − 2 cung |
| Thiên Tài | Từ cung Mệnh (là Tý) đếm thuận đến Chi năm sinh |
| Thiên Thọ | Từ cung Thân (là Tý) đếm thuận đến Chi năm sinh |
| Thiên Thương, Thiên Sứ | Cố định ở Nô Bộc và Tật Ách |
| Thiên La, Địa Võng | Cố định ở Thìn và Tuất |
| Thiên Đức | Khởi Dậu là năm Tý, đếm thuận đến Chi năm sinh |
| Nguyệt Đức | Khởi Tỵ là năm Tý, đếm thuận (全書 ghi khởi 子) |
| Thiên Không | Thái Tuế + 1 cung |
| Đào Hoa | Tỵ Dậu Sửu → Ngọ; Hợi Mão Mùi → Tý; Thân Tý Thìn → Dậu; Dần Ngọ Tuất → Mão |
| Phá Toái | Tý Ngọ Mão Dậu → Tỵ; Dần Thân Tỵ Hợi → Dậu; Thìn Tuất Sửu Mùi → Sửu |
| Kiếp Sát | Tỵ Dậu Sửu → Dần; Hợi Mão Mùi → Thân; Dần Ngọ Tuất → Hợi; Thân Tý Thìn → Tỵ |
| Hoa Cái | Tỵ Dậu Sửu → Sửu; Hợi Mão Mùi → Mùi; Dần Ngọ Tuất → Thìn; Thân Tý Thìn → Tuất |
| Đẩu Quân | Từ cung Thái Tuế (lưu niên) là tháng Giêng đếm nghịch đến tháng sinh, rồi từ đó là giờ Tý đếm thuận đến giờ sinh |

Theo Can năm:

| Can | Giáp | Ất | Bính | Đinh | Mậu | Kỷ | Canh | Tân | Nhâm | Quý |
|---|---|---|---|---|---|---|---|---|---|---|
| Thiên Quan | Mùi | Thìn | Tỵ | Dần | Mão | Dậu | Hợi | Dậu | Tuất | Ngọ |
| Thiên Phúc | Dậu | Thân | Tý | Hợi | Mão | Dần | Ngọ | Tỵ | Ngọ | Tỵ |
| Lưu Hà | Dậu | Tuất | Mùi | Thìn | Tỵ | Ngọ | Thân | Mão | Hợi | Dần |
| Thiên Trù | Tỵ | Ngọ | Tý | Tỵ | Ngọ | Thân | Dần | Ngọ | Dậu | Tuất |
| Văn Tinh | Tỵ | Ngọ | Thân | Dậu | Thân | Dậu | Hợi | Tý | **Dần** | Mão |

Ô Văn Tinh của Nhâm đọc trên bản quét Tân Biên là Dậu. Sơ đồ trong *Tử Vi Nghiệm Lý Toàn Thư* ghi Dần, và lời văn của sách xác nhận theo hai cách (10.3), nên bảng này ghi Dần. Thiên Trù khớp Nghiệm Lý 10/10 ô.
