# Đối chiếu cách an lá số Tử Vi với 《紫微斗數全書》

Soát ngày 16/12/2026. Tài liệu này dùng để nghiên cứu và hiệu đính chương Tử Vi. Nó ghi lại từng quy tắc an sao mà app đang dùng, câu khẩu quyết tương ứng trong sách cổ, chỗ nào khớp, chỗ nào app chọn cách khác, và những gì còn thiếu nguồn.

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
| Sách tiếng Việt (mục 8) | Cần để chốt những chỗ app theo "cách Việt Nam" | **Chưa có trong tay.** Các trích dẫn về sách Việt trong app hiện chỉ dựa trên trang web. |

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
- **Khẩu quyết an sao:** mọi sao mà 全書 có khẩu quyết đều khớp app về **cung khởi**. App khác 全書 ở **4 chỗ**, đều là chỗ app đã chọn theo cách khác (mục 5):
  1. Nhâm hóa Khoa.
  2. Chiều của vòng Trường Sinh.
  3. Tháng nhuận.
  4. Hỏa Tinh, Linh Tinh đếm theo giờ.
- **Phần app có mà 全書 không có:** Thiên Y, Cô Thần – Quả Tú, Ân Quang – Thiên Quý, tám sao còn lại của vòng Thái Tuế, và cách đếm giờ của Hỏa – Linh. Các phần này vẫn cần một nguồn khác (mục 7.1).
- **Độ sáng:** 全書 có đủ bảng cho 14 chính tinh cùng Xương, Khúc, Kình, Đà, Hỏa, Linh, Lộc Tồn. Hai bảng trong cùng sách khớp nhau, chỉ khác 2 ô (mục 4.3). App **chưa** dùng bảng này.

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
| Đại hạn | Bắt đầu ở tuổi = số Cục, tại Mệnh; Dương nam – Âm nữ thuận | 「阳男阴女从命前一宫起顺行 是父母宫。阴男阳女从命后一宫起逆行 是兄弟宫」; tuổi khởi đầu theo các câu 「二岁行」「三岁起」「四岁花」… | Khớp: đại hạn thứ hai rơi vào Phụ Mẫu khi đi thuận, Huynh Đệ khi đi nghịch |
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
| Thiên Khôi, Thiên Việt | Giáp Mậu Canh: Sửu–Mùi; Ất Kỷ: Tý–Thân; Bính Đinh: Hợi–Dậu; Tân: Ngọ–Dần; Nhâm Quý: Mão–Tỵ | 「甲戊庚牛羊，乙己鼠猴乡，六辛逢虎马，壬癸免蛇藏，丙丁猪狗位」 | Khớp, kể cả việc xếp Canh cùng Giáp Mậu. Chữ 狗 và 免 là lỗi chép (mục 6) |
| Lộc Tồn | `LOC_TON` | 「甲生禄存在寅宫，乙生在卯丙戊巳，丁己禄存停午方，庚禄居申辛禄酉，壬禄在亥癸禄子」 | Khớp |
| Kình Dương, Đà La | Lộc Tồn +1 và −1 | 「禄前擎羊后陀罗…假如癸禄在子，丑宫安擎羊，亥宫安陀罗」 | Khớp |
| Thiên Mã | `THIEN_MA` | 「寅午戍人马居申，申子辰人马居寅，巳酉丑人马居亥，亥卯未人马居巳」 | Khớp |
| Hỏa Tinh, Linh Tinh: cung khởi | `HOA_LINH_START` | 「寅午戌人丑卯方，申子辰人寅戌扬，巳酉丑人卯戌位，亥卯未人酉戌房」 | Khớp: sao đứng trước trong cặp là Hỏa |
| Hỏa Tinh, Linh Tinh: đếm theo giờ | Dương nam – Âm nữ: Hỏa thuận, Linh nghịch; ngược lại thì đổi chiều | Không có câu nào về giờ hay chiều | **Khác / Không có** (5.4) |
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
| Vòng Thái Tuế (12 sao) | Từ Chi năm đi thuận | Chỉ có 4 sao, dạng sao lưu niên: 「岁君前二是丧门，后二宫中吊客存，对照丧门安白虎，吊客对照安官府」 | Khớp cho 4 sao Tang Môn (+2), Điếu Khách (+10), Bạch Hổ (+8), Quan Phù (+4). Tám sao còn lại: **Không có** |
| Thiên Y | Cùng cung Thiên Riêu | Không có | Không có |
| Cô Thần, Quả Tú | `CO_QUA` | Không có khẩu quyết (chỉ có chữ 孤辰 trong lời luận) | Không có |
| Ân Quang, Thiên Quý | Từ Xương, Khúc theo ngày, lùi 1 cung | Không có | Không có |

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
| Nhâm | Lương · Tử · **Phủ** · Vũ | **Tả Phụ** hóa Khoa | **Khác** (5.1) |
| Quý | Phá · Cự · Âm · Tham | như 全書 | Khớp |

