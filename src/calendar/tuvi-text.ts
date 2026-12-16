// Phần DIỄN GIẢI TRUYỀN THỐNG của lá số Tử Vi: nghĩa tóm lược của sao và cung theo cách trình bày thông dụng.
// Đây là văn bản truyền thống, không phải kết luận khoa học và chưa đối chiếu nguyên văn một sách cụ thể (các sách khác nhau).
import type { PalaceId } from './tuvi';

export const STAR_INFO: Record<string, string> = {
  tuvi: 'Đế tinh của Bắc Đẩu: quyền uy, tự trọng, khả năng đứng đầu; cần có trợ tinh đi cùng mới "có thần dân".',
  thienco: 'Mưu sĩ: nhanh trí, tính toán, linh hoạt; dễ lo nghĩ và hay thay đổi kế hoạch.',
  thaiduong: 'Quang minh, danh tiếng, tính hướng ngoại và hào phóng; thường nói đến người cha, người chồng, nam giới.',
  vukhuc: 'Tài tinh: tiền bạc, quyết đoán, cương nghị, thiên về thực tế và hành động.',
  thiendong: 'Phúc tinh: hiền hòa, thích an nhàn, hưởng thụ, ít tranh giành; hay được nhắc là "phúc đến muộn".',
  liemtrinh: 'Tù tinh, cũng gọi "thứ đào hoa": nguyên tắc, cảm xúc mạnh, chính và tà lẫn lộn; gắn với chuyện tình cảm, pháp luật.',
  thienphu: 'Kho tàng, quản lý: ổn định, bảo thủ, biết giữ của; "Nam Đẩu chủ tinh", đối xứng với Tử Vi qua trục Dần–Thân.',
  thaiam: 'Tài tinh về điền sản, nội tâm, dịu dàng, tinh tế; thường nói đến người mẹ, người vợ, nữ giới.',
  thamlang: 'Dục vọng và đa tài: giao tế, hưởng thụ, nhiều hứng thú; cũng là "đào hoa" chính.',
  cumon: 'Ám tinh: lời nói, tranh biện, nghi ngờ; thị phi do miệng lưỡi; có thể làm nghề dùng lời.',
  thientuong: 'Ấn tinh: người phụ tá, công bằng, giữ hình ảnh; thường đứng cạnh Tử Vi hay Vũ Khúc.',
  thienluong: 'Ấm tinh (che chở): lão thành, bao dung, thanh liêm; hợp y dược, giúp đỡ, giải ách.',
  thatsat: 'Tướng tinh: dũng mãnh, quyết liệt, độc lập; nhiều biến động và xung đột.',
  phaquan: 'Hao tinh: phá cũ dựng mới, đột phá, không thích khuôn khổ; đời nhiều thăng trầm.',
  taphu: 'Cát tinh trợ lực (cùng Hữu Bật): người giúp đỡ, quý nhân; tốt khi hội với chính tinh.',
  huubat: 'Cát tinh trợ lực (cùng Tả Phụ): hỗ trợ, bạn bè; đi cặp với Tả Phụ càng mạnh.',
  vanxuong: 'Cát tinh về văn chương, học vấn, thi cử, chữ nghĩa.',
  vankhuc: 'Cát tinh về tài ăn nói, nghệ thuật, khéo léo.',
  thienkhoi: 'Quý nhân bậc trên (dương quý nhân), thường chỉ sự giúp đỡ từ người có địa vị.',
  thienviet: 'Quý nhân (âm quý nhân), thường chỉ sự giúp đỡ kín đáo, từ phía nữ giới.',
  kinhduong: 'Sát tinh (cùng Đà La đứng kề Lộc Tồn): cương, nóng, quyết liệt; hay gắn với tranh chấp, thương tích.',
  dala: 'Sát tinh (kề Lộc Tồn): chậm, vướng víu, dây dưa, ẩn nhẫn; hay gắn với trì hoãn.',
  hoatinh: 'Sát tinh nóng: bốc đồng, nóng nảy, biến cố bất ngờ; thường xét cặp với Linh Tinh.',
  linhtinh: 'Sát tinh nóng, âm thầm hơn Hỏa Tinh: căng thẳng, bất an kéo dài.',
  diakhong: 'Sát tinh "rỗng": không, hư, đi trước thì hụt; vừa có thể làm cho tư duy phi thường.',
  diakiep: 'Sát tinh "cướp": hao tổn, mất mát, đột ngột; hay xét cùng Địa Không.',
  thienhinh: 'Hình phạt, kiện tụng, kỷ luật; mang tính cứng rắn, thường xét cùng Kình Dương.',
  thienrieu: 'Sao đào hoa về sắc, quyến rũ, nghệ thuật; cũng gắn với chuyện tình cảm phức tạp.',
  thieny: 'Y dược, chữa bệnh, giải ách nhỏ; đồng cung Thiên Riêu.',
  thienkhoc: 'Buồn rầu, nước mắt, tiếng khóc; hay xét cùng Thiên Hư.',
  thienhu: 'Hư hao, trống rỗng, bất an; hay xét cùng Thiên Khốc.',
  longtri: 'Sao cát về nghệ thuật, thanh tú, khéo tay; thường nói đến sự tao nhã.',
  phuongcac: 'Sao cát về phong cách, may mắn, duyên dáng; thường cặp với Long Trì.',
  cothan: 'Sao cô độc, ít gần gũi người thân (hay xét cùng Quả Tú).',
  quatu: 'Sao lẻ loi, cô quả, đơn chiếc (hay xét cùng Cô Thần).',
  tamthai: 'Sao cát về địa vị, được nâng đỡ; đi cặp với Bát Tọa.',
  battoa: 'Sao cát về chức tước, uy nghi; đi cặp với Tam Thai.',
  anquang: 'Sao cát về ân đức, được người giúp; hay xét cùng Thiên Quý.',
  thienquy: 'Sao cát về phẩm cách, được kính trọng; hay xét cùng Ân Quang.',
  locton: 'Lộc, của cải, sự ổn định; gắn với Can năm; thường đi kèm Kình Dương và Đà La hai bên.',
  thienma: 'Sao di chuyển, thay đổi chỗ ở/nghề, năng động; gặp Lộc thì "Lộc Mã giao trì".',
  hongloan: 'Sao hôn nhân, tình cảm, duyên phận (nhóm "đào hoa").',
  thienhi: 'Sao hỷ sự, vui mừng, cưới hỏi, sinh nở; đối cung Hồng Loan.',
};

