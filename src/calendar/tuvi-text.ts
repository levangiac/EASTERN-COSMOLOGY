// Phần DIỄN GIẢI TRUYỀN THỐNG của lá số Tử Vi: nghĩa tóm lược của sao và cung bằng tiếng Việt dễ hiểu.
// Mỗi lời phải có trích dẫn đỡ ở tuvi-sources.ts; đã lược các lời đoán (thọ yểu, hình ngục, trinh tiết…).
// Đây là quan niệm truyền thống, không phải kết luận khoa học.
import type { PalaceId } from './tuvi';

export const STAR_INFO: Record<string, string> = {
  tuvi: 'Đế tinh, thuộc Thổ, ngôi tôn quý giữa trời, chủ về quan lộc. Trung hậu, khiêm cung, ngay thẳng; giải bớt điều xấu ở cung nó đóng. Cần Tả Phụ, Hữu Bật đi cùng; không có thì gọi là “vua cô độc”.',
  thienco: 'Sao thuộc Mộc, hóa khí là “thiện” (lành), chủ về anh em. Nhanh trí, nhiều mưu, giỏi ứng biến, làm việc có phương pháp; lòng nhân hậu, tính hơi gấp.',
  thaiduong: 'Tinh của mặt trời, thuộc Hỏa, chủ về quý khí và quan lộc. Nhân từ, rộng rãi, hay giúp người, thẳng thắn không so đo. Chỉ người cha (với nữ còn chỉ người chồng). Ở chỗ sáng thì rạng rỡ, ở chỗ tối thì vất vả.',
  vukhuc: 'Sao thuộc Kim, chủ về tiền của. Cứng cỏi, quả quyết, mừng giận rõ ràng; có thể đem phúc mà cũng có thể đem họa.',
  thiendong: 'Phúc tinh, thuộc Thủy, chủ về phúc đức. Hiền hòa, khiêm nhường, ngay thẳng, không gay gắt, giỏi chữ nghĩa; đứng cùng sát tinh cũng ít bị lấn át.',
  liemtrinh: 'Sao thuộc Hỏa, hóa khí là “tù” (giam giữ), chủ về quyền lệnh; còn gọi là đào hoa thứ hai. Tính mạnh, nóng, hay tranh. Gặp sao tốt thì có uy quyền, gặp sát, kỵ thì dễ vướng kiện tụng, hình phạt.',
  thienphu: 'Sao thuộc Thổ, đứng đầu nhóm Nam Đẩu, được ví là “kho lộc”: chủ tiền của, ruộng đất, cơm áo; phò tá Tử Vi, giải bớt tai ách. Thanh tú, ôn hòa, đoan chính.',
  thaiam: 'Tinh của mặt trăng, thuộc Thủy, chủ về nhà cửa, ruộng đất; hóa khí là “phú” (giàu). Thông minh, thanh tú, hiền dịu. Chỉ người mẹ (với nam còn chỉ người vợ). Ở chỗ sáng thì có phúc, ở chỗ tối thì kém.',
  thamlang: 'Sao Bắc Đẩu, thuộc Thủy (sách cũng nói khí Mộc), hóa khí là “đào hoa”, chủ cả họa lẫn phúc. Thích vui chơi phóng túng, mưu sâu, tính mạnh. Gặp tốt thì giàu sang, gặp xấu thì phù phiếm, khéo quá hóa vụng.',
  cumon: 'Sao Bắc Đẩu, thuộc Thủy kèm Kim, hóa khí là “ám” (che tối), chủ về thị phi. Đa nghi, dễ tranh cãi, mắc vạ miệng. Ở đất tốt thì đôn hậu, ôn hòa; có Lộc Tồn đi cùng thì bớt xấu.',
  thientuong: 'Sao thuộc Thủy, hóa khí là “ấn” (con dấu), chủ về chức vị, là sao phụ tá vua. Nói năng thành thật, biết thương người, thấy bất bình thì lên tiếng; khó bị sao xấu làm đổi chí.',
  thienluong: 'Sao thuộc Thổ, hóa khí là “ấm” (che chở), chủ về tuổi thọ và cha mẹ, hóa dữ thành lành. Lỗi lạc, đĩnh đạc, khiêm hòa, ngay thẳng, gặp việc thì quyết đoán.',
  thatsat: 'Sao thuộc Hỏa và Kim, được ví là thượng tướng, chủ về uy quyền; cũng là sao của thành bại và cô độc. Dữ dội, mừng giận thất thường, đời nhiều gian nan. Đi với Tử Vi thì thành quyền, gặp Hỏa, Linh thì càng dữ.',
  phaquan: 'Sao Bắc Đẩu, thuộc Thủy, hóa khí là “hao” (hao tổn). Nóng dữ, xảo quyệt, khó hòa với người, ưa mạo hiểm; chủ về phá tán, hao tốn. Thiên Lương kìm được cái xấu, Lộc Tồn giải được tính cuồng.',
  taphu: 'Sao phò tá đế tinh, thuộc Thổ. Đôn hậu, rộng rãi, phóng khoáng; đem phúc đến cung nó đóng. Hội cùng Tử Vi, Thiên Phủ và sao tốt thì sang; bị Hỏa, Kỵ xung phá thì giảm.',
  huubat: 'Sao phò tá đế tinh, thuộc Thủy, đi đôi với Tả Phụ. Giỏi chữ nghĩa; với nữ thì hiền, có chí. Bị Kình, Đà, Hỏa, Kỵ xung phá thì kém đi.',
  vanxuong: 'Sao chủ về khoa bảng, thi cử. Nho nhã, thanh tú, học rộng nhớ nhiều, giỏi ứng biến.',
  vankhuc: 'Sao Bắc Đẩu, thuộc Thủy, cũng chủ về khoa bảng, văn chương. Thông minh, có tài ăn nói; gặp sao xấu thì dễ thành lẻo mép, gian dối.',
  thienkhoi: 'Cặp với Thiên Việt: đôi “quý nhân” chủ về khoa danh; được nâng đỡ, gặp nạn lớn có người giúp; hòa hợp, dáng vẻ uy nghi.',
  thienviet: 'Cặp với Thiên Khôi: đôi “quý nhân” chủ về khoa danh; được nâng đỡ, gặp nạn lớn có người giúp; hòa hợp, dáng vẻ uy nghi.',
  kinhduong: 'Sát tinh Bắc Đẩu, hóa khí là “hình” (gây thương tổn). Thô, nóng, dễ cô độc, trở mặt. Ở đất tốt thì thành cương quyết, mưu trí, dũng cảm, có uy quyền.',
  dala: 'Sát tinh Bắc Đẩu, hóa khí là “kỵ” (trở ngại). Cứng mà ngầm, tính quanh co; làm việc tiến lui không quyết, được mất đều bất chợt, trôi nổi không yên; hay gắn với bệnh âm ỉ.',
  hoatinh: 'Đại sát tinh thuộc nhóm Nam Đẩu. Cương cường, nóng và thâm. Gặp Tham Lang ở đất tốt thì lại phát mạnh.',
  linhtinh: 'Đại sát tinh, đi cặp với Hỏa Tinh. Tính trầm, ngầm, có oai thế; ở đất tốt thì có tiền của, chức vị, ở đất xấu thì cô độc, nghèo. Gặp Tham Lang thì dễ thành danh đường võ.',
  diakhong: 'Cặp với Địa Kiếp: sát tinh chủ phá tài; người tài giỏi cũng dễ lỡ dở. Tốt xấu tùy sao đi cùng, nhưng sách cho là không nên gặp. Sách cổ gọi Địa Không là Thiên Không.',
  diakiep: 'Cặp với Địa Không: sát tinh chủ phá tài; người tài giỏi cũng dễ lỡ dở. Tốt xấu tùy sao đi cùng, nhưng sách cho là không nên gặp.',
  thienhinh: 'Sao chủ về hình phạt, việc quan, cô độc. Ở đất tốt (Dần, Mão, Dậu, Tuất) lại sáng sủa; gặp Văn Xương, Văn Khúc thì dễ lập nghiệp lớn, nhất là đường võ.',
  thienrieu: 'Sao đào hoa: lòng dạ thâm, đa nghi, chuộng sắc đẹp, phong lưu, đa tình. Ở đất tốt thì giàu sang, riêng ở Hợi thì có học thức; gặp sao xấu thì phá sản, mắc vạ vì sắc.',
  thieny: 'Chủ về thuốc men: tính ưa sạch sẽ, vệ sinh, có khiếu về y dược.',
  thienkhoc: 'Cặp với Thiên Hư: sao xấu, chủ buồn phiền, thiếu thốn tình thân, mưu tính khó thành. Riêng ở Sửu, Mão, Thân lại tốt, gặp Lộc thì có tiếng.',
  thienhu: 'Cặp với Thiên Khốc: sao xấu, chủ buồn phiền, thiếu thốn tình thân, mưu tính khó thành. Riêng ở Sửu, Mão, Thân lại tốt, gặp Lộc thì có tiếng.',
  longtri: 'Cặp với Phượng Các: sao tốt; đẹp người, có văn học nghệ thuật, đoan trang, may mắn hôn nhân, đủ đầy tiện nghi; đường bằng cấp cao.',
  phuongcac: 'Cặp với Long Trì: sao tốt; đẹp người, có văn học nghệ thuật, đoan trang, may mắn hôn nhân, đủ đầy tiện nghi; đường bằng cấp cao.',
  cothan: 'Cặp với Quả Tú: tính hướng nội, tự ái ngầm, khó hòa hợp, ít giao thiệp; tiêu tiền dè sẻn.',
  quatu: 'Cặp với Cô Thần: tính hướng nội, tự ái ngầm, khó hòa hợp, ít giao thiệp; tiêu tiền dè sẻn.',
  tamthai: 'Cặp với Bát Tọa: đóng ở Tài Bạch, Điền Trạch thì tiền bạc hanh thông, dễ tạo sản; vô tư trước tiền của, không ham đầu cơ.',
  battoa: 'Cặp với Tam Thai: đóng ở Tài Bạch, Điền Trạch thì tiền bạc hanh thông, dễ tạo sản; vô tư trước tiền của, không ham đầu cơ.',
  anquang: 'Cặp với Thiên Quý: sao may mắn, được giúp đỡ, phù hộ; được xem là cái phúc trời cho.',
  thienquy: 'Cặp với Ân Quang: sao may mắn, được giúp đỡ, phù hộ; được xem là cái phúc trời cho.',
  locton: 'Sao Bắc Đẩu chủ về lộc và tuổi thọ, quý nhất ở cung Mệnh, Tài Bạch, Điền Trạch. Nhân hậu, đáng tin, có học; đem phúc, giải tai. Đứng một mình không sao tốt thì chỉ là người giữ của; rơi vào Không Vong thì khó ban phúc.',
  thienma: 'Sao ngựa trạm (Dịch Mã): chủ về đi lại, thay đổi. Gặp Lộc Tồn là “Lộc Mã giao trì”, cách sách rất chuộng; rơi vào Không Vong thì gọi là “ngựa chết”. Hay dở tùy sao đi cùng.',
  hongloan: 'Sao tình duyên: có nhan sắc, có duyên; khéo tay, hợp hội họa, thủ công.',
  thienhi: 'Sao báo tin vui; đi cùng sao tình duyên, cưới hỏi thì ứng vào hỷ sự hôn nhân.',
};