### 4.5 Lưu niên

| Quy tắc | 全書 | Kết luận |
|---|---|---|
| Lưu Lộc, Lưu Kình, Lưu Đà theo Can năm xem | 「假如己丑流年流禄在午、流羊在未、流陀在巳」 | Khớp (đã thành test cho năm 2009 Kỷ Sửu) |
| Lưu Thái Tuế, Lưu Tứ hóa | Không có câu riêng | Theo thông lệ, chưa có nguồn in |

---

## 5. Những chỗ app khác 全書

Cả bốn chỗ đều đã hiện trong mục "Dị bản & phần chưa có" của app ([tuvi-text.ts](../src/calendar/tuvi-text.ts)). Người hiệu đính cần chốt từng chỗ: giữ cách hiện tại (kèm nguồn tiếng Việt), hay đổi theo 全書, hay cho người dùng chọn.

### 5.1 Nhâm hóa Khoa: Tả Phụ (app) hay Thiên Phủ (全書)
- 全書 ghi rõ 「壬梁紫府武」, tức Thiên Phủ hóa Khoa.
- App dùng Tả Phụ. Đây là cách của nhiều sách đời sau, và đi đôi với Mậu dùng Hữu Bật (hai sao phụ hóa Khoa ở hai Can dương đối nhau).
- **Cần:** xem sách tiếng Việt (Thái Thứ Lang và các sách ở mục 8) ghi Nhâm thế nào.
- **Nếu đổi:** sửa `TU_HOA[8][2]` thành `'thienphu'`, bỏ `'8.2'` khỏi `DEVIATE` trong test, rồi sửa mục 4.4 ở đây.
- Ngoài Nhâm, Can **Canh** cũng là chỗ tranh luận lớn trong sách Trung Hoa đời sau. Có ít nhất ba cách đọc câu Canh: 日武陰同, 日武同陰, 日武府同. App đang theo cách của 全書 (日武陰同).

### 5.2 Chiều vòng Trường Sinh
- 全書: 「男命顺数、女命逆数」, tức chỉ xét giới tính.
- App: Dương nam và Âm nữ đi thuận; Âm nam và Dương nữ đi nghịch. App làm vậy cho đồng bộ với chiều Đại hạn và vòng Bác Sĩ.
- Hai cách **cho kết quả khác nhau ở Âm nam và Dương nữ**, tức một nửa số lá số.
- **Cần:** nguồn tiếng Việt xác nhận cách Dương nam – Âm nữ.

### 5.3 Tháng nhuận
- 全書: cả tháng nhuận tính sang tháng sau.
- App: chia đôi tháng, ngày 1–15 tính tháng đó, từ ngày 16 tính tháng sau. Đây là cách được nhắc nhiều trong sách Việt nhưng chưa có trích dẫn cụ thể.
- Ảnh hưởng: chỉ lá số sinh **ngày 1–15 của tháng nhuận** là cho kết quả khác nhau. Khi đó Mệnh, Thân và mọi sao an theo tháng (Phụ, Bật, Hình, Riêu, Y, và Tam Thai, Bát Tọa vốn an theo Phụ, Bật) dời đi một cung.
- App đã hiện cảnh báo trong "Các bước tính" cho trường hợp này.