export const PALACE_INFO: Record<PalaceId, string> = {
  menh: 'Bản thân: tính cách, tư chất, khuynh hướng chung của đời người. Là cung gốc để xét mọi cung khác.',
  huynhde: 'Anh chị em ruột và bạn thân; cũng nói về sự trợ lực ngang hàng.',
  phuthe: 'Hôn nhân, bạn đời, quan hệ tình cảm bền lâu.',
  tutuc: 'Con cái, người trẻ dưới quyền; cũng là sức sáng tạo.',
  taibach: 'Tiền bạc, cách kiếm và giữ tiền.',
  tatach: 'Sức khỏe, thể chất và những điểm yếu dễ gặp.',
  thiendi: 'Ra ngoài xã hội, môi trường ngoài nhà, cơ hội khi đi xa; đối cung với Mệnh nên "chiếu" mạnh vào Mệnh.',
  nobo: 'Bạn bè, người dưới quyền, đồng nghiệp (còn gọi Giao Hữu).',
  quanloc: 'Sự nghiệp, công danh, nghề nghiệp.',
  dientrach: 'Nhà cửa, đất đai, tài sản cố định, gia sản.',
  phucduc: 'Phúc phần, đời sống tinh thần, họ hàng, ảnh hưởng tổ tiên.',
  phumau: 'Cha mẹ, bề trên, người dìu dắt; cũng nói về giấy tờ, học vấn.',
};