export const PALACE_INFO: Record<PalaceId, string> = {
  menh: 'Nội tâm con người: tâm tính, trí tuệ, tình cảm, sở thích, cả tướng mạo. Sách cổ xem cung Mệnh là cái cán của họa phúc.',
  huynhde: 'Anh chị em trong nhà: đông hay ít, ăn ở với nhau ra sao.',
  phuthe: 'Vợ chồng, gia đạo: tính nết và sự nghiệp người bạn đời, hạnh phúc hay trắc trở, cưới sớm hay muộn.',
  tutuc: 'Con cái: đông hay hiếm, nên người hay không, tình nghĩa giữa cha mẹ và con.',
  taibach: 'Tiền bạc và đời sống vật chất: dư hay thiếu, làm ra bằng cách nào.',
  tatach: 'Sức khỏe thân và tâm, bệnh tật, tai họa. Sách cổ dặn xem kèm cung Mệnh.',
  thiendi: 'Hoàn cảnh bên ngoài, quan hệ với xã hội, việc đi xa: được giúp đỡ hay gặp thị phi. Đây là cung đối diện cung Mệnh.',
  nobo: 'Những người gần gũi ngoài gia đình: bạn bè, người yêu, cấp dưới, người giúp việc; có đắc lực hay không.',
  quanloc: 'Nghề nghiệp, chuyên môn, chí hướng. Sách cổ xét công danh theo đường văn hay võ.',
  dientrach: 'Nhà cửa, ruộng vườn: được hưởng của cha ông hay phải tự gây dựng.',
  phucduc: 'Phúc phần và dòng họ (có sách nói cả tiền kiếp): đời an nhàn hay phải lao tâm.',
  phumau: 'Cha mẹ: tình trạng của cha mẹ và quan hệ với mình. Sách cổ xem Thái Dương cho cha, Thái Âm cho mẹ.',
};