### 5.4 Hỏa Tinh, Linh Tinh: đếm theo giờ
- 全書 chỉ cho cặp cung khởi, không có câu nào nói đếm theo giờ hay chiều thuận nghịch.
- Cách của app (khởi theo Chi năm, đếm theo giờ, Dương nam – Âm nữ thì Hỏa thuận Linh nghịch) là cách phổ biến trong sách tiếng Việt. App mới đối chiếu cách này qua hai trang web.
- Dị bản đã ghi trong app: Đắc Lộc, Việt Viêm Tử, Nguyễn Mạnh Long.
- **Cần:** trích dẫn sách in.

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
- [ ] Thiên Y (cùng cung Thiên Riêu).
- [ ] Cô Thần, Quả Tú theo nhóm Chi năm.
- [ ] Ân Quang, Thiên Quý.
- [ ] Tám sao còn lại của vòng Thái Tuế (Thiếu Dương, Thiếu Âm, Tử Phù, Tuế Phá, Long Đức, Phúc Đức, Trực Phù, và Thái Tuế ở vị trí gốc).
- [ ] Hỏa Tinh, Linh Tinh đếm theo giờ (5.4).
- [ ] Ngày 1–15 của tháng nhuận (5.3).
- [ ] Âm dương thuận lý, nghịch lý (định nghĩa theo Can năm và cung Mệnh).

### 7.2 Cần chốt dị bản
- [ ] Nhâm hóa Khoa (5.1), và cách sách Việt ghi Can Canh, Can Mậu.
- [ ] Chiều vòng Trường Sinh (5.2).
- [ ] Khôi – Việt của Can Canh và Can Tân trong sách Việt (全書 xếp Canh vào nhóm Sửu – Mùi).

### 7.3 Độ sáng sao
Bảng ở phụ lục A có thể làm căn cứ cho tính năng Miếu, Vượng, Hãm. Trước khi đưa vào app cần chốt ba việc:
- [ ] Theo thang 7 mức của 全書 (廟 旺 得地 利益 平和 不得地 落陷), hay thang 5 mức của sách Việt (Miếu, Vượng, Đắc, Bình, Hãm). Nếu dùng thang 5 mức thì cần một quy tắc quy đổi có nguồn.
- [ ] Hai ô hai bảng trong 全書 khác nhau: Thiên Cơ ở Thìn (lưới ghi 利益, dòng quyển 3 ghi 旺) và Văn Khúc ở Dần (lưới ghi 平和, dòng quyển 3 ghi 陷).
- [ ] Đối chiếu với bảng độ sáng trong ít nhất một sách tiếng Việt. Nhiều khả năng sách Việt khác 全書 ở một số ô, nhưng dự án chưa xác minh ô nào.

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
- [ ] Tìm **một lá số in sẵn** (trong sách, có đủ ngày giờ sinh và toàn bộ sao) để so trọn với app. Ba quyển của 全書 trên Wikisource không có lá số mẫu: các sơ đồ sau năm bảng 起紫微 chỉ là 安天府图 và 殇使祸福紧慢图. Những bản in đầy đủ hơn của 全書 (nhiều quyển hơn) thường được nói là có phần lá số mẫu của người xưa. Đó là chỗ nên tìm trước, kế đến là các ví dụ trong sách tiếng Việt.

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

**Sách tiếng Việt (chưa có trong tay; cần để chốt "cách Việt Nam")**
- Vân Đằng Thái Thứ Lang, *Tử Vi Đẩu Số Tân Biên*. App đã nhắc tên sách này ở phần độ sáng (thang 5 mức).
- Song An Đỗ Văn Lưu, *Tử Vi Chỉ Nam*.
- Thiên Lương, *Tử Vi Nghiệm Lý*.
- Nguyễn Phát Lộc, *Tử Vi Hàm Số*.
- Các tác giả app đã nhắc qua trang web về dị bản Hỏa – Linh: Đắc Lộc, Việt Viêm Tử, Nguyễn Mạnh Long. Cần tìm đúng tên sách.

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