/** Những chỗ các trường phái / sách khác nhau, hoặc ứng dụng chọn một quy ước. */
export const VARIANTS: string[] = [
  'Hỏa Tinh – Linh Tinh: ứng dụng dùng cách phổ biến trong giáo trình tiếng Việt (khởi cung theo Chi năm; Dương nam–Âm nữ: Hỏa thuận, Linh nghịch; Âm nam–Dương nữ: ngược lại). Đắc Lộc đổi cung khởi của tuổi Tỵ–Dậu–Sửu thành Tuất–Mão; Việt Viêm Tử cho cả hai đếm thuận không phân âm dương; Nguyễn Mạnh Long an theo năm sinh, không đếm giờ. 《紫微斗數全書》 chỉ cho cặp cung khởi (寅午戌人丑卯方…), không nói đếm theo giờ hay chiều thuận nghịch. Cách của ứng dụng có trong Tử Vi Đẩu Số Tân Biên (Thái Thứ Lang).',
  'Tứ hóa theo Can năm: bảng của ứng dụng khớp khẩu quyết 《紫微斗數全書》 ở 39/40 ô. Chỗ khác duy nhất: Nhâm hóa Khoa, ứng dụng dùng Tả Phụ, còn 全書 ghi Thiên Phủ (壬梁紫府武). Mậu hóa Khoa thì 全書 chỉ ghi 弼 (Hữu Bật). Tử Vi Đẩu Số Tân Biên (Thái Thứ Lang) và Tử Vi Nghiệm Lý Toàn Thư (Thiên Lương) đều ghi Nhâm: Lương, Vi, Phụ, Vũ, tức Tả Phụ như ứng dụng. Canh: Thiên Lương ghi Nhật, Vũ, Đồng, Âm (Thiên Đồng hóa Khoa, Thái Âm hóa Kỵ), khác ứng dụng, 全書 và Tân Biên (Thái Âm hóa Khoa, Thiên Đồng hóa Kỵ). Sách Trung Hoa đời sau còn ghi khác ở Canh, Mậu, Quý.',
  'Thiên Khôi – Thiên Việt: ứng dụng xếp Can Canh cùng Tân (Khôi Ngọ, Việt Dần), theo Tử Vi Đẩu Số Tân Biên (Thái Thứ Lang) và Tử Vi Nghiệm Lý Toàn Thư (Thiên Lương). 《紫微斗數全書》 xếp Canh cùng Giáp, Mậu ở Sửu–Mùi (甲戊庚牛羊…六辛逢虎馬).',
  'Giờ Tý 23h–24h: ứng dụng tính sang ngày âm hôm sau, vì ngày mới bắt đầu từ giờ Tý. Tử Vi Đẩu Số Tân Biên ghi giờ Tý là "từ 23 giờ (ngày hôm trước) đến 1 giờ", Tử Vi Nghiệm Lý Toàn Thư ghi "Tí là khởi điểm ngày hôm sau", Tử Vi Tổng Hợp ghi giờ Tý ban đêm "phải tính sang ngày mới". Phái "Tý muộn" (夜子時) vẫn lấy ngày đó; hai cách có thể khác nhau ở Cục, Tử Vi, các sao an theo ngày, và cả tháng, năm nếu sinh đêm cuối tháng, cuối năm.',
  'Tháng nhuận: sinh từ ngày 16 trở đi tính sang tháng sau. Có phái tính cả tháng nhuận như tháng thường trước đó; 《紫微斗數全書》 lại tính cả tháng nhuận sang tháng sau (閏月正月生者要在二月內起安身命).',
  'Năm sinh theo năm âm lịch (Tết), khác với Tử Bình (Lập xuân). Đại hạn tính theo tuổi mụ (sinh ra là 1 tuổi).',
  'Đại hạn: ứng dụng đặt số Cục tại cung Mệnh (cách thông dụng theo Tử Vi Đẩu Số Tân Biên). Cách thứ hai, có trong Tân Biên và 《紫微斗數全書》 (陽男陰女從命前一宮起順行): đại hạn đầu ở Phụ Mẫu khi đi thuận, Huynh Đệ khi đi nghịch.',
  'Vòng Trường Sinh: ứng dụng đi thuận với Dương nam – Âm nữ, nghịch với Âm nam – Dương nữ (cách của sách tiếng Việt). 《紫微斗數全書》 ghi 男命順數、女命逆數, tức chỉ xét giới tính; hai cách cho kết quả khác nhau với Âm nam và Dương nữ. Tử Vi Đẩu Số Tân Biên và Tử Vi Nghiệm Lý Toàn Thư theo cách của ứng dụng. Thiên Lương có đề nghị riêng cho Thổ ngũ cục khởi Trường Sinh ở Ngọ thay vì Thân, nhưng chính tác giả để ngỏ.',
  'Tiểu hạn: ứng dụng dùng cách Việt Nam (khởi cung 1 tuổi theo nhóm Chi năm, nam thuận nữ nghịch), trùng với khẩu quyết 安小限 của 《紫微斗數全書》 và Tân Biên. Thiên Lương đề nghị riêng cho Tiểu hạn đi theo âm dương như Đại hạn (Âm nam nghịch, Âm nữ thuận); các phái khác an Tiểu hạn theo cách khác.',
  'Tuần và Triệt là cách an đặc trưng của Việt Nam; sách Trung Hoa không dùng cặp này theo cùng nghĩa.',
];

/** Phần ứng dụng chưa làm (để người dùng không tưởng là đã đủ). */
export const NOT_INCLUDED: string[] = [
  'Độ sáng của chính tinh (Miếu, Vượng, Đắc, Bình, Hãm): 《紫微斗數全書》 có hai bảng (lưới ở quyển 2, dòng từng sao ở quyển 3), khớp nhau trừ 2 ô, đã chép vào tài liệu đối chiếu của dự án. Tử Vi Đẩu Số Tân Biên có bảng 5 mức riêng, khác 全書 ở một số ô; cả hai đã chép vào tài liệu đối chiếu. Chưa đưa lên lá số vì chưa chốt dùng bảng nào.',
  'Một số phụ tinh khác (Thiên Quan, Thiên Phúc, Đào Hoa, Thiên Thương, Thiên Sứ, Thai Phụ, Phong Cáo, Thiên Đức, Nguyệt Đức, Giải Thần, Đẩu Quân, Lưu Hà, Quốc Ấn, Đường Phù, Thiên Giải, Địa Giải, Hoa Cái, Kiếp Sát, Phá Toái, Thiên Tài, Thiên Thọ, Thiên Trù…) và Lục bại tinh theo cách an riêng của từng phái.',
  'Lưu tháng–ngày–giờ, Cung hóa (Phi hóa), Tiểu hạn theo các cách khác ngoài một cách đã chọn, và các sao lưu khác ngoài Thái Tuế, Lộc Tồn, Kình, Đà, Tứ hóa.',
  'Phần luận đoán: ứng dụng chỉ nêu ý nghĩa tóm lược của sao và cung, không ghép các sao thành lời tiên đoán.',
];