/** Những chỗ các trường phái / sách khác nhau, hoặc ứng dụng chọn một quy ước. */
export const VARIANTS: string[] = [
  'Hỏa Tinh – Linh Tinh: ứng dụng dùng cách của Tử Vi Đẩu Số Tân Biên (Thái Thứ Lang): khởi cung theo Chi năm; Dương nam–Âm nữ: Hỏa thuận, Linh nghịch; Âm nam–Dương nữ: ngược lại. Tử Vi Đẩu Số Toàn Thư chỉ cho cặp cung khởi (người tuổi Dần, Ngọ, Tuất: hai cung Sửu, Mão…), không nói đếm theo giờ hay chiều thuận nghịch. Các lá số mẫu trong Tứ Hóa Phái (Nguyễn Anh Vũ) thì đếm thuận cả hai sao, không phân âm dương, nên lệch với ứng dụng ở một trong hai sao, trừ khi sinh giờ Tý hoặc Ngọ.',
  'Tứ hóa theo Can năm: bảng của ứng dụng khớp khẩu quyết Tử Vi Đẩu Số Toàn Thư ở 39/40 ô. Chỗ khác duy nhất: Nhâm hóa Khoa, ứng dụng dùng Tả Phụ, còn Toàn Thư ghi Thiên Phủ (khẩu quyết “Nhâm: Lương, Tử, Phủ, Vũ”). Mậu hóa Khoa thì Toàn Thư chỉ ghi chữ “Bật” (Hữu Bật). Tử Vi Đẩu Số Tân Biên (Thái Thứ Lang) và Tử Vi Nghiệm Lý Toàn Thư (Thiên Lương) đều ghi Nhâm: Lương, Vi, Phụ, Vũ, tức Tả Phụ như ứng dụng. Canh: Thiên Lương ghi Nhật, Vũ, Đồng, Âm (Thiên Đồng hóa Khoa, Thái Âm hóa Kỵ), khác ứng dụng, Toàn Thư và Tân Biên (Thái Âm hóa Khoa, Thiên Đồng hóa Kỵ). Tứ Hóa Phái (Nguyễn Anh Vũ) so bốn bảng: bảng của Khâm Thiên môn trùng ứng dụng; các bảng khác còn ghi Canh: Phủ Đồng hoặc Đồng Tướng (ở hai ô Khoa, Kỵ), Mậu: Thái Dương hóa Khoa, Nhâm: Thiên Phủ hóa Khoa.',
  'Thiên Khôi – Thiên Việt: ứng dụng xếp Can Canh cùng Tân (Khôi Ngọ, Việt Dần), theo Tử Vi Đẩu Số Tân Biên (Thái Thứ Lang) và Tử Vi Nghiệm Lý Toàn Thư (Thiên Lương). Tử Vi Đẩu Số Toàn Thư xếp Canh cùng Giáp, Mậu ở Sửu–Mùi (khẩu quyết “Giáp, Mậu, Canh: Trâu, Dê… sáu Tân gặp Hổ, Ngựa”); lá số Can Canh trong Tứ Hóa Phái (Nguyễn Anh Vũ) cũng theo cách này.',
  'Giờ Tý 23h–24h: ứng dụng tính sang ngày âm hôm sau, vì ngày mới bắt đầu từ giờ Tý. Tử Vi Đẩu Số Tân Biên ghi giờ Tý là "từ 23 giờ (ngày hôm trước) đến 1 giờ", Tử Vi Nghiệm Lý Toàn Thư ghi "Tí là khởi điểm ngày hôm sau", Tử Vi Tổng Hợp ghi giờ Tý ban đêm "phải tính sang ngày mới". Phái "Tý muộn" vẫn lấy ngày đó; hai cách có thể khác nhau ở Cục, Tử Vi, các sao an theo ngày, và cả tháng, năm nếu sinh đêm cuối tháng, cuối năm.',
  'Tháng nhuận: sinh từ ngày 16 trở đi tính sang tháng sau. Tứ Hóa Phái (Nguyễn Anh Vũ) ghi đây là một trong hai phái. Phái kia tính cả tháng nhuận như tháng thường trước đó; Tử Vi Đẩu Số Toàn Thư lại tính cả tháng nhuận sang tháng sau (nguyên văn: sinh tháng Giêng nhuận thì an Thân, Mệnh theo tháng Hai).',
  'Năm sinh và tuổi: theo năm âm lịch (Tết), khác với Tử Bình (Lập xuân). Đại hạn tính theo tuổi mụ (sinh ra là 1 tuổi).',
  'Đại hạn: ứng dụng đặt số Cục tại cung Mệnh (cách thông dụng theo Tử Vi Đẩu Số Tân Biên). Cách thứ hai, có trong Tân Biên và Tử Vi Đẩu Số Toàn Thư (dương nam, âm nữ khởi từ cung kế trước Mệnh rồi đi thuận): đại hạn đầu ở Phụ Mẫu khi đi thuận, Huynh Đệ khi đi nghịch.',
  'Vòng Trường Sinh: ứng dụng đi thuận với Dương nam – Âm nữ, nghịch với Âm nam – Dương nữ (cách của sách tiếng Việt). Tử Vi Đẩu Số Toàn Thư ghi “số nam đếm thuận, số nữ đếm nghịch”, tức chỉ xét giới tính; hai cách cho kết quả khác nhau với Âm nam và Dương nữ. Tử Vi Đẩu Số Tân Biên và Tử Vi Nghiệm Lý Toàn Thư theo cách của ứng dụng. Thiên Lương có đề nghị riêng cho Thổ ngũ cục khởi Trường Sinh ở Ngọ thay vì Thân, nhưng chính tác giả để ngỏ.',
  'Tiểu hạn: ứng dụng dùng cách Việt Nam (khởi cung 1 tuổi theo nhóm Chi năm, nam thuận nữ nghịch), trùng với khẩu quyết an Tiểu hạn của Tử Vi Đẩu Số Toàn Thư và Tân Biên. Thiên Lương đề nghị riêng cho Tiểu hạn đi theo âm dương như Đại hạn (Âm nam nghịch, Âm nữ thuận).',
  'Tuần, Triệt: cách an trùng với “Tuần trung không vong”, “Tiệt lộ không vong” trong Tử Vi Đẩu Số Toàn Thư; Tứ Hóa Phái tập 2 gọi là Tuần Không, Tiệt Không.',
];

/** Phần ứng dụng chưa làm (để người dùng không tưởng là đã đủ). */
export const NOT_INCLUDED: string[] = [
  'Độ sáng của chính tinh (Miếu, Vượng, Đắc, Bình, Hãm): Tử Vi Đẩu Số Toàn Thư có hai bảng (lưới ở quyển 2, dòng từng sao ở quyển 3), khớp nhau trừ 2 ô, đã chép vào tài liệu đối chiếu của dự án. Tử Vi Đẩu Số Tân Biên có bảng 5 mức riêng, khác Toàn Thư ở một số ô; cả hai đã chép vào tài liệu đối chiếu. Chưa đưa lên lá số vì chưa chốt dùng bảng nào.',
  'Một số phụ tinh khác (Thiên Quan, Thiên Phúc, Đào Hoa, Thiên Thương, Thiên Sứ, Thai Phụ, Phong Cáo, Thiên Đức, Nguyệt Đức, Giải Thần, Đẩu Quân, Lưu Hà, Quốc Ấn, Đường Phù, Thiên Giải, Địa Giải, Hoa Cái, Kiếp Sát, Phá Toái, Thiên Tài, Thiên Thọ, Thiên Trù, Thiên Không, Âm Sát…) và Lục bại tinh theo cách an riêng của từng phái.',
  'Lưu tháng–ngày–giờ, Cung hóa (Phi hóa), Tiểu hạn theo các cách khác ngoài một cách đã chọn, và các sao lưu khác ngoài Thái Tuế, Lộc Tồn, Kình, Đà, Tứ hóa.',
  'Phần luận đoán: ứng dụng chỉ nêu ý nghĩa tóm lược của sao và cung, không ghép các sao thành lời tiên đoán.',
];
