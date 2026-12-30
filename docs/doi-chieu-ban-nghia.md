# Đối chiếu lời giảng 384 hào với Chu Hi 《周易本義》

Soát ngày 16/12/2026. Đối tượng: phần dịch nghĩa và lời giảng sau dấu “—” của 384 hào và 用九/用六 trong [src/kinh/viet.ts](../src/kinh/viet.ts), tổng 386 mục.

## Nguồn

- **周易本義**, bản 文淵閣四庫全書, quyển 1–2 trên Wikisource: `zh.wikisource.org/wiki/周易本義_(四庫全書本)/卷1` và `/卷2`.
- **易學啟蒙通釋** (Hồ Phương Bình chú, bản Tứ khố), quyển hạ, chương 考變占, dùng cho quy tắc đọc hào động.
- **易傳·繫辭上**, chương 2–3, cùng chú của Bản nghĩa ở quyển 3, dùng cho nghĩa các từ đoán 吉凶悔吝无咎.

## Cách soát

1. Script ghép từng lời hào trong nguyên văn của app ([src/kinh/han.ts](../src/kinh/han.ts)) với đúng vị trí lời hào ấy trong Bản nghĩa. Sau đó gom toàn bộ chú nhỏ 〈…〉 đứng ngay sau lời hào, tới chữ 象曰 hoặc dấu ○ kế tiếp.
   - Cả 386 mục đều tìm được chú.
   - Có 19 mục khác chữ giữa hai bản, phải dò theo đầu hào: Truân 上六, Mông 初六, Tụng 六三, Tỷ 六二, Đồng Nhân 九四, Dự 六五, Bác 六五, Phục 初九, Đại Quá 九二, Hằng 初六/九三/六五/上六, Đại Tráng 初九, Kiển 初六, Quải 初九, Thăng 上六, Cách 六二, Lữ 六二.
2. Đọc từng cặp “chú Bản nghĩa (BY) ↔ lời của app (VI)”, so về nghĩa, về các chỗ Chu Hi ghi đọc khác (當作, 讀作) và về tốt/xấu.

## Kết quả

- **382 / 386 khớp nghĩa** với Bản nghĩa.
- **Đã sửa 3 hào và thêm ghi chú cho 1 hào:**

| Hào | Trước | Bản nghĩa | Sau |
|---|---|---|---|
| Tụng 六三 | “theo người được, tự làm chủ không thành” (theo Trình truyện / Tiểu tượng) | 或出而從上之事則亦必无成功，占者守常而不出則善也 | “nếu ra theo việc người trên thì cũng không nên công: giữ nếp thường, không ra là hơn” |
| Tiết 初九 | “sân trong” | 戶庭，戶外之庭也 | “sân ngoài cửa buồng (hộ đình)” |
| Tiết 九二 | “sân ngoài” | 門庭，門內之庭也 | “sân trong cổng (môn đình)” |
| Vị Tế 六三 | (không ghi chú) | 或疑利字上當有不字 | thêm ghi chú: Chu Hi ngờ trước chữ 利 sót chữ 不 |

- **Không phải lỗi, chỉ ghi lại để biết:**
  - Vài lời giảng lấy ý từ Tiểu tượng, không trái Bản nghĩa. Ví dụ: Nhu 九三 “biết kính cẩn thì không hỏng” (敬慎不敗), Tỷ 上六 “không có kết cục” (无所終), Phệ Hạp 上九, Ly 九四, Độn 上九, Thăng 九三.
  - Những chỗ chính Chu Hi ghi 未詳 thì app theo cách hiểu tạm mà Chu Hi đưa ra: Minh Di 六四, Giải 九二, Chấn 六二 (億, 九陵, 七日), Đại Hữu 九四 (彭).

## Quy tắc đọc hào động (đối chiếu kèm)

Đối chiếu với 易學啟蒙 · 考變占 thì app khớp với trường hợp 0, 1, 2, 4, 5 và 6 hào động. Trường hợp **3 hào động** đã được sửa theo câu 三爻變則占本卦及之卦之彖辭，即以本卦為貞，之卦為悔；前十卦主貞，後十卦主悔.

- Theo bảng quái biến (乾三爻變自否至恒為前十卦，自益至泰為後十卦), “mười quẻ trước” đúng là những trường hợp có **hào 1 động**. Khi đó lấy lời quẻ chủ làm chính, ngược lại lấy lời quẻ biến làm chính.
- Xem `chuHiRule` trong [src/logic.ts](../src/logic.ts).

---

## Phụ lục: bảng đối chiếu đầy đủ 386 mục

Ký hiệu:
- `[quẻ.hào]`: số thứ tự quẻ (Văn Vương) và vị trí hào; mục `.7` là 用九/用六.
- **BY**: chú của 周易本義 (chú âm đọc theo lối 反切 nằm trước dấu ○).
- **VI**: lời dịch và giảng hiện tại của app, đã gồm các chỗ sửa ở trên.

Chú trong bản Tứ khố in hai dòng chữ nhỏ, nên khi chép lên Wikisource đôi chỗ bị đảo hoặc rơi chữ. Khi trích dẫn, nên đối chiếu với bản quét.

## 1 乾
[1.1] 初九潛龍勿用。
  BY: 潛捷言反○初九者卦下陽爻之名凡畫卦者自下而上故以下爻為初陽數九為老七為少老變而少不變故謂陽爻為九潛龍勿用周公所繫之辭以㫁一爻之吉凶所謂爻辭者也潛藏也龍陽物也初陽在下未可施用故其象為潛龍其占曰勿用凡遇乾而此爻變者常觀此象而玩其占也餘爻放此
  VI: Rồng còn ẩn, chớ dùng. — Dương mới ở dưới cùng, chưa thể đem ra dùng: nuôi sức, chưa ra mặt.
[1.2] 九二見龍在田，利見大人。
  BY: 見龍之見賢遍反卦内見龍並同○二謂自下而上第二爻也後放此九二剛健中正出潛離隱澤及於物物所利見故其象為見龍在田其占為利見大人九二雖未得位而大人之德已著常人不足以當之故値此爻之變者但為利見此人而已蓋亦謂在下之大人也此以爻與占者相為主賔自為一例若有見龍之德則為利見九五在上之大人矣
  VI: Rồng hiện ở ruộng, lợi gặp bậc đại nhân. — Cương kiện, trung chính, ra khỏi chỗ ẩn, đức đã rõ: gặp được người như thế thì lợi.
[1.3] 九三君子終日乾乾，夕惕若；厲，无咎。
  BY: 九陽爻三陽位重剛不中居下之上乃危地也然性體剛健有能乾乾惕厲之象故其占如此君子指占者而言言能憂懼如是則雖處危地而无咎也
  VI: Quân tử suốt ngày hăng hái, tối vẫn lo răn mình; nguy nhưng không lỗi. — Dương ở ngôi dương, quá cứng, không trung, ở chỗ nguy; biết lo sợ như thế thì dù nguy cũng không lỗi.
[1.4] 九四或躍在淵，无咎。
  BY: 躍羊灼反○或者疑而未定之辭躍者无所緣而絶於地特未飛爾淵者上空下洞深昧不測之所龍之在是若下於田或躍而起則向乎天矣九陽四隂居上之下改革之際進退未定之時也故其象如此其占能隨時進退則无咎也
  VI: Hoặc nhảy lên, hoặc còn ở vực; không lỗi. — Dương ở ngôi âm, dưới cùng quẻ trên: lúc đổi thay, tiến lui chưa định; biết tiến lui theo thời thì không lỗi.
[1.5] 九五飛龍在天，利見大人。
  BY: 剛健中正以居尊位如以聖人之德居聖人之位故其象如此而占法與九二同特所利見者在上之大人爾若有其位則為利見九二在下之大人也
  VI: Rồng bay trên trời, lợi gặp bậc đại nhân. — Cương kiện trung chính ở ngôi tôn, như bậc thánh ở ngôi vua; gặp được bậc ấy thì lợi.
[1.6] 上九亢龍，有悔。
  BY: 亢苦浪反○上者最上一爻之名亢者過於上而不能下之意也陽極於上動必有悔故其象占如此
  VI: Rồng lên quá cao, có hối. — Dương lên đến cùng, lên mà không biết xuống, động ắt có hối: đầy thì nên dừng.
[1.7] 用九見羣龍无首，吉。
  BY: 用九言凡筮得陽爻者皆用九而不用七蓋諸卦百九十二陽爻之通例也以此卦純陽而居首故於此𤼵之而聖人因繫之辭使遇此卦而六爻皆變者即此占之蓋六陽皆變剛而能柔吉之道也故為羣龍无首之象而其占為如是則吉也春秋傳曰乾之坤曰見羣龍无首吉蓋即純坤卦辭牝馬之貞先迷後得東北喪朋之意
  VI: Thấy bầy rồng không con nào đứng đầu: tốt. — Sáu dương đều biến, cứng mà biết mềm, không tranh làm đầu nên tốt.

## 2 坤
[2.1] 初六履霜，堅冰至。
  BY: 六隂爻之名隂數六老而八少故謂隂爻為六也霜隂氣所結盛則水凍而為冰此爻隂始生於下其端甚微而其勢必盛故其象如履霜則知堅冰之將至也夫陰陽者造化之本不能相无而消長有常亦非人所能損益也然陽主生隂主殺則其𩔖有淑慝之分焉故聖人作易於其不能相无者既以健順仁義之屬明之而无所偏主至其消長之際淑慝之分則未嘗不致其扶陽抑隂之意焉蓋所以贊化育而參天地者其㫖深矣不言其占者謹微之意已可見於象中矣
  VI: Giẫm phải sương, băng dày sắp đến. — Âm mới sinh ở dưới, mầm rất nhỏ mà thế ắt lớn: thấy dấu nhỏ thì phòng từ sớm.
[2.2] 六二直方大，不習无不利。
  BY: 柔順正固坤之也賦形有定坤之方也德合无疆坤之大也六二柔順而中正又得坤道之純者故其德内直外方而又盛大不待學習而无不利占者有其德則其占如是也
  VI: Thẳng, vuông, lớn; không tập mà không gì không lợi. — Âm nhu trung chính, được trọn đạo Khôn: trong thẳng ngoài vuông, không cần học tập gắng gượng mà không gì không lợi.
[2.3] 六三含章，可貞。或從王事，无成有終。
  BY: 六隂三陽内含章美可貞以守然居下之上不終含藏故或時出而從上之事則始雖无成而後必有終爻有此象故戒占者有此德則如此占也
  VI: Ngậm chứa vẻ đẹp, có thể giữ chính. Có lúc theo việc vua: (đầu) không thành mà (sau) có kết cục. — Âm ở ngôi dương, giấu đẹp bên trong; có lúc ra giúp việc trên, trước chưa thành, sau ắt trọn.
[2.4] 六四括囊，无咎无譽。
  BY: 括古活反譽音餘又音預○括囊言結囊口而不出也譽者過實之名謹密如是則无咎而亦无譽矣六四重隂不中故其象占如此蓋或事當謹密或時當隱遯也
  VI: Thắt miệng túi: không lỗi, không khen. — Âm ở ngôi âm, không trung: việc nên kín, thời nên ẩn; kín đáo thì không lỗi, cũng không được tiếng khen.
[2.5] 六五黃裳，元吉。
  BY: 黄中色裳下飾六五以隂居尊中順之德充諸内而見於外故其象如此而其占為大善之吉也占者德必如是則其占亦如是矣春秋傳南蒯將叛筮得此爻以為大吉子服惠伯曰忠信之事則可不然必敗外彊内温忠也和以率貞信也故曰黄裳元吉黄中之色也裳下之飾也元善之長也中不忠不得其色下不共不得其飾事不善不得其極且夫易不可以占險三者有闕筮雖當未也後蒯果敗此可以見占法矣
  VI: Xiêm vàng: rất tốt. — Âm ở ngôi tôn, đức trung thuận đầy bên trong mà hiện ra ngoài; phải có đức ấy mới ứng lời tốt.
[2.6] 上六龍戰于野，其血玄黃。
  BY: 隂盛之極至與陽爭兩敗俱傷其象如此占者如是其凶可知
  VI: Rồng đánh nhau ngoài đồng, máu đen vàng. — Âm cực thịnh thì tranh với dương; hai bên đều tổn.
[2.7] 用六利永貞。
  BY: 用六言凡筮得隂爻者皆用六而不用八亦通例也以此卦純隂而居首故𤼵之遇此卦而六爻俱變者其占如此辭蓋隂柔而不能固守變而為陽則能永貞矣故戒占者以利永貞即乾之利貞也自坤而變故不足於元亨云
  VI: Lợi giữ chính lâu dài. — Âm nhu khó giữ bền; sáu hào đều biến thành dương thì giữ chính được lâu dài.

## 3 屯
[3.1] 初九磐桓，利居貞，利建侯。
  BY: 磐步干反○磐桓難進之貌屯難之初以陽在下又居動體而上應隂柔險陷之爻故有磐桓之象然居得其正故其占利於居貞又本成卦之主以陽下隂為民所歸侯之象也故其象又如此而占者如是則利建以為侯也
  VI: Chần chừ khó tiến; lợi ở yên giữ chính, lợi được lập làm chư hầu. — Dương ở dưới các âm, đắc chính: khó tiến thì giữ chính; người sang biết hạ mình nên được dân theo.
[3.2] 六二屯如邅如，乘馬班如，匪寇婚媾，女子貞不字，十年乃字。
  BY: 邅張連反乗䋲澄反又音繩○班分布不進之貌字許嫁也禮曰女子許嫁笄而字六二隂柔中正有應於上而乗初剛故為所難而邅囘不進然初非為寇也乃求與已為婚媾耳但已守正故不之許至於十年數窮理極則妄求者去正應者合而可許矣爻有此象故因以戒占者
  VI: Khó khăn, quanh quẩn; cưỡi ngựa mà dùng dằng. Không phải giặc mà là cầu hôn. Con gái giữ chính chưa chịu hứa gả, mười năm mới gả. — Âm nhu trung chính, có ứng ở trên mà bị hào đầu cứng ép sát; giữ chính không theo, lâu rồi đúng người sẽ hợp.
[3.3] 六三即鹿无虞，惟入于林中，君子幾不如舍，往吝。
  BY: 幾音機舍音捨象同○隂柔居下不中不正上无正應妄行取困為逐鹿无虞陷入林中之象君子見幾不如舍去若往逐而不舍必致羞吝戒占者宜如是也
  VI: Đuổi hươu mà không có người dẫn đường, chỉ lạc vào rừng. Quân tử thấy cơ thì chi bằng thôi; đi thì đáng tiếc. — Âm nhu không trung không chính, trên không có ứng, liều đi tự chuốc khốn: thấy cơ thì nên bỏ.
[3.4] 六四乘馬班如，求婚媾，往，吉无不利。
  BY: 隂柔居屯不能上進故為乗馬班如之象然初九守正居下以應於已故其占為下求婚媾則吉也
  VI: Cưỡi ngựa dùng dằng, đi cầu hôn; đi thì tốt, không gì không lợi. — Âm nhu không tự tiến lên được; hào đầu giữ chính ở dưới ứng với mình: tìm xuống người hiền ấy thì tốt.
[3.5] 九五屯其膏；小貞吉，大貞凶。
  BY: 九五雖以陽剛中正居尊位然當屯之時陷於險中雖有六二正應而隂柔才弱不足以濟初九得民於下衆皆歸之九五坎體有膏潤而不得施為屯其膏之象占者以處小事則守正猶可獲吉以處大事則雖正而不免於凶
  VI: Ơn huệ bị ứ lại; việc nhỏ giữ chính thì tốt, việc lớn dù chính cũng xấu. — Dương cương trung chính ở ngôi tôn nhưng sa trong hiểm, ơn trạch không ban ra được: chỉ nên lo việc nhỏ.
[3.6] 上六乘馬班如，泣血漣如。
  BY: 隂柔无應處屯之終進无所之憂懼而已故其象如
  VI: Cưỡi ngựa dùng dằng, khóc ra máu ròng ròng. — Âm nhu không có ứng, ở cuối thời gian nan, tiến không chỗ đi, chỉ còn lo sợ: thế ấy không kéo dài được.

## 4 蒙
[4.1] 初六發蒙，利用刑人，用說桎梏，以往吝。
  BY: 説吐活反桎音質梏古毒反○以隂居下䝉之甚也占者遇此當𤼵其䝉然𤼵之之道當痛懲而暫舍之以觀其後若遂往而不舍則致羞吝矣戒占者當如是也
  VI: Mở cái dại: lợi dùng hình phạt để răn, rồi tạm tháo gông cùm; cứ phạt mãi mà đi tới thì đáng tiếc. — Âm ở dưới cùng, tối tăm nhất: răn nghiêm cho tỉnh rồi tạm tha mà xem; phạt mãi thì hỏng.
[4.2] 九二包蒙吉，納婦吉，子克家。
  BY: 九二以陽剛為内卦之主統治羣隂當𤼵䝉之任者然所治既廣物性不齊不可一㮣取必而爻之德剛而不過為能有所包容之象又以陽受隂為納婦之象又居下位而能任上事為子克家之象故占者有其德而當其事則如是而吉也
  VI: Bao dung kẻ dại: tốt; cưới vợ: tốt; con gánh vác được nhà. — Dương cương làm chủ quẻ dưới, cứng mà không quá nên bao dung được; ở dưới gánh việc trên như con đảm việc nhà.
[4.3] 六三勿用取女，見金夫，不有躬，无攸利。
  BY: 取七具反○六三隂柔不中不正女之見金夫而不能有其身之象也占者遇之則其取女必得如是之人无所利矣金夫蓋以金賂已而挑之若魯秋胡之為者
  VI: Chớ lấy người con gái này: thấy kẻ lắm tiền thì không giữ được mình; không lợi gì. — Âm nhu không trung chính, như cô gái thấy kẻ đem vàng dụ là mất mình; gắn với người như thế không lợi.
[4.4] 六四困蒙，吝。
  BY: 既逺於陽又无正應為困於䝉之象占者如是可羞吝也能求剛明之徳而親近之則可免矣
  VI: Dại mà bị vây khốn: đáng tiếc. — Xa hào dương, lại không có ứng, nên khốn trong tối tăm; biết tìm gần người sáng suốt cứng cỏi thì thoát.
[4.5] 六五童蒙，吉。
  BY: 柔中居尊下應九二純一未𤼵以聽於人故其象為童䝉而其占為如是則吉也
  VI: Trẻ dại (biết hỏi): tốt. — Âm nhu trung ở ngôi tôn, ứng xuống hào hai; thuần nhất chưa mở mà biết nghe người nên tốt.
[4.6] 上九擊蒙，不利爲寇，利禦寇。
  BY: 以剛居上治䝉過剛故為擊䝉之象然取必太過攻治太深則必反為之害惟捍其外誘以全其真純則雖過於嚴密乃為得宜故戒占者如此凡事皆然不止為誨人
  VI: Đánh vào cái dại: không lợi làm giặc, lợi chống giặc. — Dương cứng ở trên cùng, trị cái dại quá cứng; đánh quá sâu thành hại, chỉ nên chặn cám dỗ bên ngoài.

## 5 需
[5.1] 初九需于郊，利用恆，无咎。
  BY: 郊曠逺之地未近於險之象也而初九陽剛又有能恒於其所之象故戒占者能如是則无咎也
  VI: Chờ ở đồng xa; lợi giữ nếp thường, không lỗi. — Nơi xa, chưa gần hiểm; dương cương biết bền yên ở chỗ mình thì không lỗi.
[5.2] 九二需于沙，小有言，終吉。
  BY: 沙則近於險矣言語之傷亦災害之小者漸進近坎故有此象剛中能需故得終吉戒占者當如是也
  VI: Chờ trên bãi cát; hơi có lời ra tiếng vào, cuối cùng tốt. — Bãi cát đã gần hiểm, bị chút lời làm tổn; nhờ cương trung, thong thả không vội tiến nên cuối cùng tốt.
[5.3] 九三需于泥，致寇至。
  BY: 泥將陷於險矣寇則害之大者九三去險愈近而過剛不中故其象如此
  VI: Chờ trong bùn, chuốc giặc tới. — Càng gần hiểm, lại quá cứng không trung, tự chuốc hại; biết kính cẩn thì không hỏng.
[5.4] 六四需于血，出自穴。
  BY: 血者殺傷之地穴者險陷之所四交坎體入乎險矣故為需于血之象然柔得其正需而不進故又為出自穴之象占者如是則雖在傷地而終得出也
  VI: Chờ trong máu, ra khỏi hang. — Đã vào hiểm, chỗ thương tổn; nhưng âm nhu đắc chính, chờ mà không tiến, nên rồi cũng ra được.
[5.5] 九五需于酒食，貞吉。
  BY: 酒食宴樂之其言安以待之九五陽剛中正需于尊位故有此象占者如是而貞固則得吉也
  VI: Chờ trong rượu thịt: giữ chính thì tốt. — Dương cương trung chính ở ngôi tôn, yên ổn mà chờ; giữ chính bền thì tốt.
[5.6] 上六入于穴，有不速之客三人來，敬之終吉。
  BY: 隂居險極无復有需有陷而入穴之象下應九三九三與下二陽需極並進為不速客三人之象柔不能禦而能順之有敬之之象占者當陷險中然於非意之來敬以待之則得終吉也
  VI: Vào trong hang; có ba người khách không mời mà đến, kính trọng họ thì cuối cùng tốt. — Âm ở cuối hiểm, sa vào hang; ba dương dưới kéo đến, không chống nổi mà kính thuận thì cuối cùng tốt.

## 6 訟
[6.1] 初六不永所事，小有言，終吉。
  BY: 隂柔居下不能終訟故其象占如此
  VI: Không theo đuổi mãi việc tranh; hơi có lời ra tiếng vào, cuối cùng tốt. — Âm nhu ở dưới, không đủ sức kiện đến cùng; chịu chút lời qua lại rồi thôi nên cuối cùng tốt.
[6.2] 九二不克訟，歸而逋，其邑人三百戶无眚。
  BY: 逋補吳反眚生領反○九二陽剛為險之主本欲訟者也然以剛居柔得下之中而上應九五陽剛居尊勢不可敵故其象占如此邑人三百户邑之小者言自處卑約以免災患占者如是則无眚矣
  VI: Kiện không thắng, về mà lánh đi; ấp ba trăm nhà không bị vạ. — Dương cứng muốn kiện, nhưng ở dưới mà chống ngôi tôn thì thế không địch nổi; lui về, tự thu nhỏ thì tránh được vạ.
[6.3] 六三食舊德，貞厲，終吉。或從王事，无成。
  BY: 食猶食邑之食言所享也六三隂柔非能訟者故守舊居正則雖危而終吉然或出而從上之事則亦必无成功占者守常而不出則善也
  VI: Sống nhờ đức cũ; giữ chính tuy nguy mà cuối cùng tốt. Có lúc theo việc vua thì không thành công. — Âm nhu, không kiện nổi: giữ phần cũ, ở chính thì dù nguy cuối cùng cũng tốt; nếu ra theo việc người trên thì cũng không nên công: giữ nếp thường, không ra là hơn.
[6.4] 九四不克訟，復即命渝，安貞吉。
  BY: 渝以朱反○即就也命正理也渝變也九四剛而不中故有訟象以其居柔故又為不克而復就正理渝變其心安處於正之象占者如是則吉也
  VI: Kiện không thắng, quay về theo lẽ phải, đổi ý; yên giữ chính thì tốt. — Dương cứng không trung nên muốn kiện, nhưng ở ngôi âm nên dừng được, về theo lẽ phải mà yên ở chính.
[6.5] 九五訟，元吉。
  BY: 陽剛中正以居尊位聽訟而得其平者也占者遇之訟而有理必獲伸矣
  VI: Xử kiện: rất tốt. — Dương cương trung chính ở ngôi tôn, xử kiện công bằng; ai có lý gặp được ắt được minh oan.
[6.6] 上九或錫之鞶帶，終朝三褫之。
  BY: 褫敕紙反○鞶帶命服之飾褫奪也以剛居訟極終訟而能勝之故有錫命受服之象然以訟得之豈能安久故又有終朝三褫之象其占為終訟无理而或取勝然其所得終必失之聖人為戒之意深矣
  VI: Hoặc được ban đai lớn, một buổi sáng bị tước ba lần. — Cứng ở cuối thời kiện, kiện đến cùng mà thắng; được nhờ tranh thì ắt lại mất.

## 7 師
[7.1] 初六師出以律，否臧，凶。
  BY: 律法也否臧謂不善也晁氏曰否字先儒多作不是也在卦之初為師之始出師之道當謹其始以律則吉不臧則凶戒占者當謹始而守法也
  VI: Quân ra phải có kỷ luật; không nghiêm thì xấu. — Đầu thời Sư, lúc quân mới ra: phải cẩn thận từ đầu, giữ đúng phép tắc thì tốt.
[7.2] 九二在師中吉，无咎；王三錫命。
  BY: 九二在下為衆隂所歸而有剛中之徳上應於五而為所寵任故其象占如此
  VI: Ở giữa quân: tốt, không lỗi; vua ba lần ban mệnh. — Dương cương trung ở dưới, được các âm theo, trên ứng với vua nên được tin dùng, sủng ái.
[7.3] 六三師或輿尸，凶。
  BY: 輿尸謂師徒撓敗輿尸而歸也以隂居陽才弱志剛不中不正而犯非其分故其象占如此
  VI: Quân có khi chở xác về: xấu. — Âm ở ngôi dương, tài yếu mà chí cứng, không trung không chính, làm việc quá phận nên thua.
[7.4] 六四師左次，无咎。
  BY: 左次謂退舍也隂柔不中而居隂得正故其象如此全師以退賢於六三逺矣故其占如此
  VI: Quân lui đóng lại: không lỗi. — Âm nhu không trung nhưng ở ngôi âm, đắc chính: biết khó mà lui, giữ toàn quân nên không lỗi.
[7.5] 六五田有禽，利執言，无咎。長子帥師，弟子輿尸，貞凶。
  BY: 長之丈反○六五用師之主柔順而中不為兵端者也敵加於己不得已而應之故為田有禽之象而其占利以搏執而无咎也言語辭也長子九二也弟子三四也又戒占者專於委任若使君子任事而又使小人參之則是使之輿尸而歸故雖貞而亦不免於凶也
  VI: Ruộng có thú, lợi bắt lấy, không lỗi. Con trưởng cầm quân; (lại dùng) con thứ thì chở xác về, dù chính cũng xấu. — Vua mềm, giữ trung, không gây chiến, bị xâm phạm mới đánh; đã giao người giỏi thì đừng xen kẻ kém.
[7.6] 上六大君有命，開國承家，小人勿用。
  BY: 師之終順之極論功行賞之時也坤為土故有開國承家之象然小人則雖有功亦不可使之得有爵土但優以金帛可也戒行賞之人於小人則不可用此占而小人遇之亦不得用此爻也
  VI: Vua lớn có mệnh: mở nước, nối nhà; tiểu nhân chớ dùng. — Cuối thời Sư, lúc luận công ban thưởng: tiểu nhân có công thì thưởng tiền của, đừng giao đất giao quyền.

## 8 比
[8.1] 初六有孚，比之，无咎。有孚盈缶，終來有它，吉。
  BY: 缶俯九反他湯何反○比之初貴乎有信則可以无咎矣若其充實則又有他吉也
  VI: Có lòng tin mà gần nhau, không lỗi. Lòng tin đầy như vò đầy; cuối cùng còn có điều tốt khác tới. — Lúc đầu gần người, quý nhất là thành tín; lòng tin đầy đặn thì còn được cái tốt ngoài mong đợi.
[8.2] 六二比之自內，貞吉。
  BY: 柔順中正上應九五自内比外而得其貞吉之道也占者如是則正而吉矣
  VI: Gần nhau từ bên trong; giữ chính thì tốt. — Âm nhu trung chính, ứng với cửu ngũ: từ trong mà gần người trên, đúng đạo nên tốt.
[8.3] 六三比之匪人。
  BY: 隂柔不中正承乗應皆隂所比皆非其人之象其占大凶不言可知
  VI: Gần gũi với kẻ không đáng. — Âm không trung chính, trên dưới và ứng đều là âm: người mình gần đều không đúng người, xấu khỏi phải nói.
[8.4] 六四外比之，貞吉。
  BY: 以柔居柔外比九五為得其正吉之道也占者如是則正而吉矣
  VI: Gần gũi với bên ngoài (người trên, người hiền); giữ chính thì tốt. — Âm ở ngôi âm, hướng ra ngoài gần cửu ngũ là bậc hiền ở trên: đắc chính nên tốt.
[8.5] 九五顯比。王用三驅，失前禽，邑人不誡，吉。
  BY: 一陽居尊剛健中正卦之羣隂皆來比已顯其比而无私如天子不合圍開⚋面之網來者不拒去者不追故為用三驅失前禽而邑人不誡之象蓋雖私屬亦喻上意不相警備以求必得也凡此皆吉之道占者如是則吉也
  VI: Gần gũi một cách quang minh. Vua đi săn vây ba mặt, để mất con thú chạy phía trước; người trong ấp không răn nhau; tốt. — Dương cương trung chính ở ngôi tôn, mọi âm đều về; gần người công khai, đến không cự, đi không đuổi.
[8.6] 上六比之无首，凶。
  BY: 隂柔居上无以比下凶之道也故為无首之象而其占則凶也
  VI: Gần nhau mà không có đầu: xấu. — Âm nhu ở trên cùng mà không lấy gì gần kẻ dưới: không có đầu thì cũng không có kết cục.

## 9 小畜
[9.1] 初九復自道，何其咎，吉。
  BY: 復芳六反二爻同○下卦乾體本皆在上之物志欲上進而為隂所畜然初九體乾居下得正前逺於隂雖與四為正應而能自守以正不為所畜故有進復自道之象占者如是則无咎而吉也
  VI: Trở về theo đường của mình, có lỗi gì; tốt. — Dương ở dưới, đắc chính, xa âm: tuy ứng với hào bốn mà tự giữ chính, không bị kiềm, trở về đường mình.
[9.2] 九二牽復，吉。
  BY: 三陽志同而九二漸近於隂以其剛中故能與初九牽連而復亦吉道也占者如是則吉矣
  VI: Dắt nhau trở về: tốt. — Dương cương đắc trung, dù gần âm hơn vẫn cùng hào đầu dắt nhau trở về, không tự đánh mất mình.
[9.3] 九三輿說輻，夫妻反目。
  BY: 説吐活反○九三亦欲上進然剛而不中迫近於隂而又非正應但以隂陽相説而為所係畜不能自進故有輿説輻之象然以志剛故又不能平而與之爭故又為夫妻反目之象戒占者如是則不得進而有所爭也
  VI: Xe tuột nan hoa; vợ chồng trừng mắt nhau. — Cứng mà không trung, sát âm mà không phải ứng, bị kiềm không tiến được; chí cứng nên sinh tranh.
[9.4] 六四有孚，血去惕出，无咎。
  BY: 去上聲○以一隂畜衆陽本有傷害憂懼以其柔順得正虛中巽體二陽助之是有孚而血去惕出之象也无咎宜矣故戒占者亦有其徳則无咎也
  VI: Có lòng tin, máu (tổn hại) đi, sợ hãi hết; không lỗi. — Một âm kiềm cả bầy dương, vốn dễ bị hại; nhờ mềm thuận, đắc chính, lòng thành, được hai dương giúp nên thoát.
[9.5] 九五有孚攣如，富以其鄰。
  BY: 攣力専反○巽體三爻同力畜乾鄰之象也而九五居中處尊勢能有為以兼乎上下故為有孚攣固用富厚之力而以其鄰之象以猶春秋以某師之以言能左右之也占者有孚則能如是也
  VI: Có lòng tin gắn chặt, đem sự giàu có mà kéo láng giềng theo. — Dương ở giữa, ngôi tôn, đủ thế làm việc: lòng tin gắn chặt, dùng sức mình dẫn dắt người cùng phe.
[9.6] 上九既雨既處，尚德載，婦貞厲，月幾望，君子征凶。
  BY: 幾音機歸妹卦同○畜極而成隂陽和矣故為既雨既處之象蓋尊尚隂德至於積滿而然也隂加於陽故雖正亦厲然隂既盛而抗陽則君子亦不可以有行矣其占如此為戒深矣
  VI: Đã mưa, đã dừng: là do chuộng đức (âm) đến chỗ chứa đầy. Vợ dù chính cũng nguy; trăng gần rằm, quân tử đi thì xấu. — Kiềm đã tới cùng, âm dương hòa nên mưa; nhưng âm thịnh lấn dương thì quân tử không nên hành động.

## 10 履
[10.1] 初九素履，往无咎。
  BY: 以陽在下居履之初未為物遷率其素履者也占者如是則往而无咎也
  VI: Đi theo lối mộc mạc; đi thì không lỗi. — Dương ở dưới, lúc mới bước, chưa bị vật ngoài lôi kéo: cứ theo nếp vốn có mà đi thì không lỗi.
[10.2] 九二履道坦坦，幽人貞吉。
  BY: 剛中在下无應於上故為履道平坦幽獨守貞之象幽人履道而遇其占則貞而吉矣
  VI: Đường đi bằng phẳng; người ở ẩn giữ chính thì tốt. — Dương cương trung ở dưới, không có ứng trên: đường bằng, sống lặng lẽ, giữ chính, lòng không rối.
[10.3] 六三眇能視，跛能履，履虎尾，咥人，凶。武人為于大君。
  BY: 跛波我反○六三不中不正柔而志剛以此履乾必見傷害故其象如此而占者凶又為剛武之人得志而肆暴之象如秦政項籍豈能久也
  VI: Chột mà cho là thấy, què mà cho là đi; giẫm đuôi cọp, cọp cắn người: xấu. Kẻ võ biền (đắc chí) lên làm vua. — Âm không trung chính, yếu mà chí cứng, giẫm lên kẻ mạnh ắt bị hại; cậy sức mà lộng hành thì không lâu.
[10.4] 九四履虎尾，愬愬終吉。
  BY: 愬山革反音色○九四亦以不中不正履九五之剛然以剛居柔故能戒懼而得終吉
  VI: Giẫm đuôi cọp, sợ sệt cẩn trọng, cuối cùng tốt. — Cũng không trung chính mà ở sát kẻ cứng (cửu ngũ); nhờ dương ở ngôi âm nên biết răn sợ, cuối cùng tốt.
[10.5] 九五夬履，貞厲。
  BY: 夬古快反○九五以剛中正履帝位而下以兌説應之凡事必行无所疑礙故其象為夫決其履雖使得正亦危道也故其占為雖正而危為戒深矣
  VI: Bước đi quyết đoán: dù chính cũng nguy. — Cương trung chính ở ngôi vua, dưới có người vui theo, làm gì cũng không vướng; quyết quá thì dù đúng cũng nguy.
[10.6] 上九視履考祥，其旋元吉。
  BY: 視履之終以考其祥周旋无虧則得元吉占者禍福視其所履而未定也
  VI: Xem lại bước đã đi mà xét điềm lành; chu toàn không sơ sót thì rất tốt. — Cuối đường, nhìn lại cả chặng: lành dữ tùy mình đã đi thế nào; trọn vẹn không sơ sót thì rất tốt.

## 11 泰
[11.1] 初九拔茅茹以其彚，征吉。
  BY: 茹人余反彚于位反音胃否卦同○三陽在下相連而進拔茅連茹之象征行之吉也占者陽剛則其征吉矣郭璞洞林讀至彚字絶句下卦放此
  VI: Nhổ rễ cỏ tranh kéo theo cả bụi; tiến thì tốt. — Ba dương ở dưới nối nhau mà tiến như rễ tranh liền bụi: cùng người đồng chí mà tiến thì tốt.
[11.2] 九二包荒。用馮河，不遐遺；朋亡。得尚于中行。
  BY: 馮音憑○九二以剛居柔在下之中上有六五之應主乎泰而得中道者也占者能包容荒穢而果斷剛決不遺遐逺而不昵朋比則合乎此爻中行之道矣
  VI: Bao dung cả kẻ thô, dám lội qua sông, không bỏ sót người xa, không kéo bè; hợp với đạo trung. — Dương ở ngôi âm, giữa quẻ dưới, ứng với lục ngũ, làm chủ thời Thái: cương nhu đủ cả, hợp đạo trung.
[11.3] 九三无平不陂，无往不復，艱貞无咎。勿恤其孚，于食有福。
  BY: 將過於中泰將極而否欲來之時也恤憂也孚所期之信也戒占者艱難守貞則无咎而有福
  VI: Không có bằng nào mà không nghiêng, không có đi nào mà không trở lại; giữ chính trong gian khó thì không lỗi. Chớ lo điều trông đợi không thành; có phúc trong lộc ăn. — Đã quá giữa, Thái sắp tới cùng, Bĩ sắp đến: biết gian nan mà giữ chính thì không lỗi, lại có phúc.
[11.4] 六四翩翩，不富以其鄰；不戒以孚。
  BY: 已過乎中泰已極矣故三隂翩然而下復不待富而其類從之不待戒令而信也其占為有小人合交以害正道君子所當戒也隂虛陽實故几言不富者皆隂爻也
  VI: Bay chập chờn (xuống); không cần giàu mà kéo được láng giềng theo; không cần răn bảo mà tin nhau. — Thái đã quá giữa, ba âm cùng loại ùa xuống, chẳng cần mời mà theo nhau: tiểu nhân kết bè, quân tử nên phòng.
[11.5] 六五帝乙歸妹，以祉，元吉。
  BY: 以隂居尊為泰之主柔中虛已下應九二吉之道也而帝乙歸妹之時亦嘗占得此爻占者如是則有祉而元吉矣凡經以古人為言如髙宗箕子之類者皆放此
  VI: Đế Ất gả em gái, nhờ đó có phúc, rất tốt. — Âm ở ngôi tôn, mềm, trung, khiêm hư ứng xuống hào hai: người trên hạ mình hợp với người hiền dưới.
[11.6] 上六城復于隍，勿用師，自邑告命，貞吝。
  BY: 復房六反下同○泰極而否城復于隍之象戒占者不可力爭但可自守雖得其貞亦不免於羞吝
  VI: Thành đổ xuống hào; chớ dùng quân; chỉ ban lệnh trong ấp mình; dù chính cũng đáng tiếc. — Thái đến cùng thành Bĩ: đừng gắng sức tranh, chỉ nên tự giữ; dù đúng vẫn khó tránh hổ thẹn.

## 12 否
[12.1] 初六拔茅茹以其彚，貞吉。亨。
  BY: 三隂在下當否之時小人連類而進之象而初之惡則未形也故戒其貞則吉而亨蓋能如是則變而為君子
  VI: Nhổ rễ cỏ tranh kéo theo cả bụi; giữ chính thì tốt, hanh thông. — Ba âm kéo bè mà tiến, nhưng hào đầu cái xấu chưa lộ: biết giữ chính thì đổi thành quân tử, nên tốt.
[12.2] 六二包承，小人吉，大人否。亨。
  BY: 隂柔而中正小人而能包容承順乎君子之象小人之吉道也故占者小人如是則吉大人則當安守其否而後道亨蓋不可以彼包承於我而自失其守也
  VI: Bao bọc, chiều theo: tiểu nhân thì tốt; bậc đại nhân (cam chịu) bế tắc thì hanh thông. — Âm nhu trung chính: tiểu nhân biết chiều thuận người trên nên tốt; bậc đại nhân đừng vì được chiều mà mất mình.
[12.3] 六三包羞。
  BY: 以隂居陽而不中正小人志於傷善而未能也故為包羞之象然以其未𤼵故无凶咎之戒
  VI: Bao chứa sự hổ thẹn. — Âm ở ngôi dương, không trung chính: tiểu nhân muốn hại người tốt mà chưa làm được, ôm nỗi hổ thẹn.
[12.4] 九四有命，无咎，疇離祉。
  BY: 否過中矣將濟之時也九四以陽居隂不極其剛故其占為有命无咎而疇類三陽皆獲其福也命謂天命
  VI: Có mệnh trời, không lỗi; bạn cùng loại đều được phúc. — Bĩ đã quá nửa, sắp qua; dương ở ngôi âm, không quá cứng: hợp mệnh trời, ba dương cùng được phúc.
[12.5] 九五休否，大人吉。其亡其亡，繫于苞桑。
  BY: 苞與包同古易作包○陽剛中正以居尊位能休時之否大人之事也故此爻之占大人遇之則吉然又當戒懼如繫辭傳所云也
  VI: Dừng được bế tắc: bậc đại nhân thì tốt. (Luôn nhủ) “sắp mất rồi, sắp mất rồi” thì vững như buộc vào bụi dâu. — Dương cương trung chính ở ngôi tôn, chặn được thời bế tắc; vẫn phải luôn lo sợ thì mới vững.
[12.6] 上九傾否，先否後喜。
  BY: 以陽剛居否極能傾時之否者也其占為先否後喜
  VI: Lật đổ bế tắc: trước bế tắc, sau vui. — Dương cương ở cuối thời Bĩ, đủ sức lật đổ bế tắc: trước còn tắc, sau thì vui.

## 13 同人
[13.1] 初九同人于門，无咎。
  BY: 同人之初未有私主以剛在下上无係應可以无咎故其象占如此
  VI: Cùng người ngay ở cửa: không lỗi. — Lúc đầu cùng người, chưa thiên riêng ai; dương ở dưới, trên không có ứng ràng buộc nên không lỗi.
[13.2] 六二同人于宗，吝。
  BY: 宗黨也六二雖中且正然有應於上不能大同而係於私吝之道也故其象占如此
  VI: Cùng người trong họ (phe mình): đáng tiếc. — Tuy trung chính nhưng có ứng riêng ở trên, không cùng được rộng mà vướng tình riêng: đáng tiếc.
[13.3] 九三伏戎于莽，升其高陵，三歲不興。
  BY: 莽莫蕩反○剛而不中上无正應欲同於二而非其正懼九五之見攻故有此象
  VI: Phục binh trong bụi rậm, lên gò cao; ba năm không dấy lên được. — Cứng không trung, không có ứng, muốn giành hào hai trái lẽ, sợ cửu ngũ đánh: rình mãi mà không dám dấy.
[13.4] 九四乘其墉，弗克攻，吉。
  BY: 墉音庸○剛不中正又无應與亦欲同於六二而為三所隔故為乗墉以攻之象然以剛居柔故有自反而不克攻之象占者如是則是能改過而得吉也
  VI: Đã lên tường thành mà không đánh: tốt. — Cũng muốn giành hào hai, nhưng dương ở ngôi âm nên biết xét lẽ phải mà dừng: biết sửa lỗi nên tốt.
[13.5] 九五同人，先號咷而後笑。大師克相遇。
  BY: 號户羔反咷道刀反旅卦同○五剛中正二以柔中正相應於下同心者也而為三四所隔不得其同然義理所同物不得而間之故有此象然六二柔弱而三四剛強故必用大師以勝之然後得相遇也
  VI: Cùng người: trước kêu khóc, sau cười; quân lớn thắng rồi gặp nhau. — Cửu ngũ và lục nhị đồng lòng mà bị hai dương ở giữa ngăn; phải dùng sức lớn thắng chúng mới gặp nhau.
[13.6] 上九同人于郊，无悔。
  BY: 居外无應物莫與同然亦可以无悔故其象占如此郊在野之内未至於曠逺但荒僻无與同
  VI: Cùng người nơi ngoài thành: không hối. — Ở xa, chưa cùng được rộng, nhưng không có gì phải hối.

## 14 大有
[14.1] 初九无交害，匪咎，艱則无咎。
  BY: 雖當大有之時然以陽居下上无係應而在事初未涉乎害者也何咎之有然亦必艱以處之則无咎戒占者宜如是也
  VI: Không dính đến điều hại, chẳng phải lỗi; biết gian khó thì không lỗi. — Dương ở dưới, không ứng ràng buộc, việc mới bắt đầu nên chưa dính hại; vẫn phải giữ lòng gian khó.
[14.2] 九二大車以載，有攸往，无咎。
  BY: 剛中在下得應乎上為大車以載之象有所往而如是可以无咎矣占者必有此德乃應其占也
  VI: Xe lớn để chở; có chỗ đi; không lỗi. — Dương cương trung ở dưới, được vua ứng: như xe lớn chở nặng, đi đâu cũng không lỗi.
[14.3] 九三公用亨于天子，小人弗克。
  BY: 亨春秋傳作享謂朝獻也古者亨通之亨享獻之享烹餁之烹皆作亨字九三居下之上公侯之象剛而得正上有六五之君虛中下賢故為亨于天子之象占者有其德則其占如是小人无剛正之徳則雖得此爻不能當也
  VI: Bậc công chầu dâng lễ lên thiên tử (Chu Hi: 亨 đọc là 享); tiểu nhân không kham nổi. — Dương đắc chính, đứng đầu quẻ dưới như bậc công hầu, được vua trọng hiền; tiểu nhân thiếu đức ấy không kham nổi.
[14.4] 九四匪其彭，无咎。
  BY: 彭蒲光反音旁○彭字音義未詳程傳曰盛貌理或當然六五柔中之君九四以剛近之有僭逼之嫌然以其處柔也故有不極其盛之象而得无咎戒占者宜如是也
  VI: Không (để) quá thịnh: không lỗi. — Dương cứng sát vua mềm, dễ mang tiếng lấn; nhờ ở ngôi âm nên không đẩy sự thịnh tới cùng, không lỗi.
[14.5] 六五厥孚交如，威如；吉。
  BY: 大有之世柔順而中以處尊位虛己以應九二之賢而上下歸之是其孚信之交也然君道貴剛太柔則廢當以威濟之則吉故其象占如此亦戒辭也
  VI: Lòng tin giao nhau, lại có uy: tốt. — Vua mềm, trung, khiêm hư ứng người hiền nên trên dưới tin theo; nhưng quá mềm thì bị nhờn, cần thêm uy.
[14.6] 上九自天祐之，吉无不利。
  BY: 大有之世以剛居上而能下從六五是能履信思順而尚賢也滿而不溢故其占如
  VI: Từ trời giúp đỡ: tốt, không gì không lợi. — Dương ở trên cùng mà biết thuận theo vua, giữ tin, chuộng hiền, đầy mà không tràn nên được trời giúp.

## 15 謙
[15.1] 初六謙謙君子，用涉大川，吉。
  BY: 以柔處下謙之至也君子之行也以此涉難何往不濟故占者如是則利以涉川也
  VI: Khiêm rồi lại khiêm, người quân tử; dùng để vượt sông lớn: tốt. — Âm nhu ở dưới cùng, khiêm đến tột; lấy đức ấy vượt hiểm thì đi đâu cũng qua.
[15.2] 六二鳴謙，貞吉。
  BY: 柔順中正以謙有聞正而且吉者也故其占如此
  VI: Khiêm vang ra ngoài; giữ chính thì tốt. — Âm nhu trung chính, khiêm từ trong lòng nên tiếng khiêm lan ra; đã chính lại tốt.
[15.3] 九三勞謙君子，有終吉。
  BY: 卦唯一陽居下之上剛而得正上下所歸有功勞而能謙尤人所難故有終而吉占者如是則如其應矣
  VI: Có công lao mà khiêm, người quân tử có kết quả: tốt. — Dương duy nhất, đắc chính, trên dưới đều quy về; có công mà vẫn khiêm, điều khó ấy làm muôn dân phục.
[15.4] 六四无不利，撝謙。
  BY: 撝呼囘反與揮同○柔而得正上而能下其占无不利矣然居九三之上故戒以更當𤼵揮其謙以示不敢自安之意也
  VI: Không gì không lợi; phát huy sự khiêm. — Âm đắc chính, ở trên biết hạ mình nên không gì không lợi; nhưng ngồi trên người có công nên càng phải khiêm.
[15.5] 六五不富，以其鄰，利用侵伐，无不利。
  BY: 以柔居尊在上而能謙者也故為不富而能以其鄰之象蓋從之者衆矣猶有未服者則利以征之而於他事亦无不利人有是德則如其占也
  VI: Không giàu mà kéo được láng giềng theo; lợi dùng để đánh kẻ chưa phục; không gì không lợi. — Âm ở ngôi tôn mà khiêm nên người theo đông; còn kẻ không phục thì đánh: khiêm không phải là yếu.
[15.6] 上六鳴謙，利用行師，征邑國。
  BY: 謙極有聞人之所與故可用行師然以其質柔而无位故可以征已之邑國而已
  VI: Khiêm vang ra ngoài; lợi dùng quân, đánh ấp nước (của mình). — Khiêm đến cùng, tiếng vang, người theo; nhưng mềm yếu, không có ngôi, chỉ đủ sức sửa trị ấp nước của mình.

## 16 豫
[16.1] 初六鳴豫，凶。
  BY: 隂柔小人上有强援得時主事故不勝其豫而以自鳴凶之道也故其占如此卦之得名本為和樂然卦辭為衆樂之義爻辭除九四與卦同外皆為自樂所以有吉凶之異
  VI: Khoe niềm vui: xấu. — Âm nhu tiểu nhân, trên có chỗ dựa mạnh (cửu tứ), đắc thời nên vui quá mà tự khoe: đường xấu.
[16.2] 六二介于石，不終日，貞吉。
  BY: 豫雖主樂然易以溺人溺則反而憂矣卦獨此爻中而得正是上下皆溺於豫而獨能以中正自守其介如石也其徳安靜而堅確故其思慮明審不俟終日而見凡事之幾微也大學曰安而后能慮慮而后能得意正如此占者如是則正而吉矣
  VI: Vững như đá, không đợi hết ngày (đã thấy cơ); giữ chính thì tốt. — Cả quẻ chìm trong vui, riêng hào này trung chính tự giữ, vững như đá, sáng suốt thấy cơ sớm.
[16.3] 六三盱豫，悔。遲有悔。
  BY: 盱況于反○盱上視也隂不中正而近於四四為卦主故六三上視於四而下溺於豫宜有悔者也故其象如此而其占為事當速悔若悔之遲則必有悔也
  VI: Ngước nhìn người trên mà vui: (phải) hối (ngay); chậm thì có hối. — Âm không trung chính, sát hào bốn chủ quẻ, ngóng lên mà chìm trong vui: phải sửa ngay, chậm là ân hận.
[16.4] 九四由豫，大有得。勿疑。朋盍簪。
  BY: 簪側林反○九四卦之所由以為豫者也故其象如此而其占為大有得然又當至誠不疑則朋類合而從之矣故又因而戒之簪聚也又速也
  VI: Mọi người nhờ mình mà vui; được nhiều. Chớ ngờ; bạn bè tụ lại như tóc được cài trâm. — Một dương làm chủ, niềm vui cả quẻ do đây mà có; phải chí thành không ngờ thì bạn bè mới hợp về.
[16.5] 六五貞疾，恆不死。
  BY: 當豫之時以柔居尊沈溺於豫又乗九四之剛衆不附而處勢危故為貞疾之象然以其得中故又為恒不死之象即象而觀占在其中矣
  VI: Bệnh dai dẳng, lâu mà không chết. — Bệnh là ẩn dụ: ở ngôi cao mà chìm trong vui, cưỡi trên kẻ mạnh, người không theo; nhờ giữ trung nên chưa mất.
[16.6] 上六冥豫，成有渝，无咎。
  BY: 渝以朱反○以隂柔居豫極為昏冥於豫之象以其動體故又為其事雖成而能有渝之象戒占者如是則能補過而无咎所以廣遷善之門也
  VI: Mê muội trong vui: đã thành mà biết đổi thì không lỗi. — Âm nhu ở cuối thời vui, tối mê; nhưng ở thể động nên còn đổi được: biết sửa thì không lỗi.

## 17 隨
[17.1] 初九官有渝，貞吉。出門交有功。
  BY: 卦以物隨為義爻以隨物為義初九以陽居下為震之主卦之所以為隨者也既有所隨則有所偏主而變其常矣惟得其正則吉又當出門以交不私其隨則有功也故其象占如此亦因以戒之
  VI: Chủ ý có thay đổi; giữ chính thì tốt. Ra cửa giao thiệp thì có công. — Dương ở dưới, đã theo thì dễ thiên lệch: theo điều chính, ra ngoài giao rộng, không theo vì riêng tư.
[17.2] 六二係小子，失丈夫。
  BY: 初陽在下而近五陽正應而逺二隂柔不能自守以須正應故其象如此凶吝可知不假言矣
  VI: Buộc theo đứa trẻ, mất người trượng phu. — Âm nhu không tự giữ để chờ chính ứng (hào 5), bám hào 1 gần bên: theo cái nhỏ, mất cái lớn.
[17.3] 六三係丈夫，失小子。隨，有求得利，居貞。
  BY: 丈夫謂九四小子亦謂初也三近係四而失於初其象與六二正相反四陽當任而已隨之有求必得然非正應故有不正而為邪媚之嫌故其占如此而又戒以居貞也
  VI: Buộc theo người trượng phu, mất đứa trẻ. Theo thì cầu được; lợi ở yên giữ chính. — Gần hào 4 dương đang nắm việc nên cầu được; nhưng không phải chính ứng, dễ thành cầu cạnh: phải giữ chính.
[17.4] 九四隨有獲，貞凶。有孚在道，以明，何咎。
  BY: 九四以剛居上之下與五同德故其占隨而有獲然勢陵於五故雖正而凶惟有孚在道而明則上安而下從之可以无咎也占者當時之任宜審此戒
  VI: Theo mà có thu được: dù chính cũng xấu. Có lòng tin, ở trong đạo, lấy sáng suốt (mà xử) thì có lỗi gì. — Dương cứng sát dưới hào 5, được việc mà thế lấn người trên; thành tín, sáng suốt thì trên yên dưới theo.
[17.5] 九五孚于嘉，吉。
  BY: 陽剛中正下應中正是信于善也占者如是其吉宜矣
  VI: Tin vào điều tốt đẹp: tốt. — Dương cứng trung chính, ứng với hào 2 cũng trung chính: tin theo điều thiện thì tốt là lẽ đương nhiên.
[17.6] 上六拘係之，乃從維之。王用亨于西山。
  BY: 居隨之極隨之固結而不可解者也誠意之極可通神明故其占為王用亨于西山亨亦當作祭享之享自周而言岐山在西凡筮祭山川者得之其誠意如是則吉也
  VI: Ràng buộc lấy, lại theo mà níu chặt; vua dùng (lòng thành ấy) tế ở núi Tây (Chu Hi đọc 亨 là 享: tế). — Cuối thời Tùy, theo nhau gắn chặt không gỡ; lòng thành đến cực thì thông cả thần minh (tế lễ là hình ảnh).

## 18 蠱
[18.1] 初六幹父之蠱，有子考，无咎，厲終吉。
  BY: 幹如木之幹枝葉之所附而立者也蠱者前人已壊之緒故諸爻皆有父母之象子能幹之則飭治而振起矣初六蠱未深而事易濟故其占為有子則能治蠱而考得无咎然亦危矣戒占者宜如是又知危而能戒則終吉也
  VI: Sửa cái hỏng của cha; có con (như thế) thì cha (đã khuất) không lỗi; nguy, (biết nguy mà răn) thì cuối cùng tốt. — Hỏng còn nông, việc dễ xong: con sửa được thì cha khỏi lỗi; vẫn phải biết nguy mà giữ.
[18.2] 九二幹母之蠱，不可貞。
  BY: 九二剛中上應六五子幹母蠱而得中之象以剛承柔而治其壞故又戒以不可堅貞言當巽以入之也
  VI: Sửa cái hỏng của mẹ; không thể cứng cỏi cố chấp. — Dương cứng ở giữa, sửa việc của người mềm yếu: phải khéo léo thấm dần, đừng cứng rắn.
[18.3] 九三幹父之蠱，小有悔，无大咎。
  BY: 過剛不中故小有悔巽體得正故无大咎
  VI: Sửa cái hỏng của cha; hơi có hối, không lỗi lớn. — Dương ở chỗ dương, quá cứng, không trung nên hơi có hối; nhưng đắc chính nên không lỗi lớn.
[18.4] 六四裕父之蠱，往見吝。
  BY: 以隂居隂不能有為寛裕以治蠱之象也如是則蠱将日深故往則見吝戒占者不可如是也
  VI: Nới lỏng (để mặc) cái hỏng của cha; cứ thế mà đi thì thấy đáng tiếc. — Âm ở chỗ âm, yếu không làm nổi, xử lỏng tay thì cái hỏng ngày một sâu.
[18.5] 六五幹父之蠱，用譽。
  BY: 柔中居尊而九二承之以徳以此幹蠱可致聞譽故其象占如此
  VI: Sửa cái hỏng của cha, được khen. — Mềm, trung, ở ngôi tôn, có hào 2 lấy đức giúp: sửa việc thì được tiếng tốt.
[18.6] 上九不事王侯，高尚其事。
  BY: 剛陽居上在事之外故為此象而占與戒皆在其中矣
  VI: Không thờ vua chúa, giữ cao việc của mình. — Dương cứng ở trên cùng, đứng ngoài việc đời: giữ chí cao, không màng phụng sự quyền thế.

## 19 臨
[19.1] 初九咸臨，貞吉。
  BY: 卦唯二陽徧臨四隂故二爻皆有咸臨之象初九剛而得正故其占為貞吉
  VI: Cùng đến khắp (hai dương cùng tới bốn âm): giữ chính thì tốt. — Dương cứng mà đắc chính, cùng hào 2 tiến tới khắp các âm: giữ chính thì tốt.
[19.2] 九二咸臨，吉无不利。
  BY: 剛得中而勢上進故其占吉而无不利也
  VI: Cùng đến khắp: tốt, không gì không lợi. — Dương cứng đắc trung, thế đang tiến lên: tốt mà không gì không lợi.
[19.3] 六三甘臨，无攸利。既憂之，无咎。
  BY: 隂柔不中正而居下之上為以甘說臨人之象其占固无所利然能憂而改之則无咎也勉人遷善為教深矣
  VI: Đến bằng lời ngọt: không lợi gì; đã biết lo mà sửa thì không lỗi. — Âm nhu không trung chính, ở trên quẻ dưới, lấy ngọt ngào lấy lòng người; biết lo mà sửa thì hết lỗi.
[19.4] 六四至臨，无咎。
  BY: 處得其位下應初九相臨之至宜无咎者也
  VI: Đến gần hết mực: không lỗi. — Âm ở chỗ âm, đắc vị, ứng với hào 1 ở dưới: gần gũi hết mực nên không lỗi.
[19.5] 六五知臨，大君之宜，吉。
  BY: 知音智○以柔居中下應九二不自用而任人乃知之事而大君之宜吉之道也
  VI: Đến bằng trí sáng: là lẽ nên của bậc vua lớn; tốt. — Mềm mà trung, ở ngôi tôn, không tự dùng mình mà giao việc cho người giỏi (hào 2): đó là trí.
[19.6] 上六敦臨，吉无咎。
  BY: 居卦之上處臨之終敦厚於臨吉而无咎之道也故其象占如此
  VI: Đến bằng lòng đôn hậu: tốt, không lỗi. — Ở trên cùng, cuối thời Lâm mà vẫn đôn hậu với người dưới: tốt, không lỗi.

## 20 觀
[20.1] 初六童觀，小人无咎，君子吝。
  BY: 卦以觀示為義據九五為主也爻以觀瞻為義皆觀乎九五也初六隂柔在下不能逺見童觀之象小人之道君子之羞也故其占在小人則无咎君子得之則可羞矣
  VI: Xem như trẻ con: tiểu nhân thì không lỗi, quân tử thì đáng tiếc. — Âm nhu ở dưới cùng, không nhìn được xa: với người thường chẳng sao, với quân tử là điều đáng thẹn.
[20.2] 六二闚觀，利女貞。
  BY: 隂柔居内而觀乎外闚觀之象女子之正也故其占如此丈夫得之則非所利矣
  VI: Xem lén qua khe cửa: lợi cho con gái giữ chính. — Âm nhu ở trong nhìn ra: hợp phận người nữ theo quan niệm xưa; bậc trượng phu nhìn hẹp như thế thì không lợi.
[20.3] 六三觀我生，進退。
  BY: 我生我之所行也六三居下之上可進可退故不觀九五而獨觀已所行之通塞以為進退占者宜自審也
  VI: Xem việc mình làm mà tiến lui. — Ở trên quẻ dưới, tiến lui đều được: xét việc mình làm thông hay tắc rồi mới quyết tiến lui.
[20.4] 六四觀國之光，利用賓于王。
  BY: 六四最近於五故有此象其占為利於朝覲仕進也
  VI: Xem vẻ sáng của nước, lợi làm khách của vua. — Ở sát hào 5, thấy rõ vẻ sáng của nước: lợi ra làm việc, được vua đãi như khách.
[20.5] 九五觀我生，君子无咎。
  BY: 九五陽剛中正以居尊位其下四隂仰而觀之君子之象也故戒居此位得此占者當觀已所行必其陽剛中正亦如是焉則得无咎也
  VI: Xem việc mình làm: quân tử thì không lỗi. — Ở ngôi tôn, bốn âm ngửa trông: tự xét việc mình có thật dương cứng trung chính thì mới không lỗi.
[20.6] 上九觀其生，君子无咎。
  BY: 上九陽剛居尊位之上雖不當事任而亦為下所觀故其戒辭略與五同但以我為其小有主賔之異耳
  VI: Xem việc làm của người ấy (tức tự xét mình, ở thế khách): quân tử thì không lỗi. — Dương cứng ở trên ngôi tôn, không giữ việc mà vẫn bị người dưới trông vào: cũng phải tự xét như hào 5.

## 21 噬嗑
[21.1] 初九屨校滅趾，无咎。
  BY: 校音教○初上无位為受刑之象中四爻為用刑之象初在卦始罪薄過小又在卦下故為屨校滅趾之象止惡於初故得无咎占者小傷而无咎
  VI: Đeo cùm che mất ngón chân: không lỗi. — Ở đầu quẻ, tội nhẹ lỗi nhỏ, bị răn sớm nên ngăn được điều ác từ đầu.
[21.2] 六二噬膚滅鼻，无咎。
  BY: 祭有膚鼎蓋肉之柔脆噬而易嗑者六二中正故其所治如噬膚之易然以柔乗剛故雖甚易亦不免於傷滅其鼻占者雖傷而終无咎也
  VI: Cắn thịt mềm ngập mũi: không lỗi. — Trung chính nên xử việc dễ như cắn thịt mềm; cưỡi trên dương cứng nên hơi tổn, cuối cùng không lỗi.
[21.3] 六三噬腊肉，遇毒；小吝，无咎。
  BY: 腊音昔○腊肉謂獸腊全體骨而為之者堅韌之物也隂柔不中正治人而人不服為噬腊遇毒之象占雖小吝然時當噬嗑於義為无咎也
  VI: Cắn thịt khô, gặp độc: hơi đáng tiếc, không lỗi. — Âm nhu không trung chính, trị người mà người không phục; nhưng đúng thời phải trị nên không lỗi.
[21.4] 九四噬乾胏，得金矢，利艱貞，吉。
  BY: 乾音干胏緇美反○胏肉之帶骨者與胾通周禮獄訟入鈞金束矢而後聴之九四以剛居柔得用刑之道故有此象言所噬愈堅而得聴訟之宜也然必利於艱難正固則吉戒占者宜如是也
  VI: Cắn thịt khô có xương, được vàng và tên (theo Chu lễ, người đi kiện phải nộp vàng và bó tên); lợi giữ chính trong gian khó: tốt. — Dương ở chỗ âm, đúng đạo dùng hình: việc càng khó càng phải bền chính mới tốt.
[21.5] 六五噬乾肉，得黃金，貞厲，无咎。
  BY: 噬乾肉難於膚而易於腊胏者也黄中色金亦謂鈞金六五柔順而中以居尊位用刑於人人无不服故有此象然必貞厲乃得无咎亦戒占者之辭也
  VI: Cắn thịt khô, được vàng; giữ chính, biết nguy: không lỗi. — Mềm, trung, ở ngôi tôn, dùng hình thì người phục; vẫn phải chính và lo nguy mới khỏi lỗi.
[21.6] 上九何校滅耳，凶。
  BY: 何何可反○何負也過極之陽在卦之上惡極罪大凶之道也故其象占如此
  VI: Mang gông che mất tai: xấu. — Dương quá cực ở cuối quẻ, ác chồng tội lớn; vì tai không chịu nghe răn từ sớm.

## 22 賁
[22.1] 初九賁其趾，舍車而徒。
  BY: 舍音捨○剛徳明體自賁於下為舍非道之車而安於徒步之象占者自處當如是也
  VI: Trang sức ngón chân, bỏ xe mà đi bộ. — Dương cứng ở dưới, tự trang sức bằng nghĩa: bỏ xe không chính đáng, yên lòng đi bộ.
[22.2] 六二賁其須。
  BY: 二以隂柔居中正三以陽剛而得正皆无應與故二附三而動有賁須之象占者宜從上之陽剛而動也
  VI: Trang sức bộ râu. — Âm nhu không có ứng, bám theo hào 3 dương cứng mà động, như râu theo cằm.
[22.3] 九三賁如濡如，永貞吉。
  BY: 一陽居二隂之間得其賁而潤澤者也然不可溺於所安故有永貞之戒
  VI: Trang sức rực rỡ, mượt mà; giữ chính lâu dài thì tốt. — Một dương giữa hai âm, được tô điểm thấm nhuần; nhưng chớ đắm vào chỗ yên, phải giữ chính lâu dài.
[22.4] 六四賁如皤如，白馬翰如，匪寇婚媾。
  BY: 皤白波反○皤白也馬人所乗人白則馬亦白矣四與初相賁者乃為九三所隔而不得遂故皤如而其往求之心如飛翰之疾也然九三剛正非為寇者也乃求婚媾耳故其象如此
  VI: Trang sức mà trắng trơn; ngựa trắng như bay; không phải giặc, mà là cầu hôn. — Muốn cùng hào 1 tô điểm cho nhau mà bị hào 3 ngăn; hào 3 cương chính, không phải giặc, chỉ cầu thân.
[22.5] 六五賁于丘園，束帛戔戔，吝，終吉。
  BY: 戔在千反又音牋○六五柔中為賁之主敦本尚實得賁之道故有丘園之象然隂性吝嗇故有束帛戔戔之象束帛薄物戔戔淺小之意人而如此雖可羞吝然禮奢寧儉故得終吉
  VI: Trang sức nơi vườn đồi; tấm lụa mỏng ít ỏi; đáng tiếc, cuối cùng tốt. — Mềm mà trung, chuộng gốc thật; lễ mỏng có chút đáng thẹn, nhưng thà kiệm hơn xa hoa nên cuối cùng tốt.
[22.6] 上九白賁，无咎。
  BY: 賁極反本復於无色善補過矣故其象占如此
  VI: Trang sức bằng màu trắng: không lỗi. — Trang sức đến cùng thì quay về gốc, không màu mè: biết sửa lỗi nên không lỗi.

## 23 剝
[23.1] 初六剝牀以足，蔑貞凶。
  BY: 剝自下起滅正則凶故其占如此蔑滅也
  VI: Bóc giường từ chân; diệt sự chính: xấu. — Âm bắt đầu bóc từ dưới; chính đạo bị diệt thì xấu: thấy mầm hỏng phải lo sớm.
[23.2] 六二剝牀以辨，蔑貞凶。
  BY: 辨音辦○辨牀幹也進而上矣
  VI: Bóc giường tới khung giường; diệt sự chính: xấu. — Sự bóc đã lan lên cao hơn; chính đạo bị diệt thì xấu.
[23.3] 六三剝之，无咎。
  BY: 衆隂方剝陽而已獨應之去其黨而從正无咎之道也占者如是則得无咎
  VI: Ở giữa lúc bóc mà (lìa phe bóc): không lỗi. — Cả bầy âm đang bóc dương, riêng hào này ứng với dương trên: bỏ bè đảng mà theo chính.
[23.4] 六四剝牀以膚，凶。
  BY: 隂禍切身故不復言蔑貞而直言凶
  VI: Bóc giường tới da thịt: xấu. — Bóc đã chạm tới thân, họa sát mình, nên nói thẳng là xấu.
[23.5] 六五貫魚，以宮人寵，无不利。
  BY: 魚隂物宫人隂之美而受制於陽者也五為衆隂之長當率其類受制於陽故有此象而占者如是則无不利也
  VI: Xâu cá (dẫn đàn âm), được yêu như cung nhân: không gì không lợi. — Đứng đầu bầy âm, dẫn cả bầy chịu phục dương như cung nhân theo vua: không gì không lợi.
[23.6] 上九碩果不食，君子得輿，小人剝廬。
  BY: 一陽在上剝未盡而能復生君子在上則為衆隂所載小人居之則剝極於上自失所覆而无復碩果得輿之象矣取象既明而君子小人其占不同聖人之情益可見矣
  VI: Quả lớn không bị ăn; quân tử được xe, tiểu nhân bóc mất nhà. — Một dương còn trên cùng, chưa bị bóc hết, sẽ sinh lại; quân tử được dân nâng đỡ, tiểu nhân tự mất chỗ che.

## 24 復
[24.1] 初九不遠復，无祗悔，元吉。
  BY: 祗音其○一陽復生於下復之主也祗抵也又居事初失之未逺能復於善不抵於悔大善而吉之道也故其象占如此
  VI: Đi chưa xa đã trở lại, không đến nỗi hối, rất tốt. — Một dương mới sinh làm chủ quẻ: lỡ chưa xa đã quay về điều thiện, chưa đến mức phải hối.
[24.2] 六二休復，吉。
  BY: 柔順中正近於初九而能下之復之休美吉之道也
  VI: Trở lại một cách tốt đẹp (gần người nhân): tốt. — Mềm thuận trung chính, gần hào 1 mà biết hạ mình theo người nhân: quay về đẹp đẽ.
[24.3] 六三頻復，厲无咎。
  BY: 以隂居陽不中不正又處動極復而不固屢失屢復之象屢失故危復則无咎故其占又如此
  VI: Trở lại nhiều lần: nguy, không lỗi. — Không trung chính, ở cuối thể động: lỡ rồi quay, quay rồi lỡ; lỡ nhiều thì nguy, quay lại thì không lỗi.
[24.4] 六四中行獨復。
  BY: 四處羣隂之中而獨與初應為與衆俱行而獨能從善之象當此之時陽氣甚微未足以有為故不言吉然理所當然吉凶非所論也董子曰仁人者正其誼不謀其利明其道不計其功於剝之六三及此爻見之
  VI: Đi giữa đám đông mà một mình trở lại. — Ở giữa bầy âm mà riêng ứng với hào 1: đi cùng mọi người nhưng một mình theo điều thiện.
[24.5] 六五敦復，无悔。
  BY: 以中順居尊而當復之時敦復之象无悔之道也
  VI: Trở lại một cách đôn hậu: không hối. — Trung, thuận, ở ngôi tôn đúng lúc trở lại: quay về đôn hậu nên không hối.
[24.6] 上六迷復，凶，有災眚。用行師，終有大敗，以其國君，凶；至于十年，不克征。
  BY: 眚生領反○以隂柔居復終終迷不復之象凶之道也故其占如此以猶及也
  VI: Mê không trở lại: xấu, có tai vạ. Dùng quân thì cuối cùng thua lớn, vạ đến vua nước mình: xấu; đến mười năm không đánh được. — Âm nhu ở cuối thời Phục, mê mãi không quay về: hỏng lâu dài, khó gượng lại.

## 25 无妄
[25.1] 初九无妄，往吉。
  BY: 以剛在内誠之主也如是而往其吉可知故其象占如此
  VI: Không càn bậy: đi thì tốt. — Dương cứng làm chủ bên trong, lòng thật: cứ thế mà đi thì tốt.
[25.2] 六二不耕穫，不菑畬，則利有攸往。
  BY: 菑側其反畬音餘○柔順中正因時順理而无私意期望之心故有不耕穫不菑畬之象言其无所為於前无所冀於後也占者如是則利有所往矣
  VI: Không cày, không (mong) gặt; không vỡ đất, không (mong) ruộng thục; thì lợi có chỗ đi. — Mềm thuận trung chính, theo thời theo lẽ, không mưu trước, không mong sau: như thế đi đâu cũng lợi.
[25.3] 六三无妄之災，或繫之牛，行人之得，邑人之災。
  BY: 卦之六爻皆无妄者也六三處不得正故遇其占者无故而有災如行人牽牛以去而居者反遭詰捕之擾也
  VI: Tai vạ không do mình: có người buộc con bò, người qua đường dắt đi, người trong ấp chịu vạ. — Ở chỗ không chính nên gặp vạ vô cớ, như bò bị dắt mất mà người ở lại bị tra hỏi.
[25.4] 九四可貞，无咎。
  BY: 陽剛乾體下无應與可固守而无咎不可以有為之占也
  VI: Có thể giữ chính: không lỗi. — Dương cứng, thể Càn, dưới không ứng: giữ vững chỗ mình thì không lỗi, chưa nên làm gì lớn.
[25.5] 九五无妄之疾，勿藥有喜。
  BY: 乾剛中正以居尊位而下應亦中正无妄之至也如是而有疾勿藥而自愈矣故其象占如此
  VI: Bệnh không do mình làm, chớ dùng thuốc, sẽ có vui. — Ẩn dụ: rắc rối không do lỗi mình thì đừng vội sửa cái đang đúng.
[25.6] 上九无妄，行有眚，无攸利。
  BY: 上九非有妄也但以其窮極而不可行耳故其象占如此
  VI: Không càn bậy mà (cứ) đi thì có tai vạ, không lợi gì. — Không phải có lỗi, chỉ vì đã ở chỗ cùng cực, không đi được nữa: nên dừng.

## 26 大畜
[26.1] 初九有厲利已。
  BY: 已夷止反○乾之三陽為艮所止故内外之卦各取其義初九為六四所止故其占往則有危而利於止也
  VI: Có nguy, lợi dừng lại. — Bị hào 4 kìm lại: tiến thì nguy, dừng thì lợi.
[26.2] 九二輿說輹。
  BY: 說吐活反輹音服又音福○九二亦為六五所畜以其處中故能自止而不進有此象也
  VI: Xe tháo bộ nối trục. — Bị hào 5 kìm, nhờ ở giữa nên biết tự dừng, không cố tiến.
[26.3] 九三良馬逐，利艱貞。曰閑輿衛，利有攸往。
  BY: 三以陽居健極上以陽居畜極極而通之時也又皆陽爻故不相畜而俱進有良馬逐之象焉然過剛鋭進故其占必戒以艱貞閑習乃利於有往也曰當為日月之日
  VI: Ngựa tốt đuổi nhau; lợi giữ chính trong gian khó. Hằng ngày (Chu Hi đọc 曰 là 日) tập xe và cách phòng vệ; lợi có chỗ đi. — Cùng hào trên đều dương nên cùng tiến; nhưng quá cứng, lao nhanh: phải giữ chính trong gian khó, tập luyện mới lợi.
[26.4] 六四童牛之牿，元吉。
  BY: 牿古毒反○童者未角之稱牿施横木於牛角以防其觸詩所謂福衡者也止之於未角之時為力則易大善之吉也故其象占如此學記曰禁於未𤼵之謂豫正此意也
  VI: Thanh gỗ chắn sừng con bò non: rất tốt. — Chặn từ khi bò chưa mọc sừng thì dùng sức ít: ngăn điều xấu từ lúc chưa phát.
[26.5] 六五豶豕之牙，吉。
  BY: 豶符云反○陽已進而止之不若初之易矣然以柔居中而當尊位是以得其機會而可制故其象如此占雖吉而不言元也
  VI: Nanh của con lợn đã thiến: tốt. — Dương đã tiến, khó kìm hơn lúc đầu; nhờ mềm, trung, ở ngôi tôn nên nắm đúng thời cơ mà chế ngự được.
[26.6] 上九何天之衢，亨。
  BY: 何天之衢言何其通達之甚也畜極而通豁達无礙故其象占如此
  VI: Sao mà thông suốt như đường trời; hanh thông. — Kìm giữ đến cùng thì thông, rộng mở không vướng: việc được hanh thông.

## 27 頤
[27.1] 初九舍爾靈龜，觀我朶頤，凶。
  BY: 舍音捨朶多果反○靈龜不食之物朶垂也朶頥欲食之貌初九陽剛在下足以不食乃上應六四之隂而動於欲凶之道也故其象占如此
  VI: Bỏ con rùa linh của mày, nhìn ta mà trề hàm: xấu. — Dương cứng đủ tự nuôi mình, lại ngó lên hào 4 mà động lòng thèm: bỏ cái quý của mình, xấu.
[27.2] 六二顛頤，拂經，于丘頤，征凶。
  BY: 求養於初則顛倒而違於常理求養於上則往而得凶丘土之高者上之象也
  VI: Cầu nuôi ngược (nhờ người dưới), trái lẽ thường; cầu nuôi nơi gò cao, đi thì xấu. — Âm nhu không tự nuôi: xin người dưới là ngược lẽ, tìm người trên thì không cùng loại, đi là xấu.
[27.3] 六三拂頤，貞凶，十年勿用，无攸利。
  BY: 隂柔不中正以處動極拂於頥矣既拂於頥雖正亦凶故其象占如此
  VI: Trái đạo nuôi; dù chính cũng xấu; mười năm chớ dùng, không lợi gì. — Âm nhu không trung chính, ở cuối thể động: đã trái lẽ nuôi thì dù chính cũng xấu.
[27.4] 六四顛頤吉，虎視眈眈，其欲逐逐，无咎。
  BY: 眈都含反○柔居上而得正所應又正而賴其養以施於下故雖顛而吉虎視眈眈下而專也其欲逐逐求而繼也又能如是則无咎矣
  VI: Cầu nuôi ngược mà tốt; mắt hổ nhìn xuống đăm đăm, lòng muốn nối nhau không dứt; không lỗi. — Ở trên mà nhờ hào 1 nuôi để lo cho người dưới: ngược mà tốt; nhìn chuyên chú, cầu liên tục.
[27.5] 六五拂經，居貞吉，不可涉大川。
  BY: 六五隂柔不正居尊位而不能養人反賴上九之養故其象占如此
  VI: Trái lẽ thường; ở yên giữ chính thì tốt; không thể vượt sông lớn. — Ở ngôi vua mà không tự nuôi được người, phải nhờ hào trên: nên yên giữ chính, chớ gánh việc lớn.
[27.6] 上九由頤，厲吉，利涉大川。
  BY: 六五賴上九之養以養人是物由上九以養也位高任重故厲而吉陽剛在上故利涉川
  VI: Mọi sự nuôi do đây; biết lo nguy thì tốt; lợi vượt sông lớn. — Gánh việc nuôi người thì luôn thận trọng.

## 28 大過
[28.1] 初六藉用白茅，无咎。
  BY: 藉在夜反○當大過之時以隂柔居巽下過於畏慎而无咎者也故其象占如此白茅物之潔者
  VI: Lót bằng cỏ tranh trắng: không lỗi. — Âm nhu ở dưới cùng thể Tốn, thận trọng quá mức trong thời quá: vì vậy không lỗi.
[28.2] 九二枯楊生稊，老夫得其女妻，无不利。
  BY: 梯吐兮反○陽過之始而比初隂故其象占如此梯根也榮於下者也榮於下則生於上矣夫雖老而得女妻猶能成生育之功也
  VI: Cây dương khô mọc rễ mới; ông già được vợ trẻ: không gì không lợi. — Dương mới quá, gần âm ở dưới: như gốc khô nảy rễ, già mà vẫn sinh nở được.
[28.3] 九三棟橈，凶。
  BY: 三四二爻居卦之中棟之象也九三以剛居剛不勝其重故象橈而占凶
  VI: Xà nóc oằn: xấu. — Dương ở chỗ dương, quá cứng, không chịu nổi sức nặng nên xà nóc oằn: xấu.
[28.4] 九四棟隆，吉。有它吝。
  BY: 它湯何反○以陽居隂過而不過故其象隆而占吉然下應初六以柔濟之則過於柔矣故又戒以有它則吝也
  VI: Xà nóc vồng lên vững: tốt; có ý khác thì đáng tiếc. — Dương ở chỗ âm, quá mà không quá nên xà nóc vững; nhưng ngả theo hào 1 mềm yếu thì đáng tiếc.
[28.5] 九五枯楊生華，老婦得其士夫，无咎无譽。
  BY: 華如字○九五陽過之極又比過極之隂故其象占皆與二反
  VI: Cây dương khô trổ hoa; bà già được chồng trẻ: không lỗi, không khen. — Dương quá cực lại gần âm quá cực: hoa trên cây khô chẳng được lâu; không lỗi, cũng không đáng khen.
[28.6] 上六過涉滅頂，凶，无咎。
  BY: 處過極之地才弱不足以濟然於義為无咎矣蓋殺身成仁之事故其象占如此
  VI: Lội qua mà ngập đầu: xấu, (nhưng) không lỗi. — Ở chỗ quá cùng cực, sức yếu không qua nổi nên xấu; nhưng về nghĩa không lỗi, như bỏ mình vì điều nhân.

## 29 坎
[29.1] 初六習坎，入于坎窞，凶。
  BY: 窞徒坎陵感二反○以隂柔居重險之下其陷益深故其象占如此
  VI: Hiểm chồng hiểm, rơi vào hố sâu trong hiểm: xấu. — Âm nhu ở đáy hiểm chồng hiểm, càng sa càng sâu: xấu.
[29.2] 九二坎有險，求小得。
  BY: 處重險之中未能自出故為有險之象然剛而得中故其占可以求小得
  VI: Trong hiểm có nguy; cầu nhỏ thì được. — Ở giữa hiểm chồng, chưa tự ra được; nhờ dương cứng đắc trung nên cầu việc nhỏ thì được.
[29.3] 六三來之坎坎，險且枕，入于坎窞，勿用。
  BY: 枕針甚反○以隂柔不中正而履重險之間來往皆險前險而後枕其陷益深不可用也故其象占如此枕倚著未安之意
  VI: Tới lui đều hiểm; hiểm mà còn tựa vào hiểm; rơi vào hố sâu; chớ dùng. — Âm nhu không trung chính, kẹt giữa hai lớp hiểm, tới lui đều hiểm: đừng làm gì.
[29.4] 六四樽酒簋，貳用缶。納約自牖，終无咎。
  BY: 簋音軌缶俯九反○晁氏云先儒讀樽酒簋為一句貳用缶為一句今從之貳益之也周禮大祭三貳弟子職左執虛豆右執挾匕周旋而貳是也九五尊位六四近之在險之時剛柔相際故有但用薄禮益以誠心進結自牖之象牖非所由之正而室之所以受明也始雖艱阻終得无咎故其占如此
  VI: Một chén rượu, một bát cơm, thêm đồ sành; đưa lời ước hẹn qua cửa sổ; cuối cùng không lỗi. — Gần vua trong thời hiểm: lễ mọn kèm lòng thành, đi lối hẹp mà sáng; trước khó, cuối cùng không lỗi.
[29.5] 九五坎不盈，祗既平，无咎。
  BY: 九五雖在坎中然以陽剛中正居尊位而時亦將出矣故其象占如此
  VI: Hiểm chưa đầy, chỉ vừa bằng; không lỗi. — Còn trong hiểm, nhưng dương cứng trung chính ở ngôi tôn, thời sắp ra khỏi: không lỗi.
[29.6] 上六係用徽纆，寘于叢棘，三歲不得，凶。
  BY: 纆音墨寘音置○以隂柔居險極故其象占如此
  VI: Trói bằng dây thừng, bỏ vào bụi gai; ba năm không ra: xấu. — Âm nhu ở tận cùng hiểm, như bị trói giam lâu không thoát: xấu.

## 30 離
[30.1] 初九履錯然，敬之无咎。
  BY: 錯七各反○以剛居下而處明體志欲上進故有履錯然之象敬之則无咎矣戒占者宜如是也
  VI: Bước đi lộn xộn; kính cẩn thì không lỗi. — Dương cứng ở dưới, nóng lòng tiến lên nên bước rối; kính cẩn thì không lỗi.
[30.2] 六二黃離，元吉。
  BY: 黄中色柔麗乎中而得其正故其象占如此
  VI: Sáng màu vàng: rất tốt. — Mềm mà bám vào chỗ trung, lại đắc chính: như sắc vàng ở giữa, rất tốt.
[30.3] 九三日昃之離，不鼓缶而歌，則大耋之嗟，凶。
  BY: 耊田節反○重離之間前明將盡故有日昃之象不安常以自樂則不能自處而凶矣戒占者宜如是也
  VI: Ánh sáng lúc mặt trời xế; không gõ chum mà hát thì than thở tuổi già: xấu. — Ánh sáng trước sắp tàn: không biết yên lẽ thường để tự vui thì không tự xử được, nên xấu.
[30.4] 九四突如其來如，焚如，死如，棄如。
  BY: 突如忽反○後明將繼之時而九四以剛迫之故其象如此
  VI: Đột ngột kéo đến, như bốc cháy, như chết, như bị bỏ. — Lúc ánh sáng sau sắp nối, dương cứng lại xông ép: không chỗ dung thân.
[30.5] 六五出涕沱若，戚嗟若，吉。
  BY: 沱徒何反○以隂居尊柔麗乎中然不得其正而迫於上下之陽故憂懼如此然後得吉戒占者宜如是也
  VI: Nước mắt chảy ròng, lo buồn than thở: tốt. — Âm ở ngôi tôn, không đắc chính, bị dương trên dưới ép: biết lo sợ như thế mới được tốt.
[30.6] 上九王用出征，有嘉折首，獲匪其醜，无咎。
  BY: 剛明及逺威震而刑不濫无咎之道也故其象占如此
  VI: Vua dùng để ra quân, có công tốt là chém kẻ đầu sỏ, không bắt bè đảng của nó: không lỗi. — Dương cứng sáng soi xa, uy vang dội mà hình không lạm: chỉ trị đầu sỏ, tha kẻ theo.

## 31 咸
[31.1] 初六咸其拇。
  BY: 拇茂后反○拇足大指也咸以人身取象感於最下咸拇之象也感之尚淺欲進未能故不言吉凶此卦雖主於感然六爻皆宜靜而不宜動也
  VI: Cảm ở ngón chân cái. — Cảm ở chỗ thấp nhất, còn nông: muốn tiến mà chưa được, nên chưa nói tốt xấu.
[31.2] 六二咸其腓，凶，居吉。
  BY: 腓房非反○腓足肚也欲行則先自動躁妄而不能固守者也二當其處又以隂柔不能固守故取其象然有中正之徳能居其所故其占動凶而靜吉也
  VI: Cảm ở bắp chân: xấu; ở yên thì tốt. — Bắp chân động trước khi đi, nóng nảy; nhờ trung chính, ở yên thì tốt, động thì xấu.
[31.3] 九三咸其股，執其隨，往吝。
  BY: 股隨足而動不能自專者也執者主當持守之意下二爻皆欲動者三亦不能自守而隨之往則吝矣故其象占如此
  VI: Cảm ở đùi, cứ bám theo người; đi thì đáng tiếc. — Như đùi theo chân: dương cứng ở cuối thể Cấn lẽ ra nên yên, lại theo hai hào dưới mà động.
[31.4] 九四貞吉悔亡，憧憧往來，朋從爾思。
  BY: 憧昌容反又音同○九四居股之上脢之下又當三陽之中心之象咸之主也心之感物當正而固乃得其理今九四乃以陽居隂為失其正而不能固故因占設戒以為能正而固則吉而悔亡若憧憧往來不能正固而累於私感則但其朋類從之不復能及逺矣
  VI: Giữ chính thì tốt, hối mất; (nếu) qua lại lăng xăng thì (chỉ) bạn bè theo ý nghĩ của ngươi. — Chỗ của lòng: cảm phải chính và bền; vướng tư tình, lăng xăng thì chỉ phe mình theo.
[31.5] 九五咸其脢，无悔。
  BY: 脢武杯反又音每○脢背肉在心上而相背不能感物而无私係九五適當其處故取其象而戒占者以能如是則雖不能感物而亦可以无悔也
  VI: Cảm ở thịt lưng: không hối. — Thịt lưng ở sau tim, không cảm được vật nhưng cũng không vướng riêng tư: vẫn không hối.
[31.6] 上六咸其輔，頰，舌。
  BY: 頰古協反○輔頰舌皆所以言者而在身之上上六以隂居説之終處咸之極感人以言而无其實又兌為口舌故其象如此凶咎可知
  VI: Cảm ở má, mép, lưỡi. — Âm ở cuối thể Đoài, cuối thời cảm: cảm người bằng miệng lưỡi mà không có thực, xấu là rõ.

## 32 恒
[32.1] 初六浚恆，貞凶，无攸利。
  BY: 初與四為正應理之常也然初居下而在初未可以深有所求四震體而陽性上而不下又為二三所隔應初之意異乎常矣初之柔暗不能度勢又以隂居巽下為巽之主其性務入故深以常理求之浚恒之象也占者如此則雖貞亦凶而无所利矣
  VI: Đào sâu cái thường (đòi hỏi sâu ngay từ đầu): dù chính cũng xấu, không lợi gì. — Mới ở đầu đã đòi hào 4 đáp theo lẽ thường cho thật sâu, không lường thế: dù đúng cũng hỏng.
[32.2] 九二悔亡。
  BY: 以陽居隂本當有悔以其久中故得亡也
  VI: Hối mất. — Dương ở chỗ âm vốn có hối; nhờ giữ được trung lâu bền nên hối mất.
[32.3] 九三不恆其德，或承之羞，貞吝。
  BY: 位雖得正然過剛不中志從於上不能久於其所故為不恒其徳或承之羞之象或者不知其何人之辭承奉也言人皆得奉而進之不知其所自來也貞吝者正而不恒為可羞吝申戒占者之辭
  VI: Không bền giữ đức của mình, có khi bị người đem nhục đến; chính mà không bền thì đáng tiếc. — Đắc chính nhưng quá cứng, không trung, chí chạy theo trên, không ở yên chỗ mình: nhục đến chẳng biết từ đâu.
[32.4] 九四田无禽。
  BY: 以陽居隂久非其位故為此象占者田无所獲而凡事亦不得其所求也
  VI: Đi săn không được thú. — Dương ở chỗ âm, ở lâu nơi không phải chỗ mình: như đi săn chẳng được gì, cầu việc không thành.
[32.5] 六五恆其德，貞，婦人吉，夫子凶。
  BY: 以柔中而應剛中常久不易正而固矣然乃婦人之道非夫子之宜也故其象占如此
  VI: Bền giữ đức (thuận theo); giữ chính: đàn bà thì tốt, đàn ông thì xấu. — Mềm, trung, bền một lòng thuận theo: hợp đạo vợ (quan niệm xưa); người cần tự quyết theo lẽ mà chỉ biết theo thì xấu.
[32.6] 上六振恆，凶。
  BY: 振者動之速也上六居恒之極處震之終恒極則不常震終則過動又隂柔不能固守居上非其所安故有振恒之象而其占則凶也
  VI: Bền ở sự lay động: xấu. — Ở tận cùng Hằng, cuối thể Chấn: bền đã cực hóa không thường, động quá mức, âm yếu không giữ nổi.

## 33 遯
[33.1] 初六遯尾，厲，勿用有攸往。
  BY: 遯而在後尾之象危之道也占者不可以有所往但晦處靜俟可免災耳
  VI: Lui ở cuối đuôi: nguy; chớ có chỗ đi. — Lui sau chót nên nguy; đừng đi đâu, cứ lặng lẽ ở yên chờ thì tránh được họa.
[33.2] 六二執之用黃牛之革，莫之勝說。
  BY: 勝音升説吐活反○以中順自守人莫能解必遯之志也占者固守亦當如是
  VI: Buộc bằng da bò vàng, không ai gỡ được. — Âm ở giữa, trung và thuận, giữ chí lui chắc như buộc da bò; việc đã quyết thì giữ bền như thế.
[33.3] 九三係遯，有疾厲，畜臣妾吉。
  BY: 畜許六反○下比二隂當遯而有所係之象有疾而危之道也然以畜臣妾則吉蓋君子之於小人惟臣妾則不必其賢而可畜耳故其占如此
  VI: Lui mà bị ràng buộc: có tật lụy (mệt mỏi), nguy; nuôi tôi tớ thì tốt. — Dương sát hai âm nên vướng, khó lui; với kẻ dưới chỉ nên nuôi dưỡng, đừng giao việc lớn.
[33.4] 九四好遯君子吉，小人否。
  BY: 好呼報反否方有反下應初六而乾體剛健有所好而能絶之以遯之象也唯自克之君子能之而小人不能故占者君子則吉而小人否也
  VI: Lui một cách dứt khoát dù có điều yêu thích: quân tử thì tốt, tiểu nhân thì không. — Ứng với hào đầu, có chỗ ưa mà dứt được để lui; chỉ người tự thắng mình mới làm nổi.
[33.5] 九五嘉遯，貞吉。
  BY: 剛陽中正下應六二亦柔順而中正遯之嘉美者也占者如是而正則吉矣
  VI: Lui một cách tốt đẹp: giữ chính thì tốt. — Dương cương trung chính, ứng với hào hai cũng trung chính: lui đúng lẽ nên đẹp; giữ chính thì tốt.
[33.6] 上九肥遯，无不利。
  BY: 以剛陽居卦外下无係應遯之逺而處之裕者也故其象占如此肥者寛裕自得之意
  VI: Lui một cách thong dong: không gì không lợi. — Dương ở ngoài quẻ, không vướng ứng ở dưới: lui xa, rộng rãi tự tại, không gì phải ngờ.

## 34 大壯
[34.1] 初九壯于趾，征凶，有孚。
  BY: 趾在下而進動之物也剛陽處下而當壮時壮于進者也故有此象居下而壮于進其凶必矣故其占又如此
  VI: Mạnh ở ngón chân; tiến thì xấu, chắc chắn như thế. — Dương ở dưới cùng mà hăng tiến; ở thấp mà cậy mạnh xông lên thì chắc chắn xấu.
[34.2] 九二貞吉。
  BY: 以陽居隂已不得其正矣然所處得中則猶可因以不失其正故戒占者使因中以求正然後可以得吉也
  VI: Giữ chính thì tốt. — Dương ở ngôi âm vốn không chính, nhưng được trung; nhờ giữ trung mà cầu chính thì tốt.
[34.3] 九三小人用壯，君子用罔，貞厲。羝羊觸藩，羸其角。
  BY: 羝音低羸力追反○過剛不中當壮之時是小人用壮而君子則用罔也罔无也視有如无君子之過於勇者也如此則雖正亦危矣羝羊剛壮喜觸之物藩籬也羸困也貞厲之占其象如此
  VI: Tiểu nhân dùng sức mạnh, quân tử dùng (thái độ) coi có như không; dù chính cũng nguy. Dê đực húc rào, mắc kẹt sừng. — Quá cương lại không trung: cậy mạnh, xem thường hiểm thì như dê húc rào, tự kẹt sừng.
[34.4] 九四貞吉悔亡，藩決不羸，壯于大輿之輹。
  BY: 輹音福○貞吉悔亡與咸九四同占藩決不羸承上文而言也決開也三前有四猶有藩焉四前二隂則藩決矣壮于大輿之輹亦可進之象也以陽居隂不極其剛故其象如此
  VI: Giữ chính thì tốt, hối mất; rào mở ra, không vướng; mạnh như trục xe lớn. — Dương ở ngôi âm, không cương quá mức; phía trước là hai âm, rào đã mở nên tiến được.
[34.5] 六五喪羊于易，无悔。
  BY: 喪息浪反象同易以䜴反一音亦旅卦同○卦體似兌有羊象焉外柔而内剛者也獨六五以柔居中不能抵觸雖失其壮然亦无所悔矣故其象如此而占亦與咸九五同易容易之易言忽然不覺其亡也或作疆之場亦通漢食貨志作易
  VI: Mất dê trong lúc dễ dàng (bất giác): không hối. — Âm mềm ở giữa, không húc ai; mất cái hăng mạnh mà chẳng hay, cũng không có gì phải hối.
[34.6] 上六羝羊觸藩，不能退，不能遂，无攸利，艱則吉。
  BY: 壮終動極故觸藩而不能退然其質本柔故又不能遂其進也其象如此其占可知然猶幸其不剛故能艱以處則尚可以得吉也
  VI: Dê đực húc rào, không lui được, không tiến được, không lợi gì; biết gian khó thì tốt. — Cái mạnh đã tới cùng nên húc rào kẹt lại; may chất âm mềm, chịu khó giữ mình thì còn tốt.

## 35 晉
[35.1] 初六晉如，摧如，貞吉。罔孚，裕无咎。
  BY: 以隂居下應不中正有欲進見摧之象占者如是而能守正則吉設不為人所信亦當處以寛裕則无咎也
  VI: Tiến lên mà bị chặn; giữ chính thì tốt. Chưa được tin, cứ thong thả thì không lỗi. — Âm ở dưới, ứng không trung chính nên muốn tiến bị cản; giữ chính, ung dung thì chưa được tin cũng không sao.
[35.2] 六二晉如，愁如，貞吉。受茲介福，于其王母。
  BY: 六二中正上无應援故欲進而愁占者如是而能守正則吉而受福于王母也王母指六五蓋享先妣之吉占而凡以隂居尊者皆其類也
  VI: Tiến lên mà buồn lo; giữ chính thì tốt; nhận phúc lớn từ bà nội (người trên). — Trung chính mà không có ứng nên lo; cứ giữ chính, sẽ được hào năm ở ngôi tôn ban phúc.
[35.3] 六三衆允，悔亡。
  BY: 三不中正宜有悔者以其與下二隂皆欲上進是以為衆所信而悔亡也
  VI: Mọi người đều tin, hối mất. — Không trung chính lẽ có hối, nhưng cùng hai âm dưới đều muốn tiến lên nên được mọi người tin.
[35.4] 九四晉如鼫鼠，貞厲。
  BY: 鼫音石○不中不正以竊高位貪而畏人蓋危道也故為鼫鼠之象占者如是雖正亦危
  VI: Tiến lên như chuột đồng (tham mà nhát): dù chính cũng nguy. — Không trung không chính mà chiếm ngôi cao, tham mà sợ người: đường nguy dù có chính.
[35.5] 六五悔亡，失得勿恤，往吉无不利。
  BY: 以隂居陽宜有悔矣以大明在上而下皆順從故占者得之則其悔亡又一切去其計功謀利之心則往吉而无不利也然亦必有其徳乃應其占耳
  VI: Hối mất; được hay mất chớ lo; đi thì tốt, không gì không lợi. — Âm ở ngôi dương lẽ có hối, nhưng trên sáng dưới thuận; bỏ lòng tính toán được mất thì đi đâu cũng tốt.
[35.6] 上九晉其角，維用伐邑，厲吉无咎，貞吝。
  BY: 角剛而居上上九剛進之極有其象矣占者得之而以伐其私邑則雖危而吉且无咎然以極剛治小邑雖得其正亦可吝矣
  VI: Tiến tới chỗ sừng (cực điểm), chỉ nên dùng để dẹp ấp riêng của mình; tuy nguy mà tốt, không lỗi; dù chính cũng đáng tiếc. — Cương tiến tới cùng; dùng sức ấy sửa việc riêng thì được, nhưng quá cứng với việc nhỏ cũng đáng tiếc.

## 36 明夷
[36.1] 初九明夷于飛，垂其翼。君子于行，三日不食，有攸往，主人有言。
  BY: 飛而垂翼見傷之象占者行而不食所如不合時義當然不得而避也
  VI: Ánh sáng bị thương khi bay, cụp cánh; quân tử ra đi, ba ngày không ăn; có chỗ đi thì chủ nhà có lời ra tiếng vào. — Bay mà sa cánh là tượng bị thương; đi thì nhịn đói, đến đâu cũng không hợp, nhưng theo nghĩa phải đi.
[36.2] 六二明夷，夷于左股，用拯馬壯，吉。
  BY: 拯之陵反渙初爻同○傷而未切救之速則免矣故其象占如此
  VI: Ánh sáng bị thương ở đùi trái; dùng ngựa mạnh để cứu: tốt. — Bị thương chưa sâu, cứu nhanh thì khỏi; gặp hại nhỏ thì xử lý sớm và dứt khoát.
[36.3] 九三明夷于南狩，得其大首，不可疾貞。
  BY: 以剛居剛又在明體之上而屈於至暗之下正與上六闇主為應故有向明除害得其首惡之象然不可以亟也故有不可疾貞之戒成湯起於夏臺文王興於羑里正合此爻之義而小事亦有然者
  VI: Thời sáng bị thương, đi săn ở phương nam, bắt được đầu sỏ; không thể nóng vội mà cầu chính ngay. — Dương cương ở trên thể sáng, ứng với kẻ tối: trừ được đầu ác, nhưng phải từ từ, không nóng vội.
[36.4] 六四入于左腹，獲明夷之心，于出門庭。
  BY: 此爻之義未詳竊疑左腹者幽隠之處獲明夷之心于出門庭者得意於逺去之義言筮而得此者其自處當如是也蓋離體為至明之徳坤體為至闇之地下三爻明在闇外故隨其逺近髙下而處之不同六四以柔正居闇地而尚淺故猶可以得意於逺去五以柔中居闇地而已迫故為内難正志以晦其明之象上則極乎闇矣故為自傷其明以至於闇而又足以傷人之明蓋下五爻皆為君子獨上一爻為闇君也
  VI: Vào bụng trái (chỗ kín đáo); trong thời sáng bị thương, được thỏa lòng ở việc ra khỏi cửa sân (đi xa). — Âm chính ở rìa vùng tối, còn nông: lặng lẽ hiểu thời mà rời xa chỗ hại.
[36.5] 六五箕子之明夷，利貞。
  BY: 居至闇之地近至闇之君而能正其志箕子之象也貞之至也利貞以戒占者
  VI: Sự tối của Cơ Tử: lợi giữ chính. — Ở sát ông vua tối mà vẫn giữ chí chính, như Cơ Tử giấu sáng để giữ đạo; sáng trong lòng không tắt.
[36.6] 上六不明晦，初登于天，後入于地。
  BY: 以隂居坤之極不明其徳以至於晦始則處高位以傷人之明終必至於自傷而墜厥命故其象如此而占亦在其中矣
  VI: Không sáng mà tối; trước lên tới trời, sau vào trong đất. — Âm ở cùng cực của Khôn, không sáng đức mình: đầu ở cao làm hại người, cuối cùng tự hại mà ngã.

## 37 家人
[37.1] 初九閑有家，悔亡。
  BY: 初九以剛陽處有家之始能防閑之其悔亡矣戒占者當如是也
  VI: Phòng ngừa trong nhà từ đầu, hối mất. — Dương cương lúc mới lập nhà, đặt khuôn phép phòng trước khi lòng người chưa đổi thì hết hối.
[37.2] 六二无攸遂，在中饋，貞吉。
  BY: 六二柔順中正女之正位乎内者也故其象占如此
  VI: Không tự chuyên việc gì, lo việc ăn uống trong nhà; giữ chính thì tốt. — Âm nhu trung chính, là người giữ đúng phần việc bên trong; không lấn việc, chu đáo phần mình.
[37.3] 九三家人嗃嗃，悔厲吉；婦子嘻嘻，終吝。
  BY: 嗃呼落反嘻喜悲反象同○以剛居剛而不中過乎剛者也故有嗃嗃嚴厲之象如是則雖有悔厲而吉也嘻嘻者嗃嗃之反吝之道也占者各以其徳為應故兩言之
  VI: Trong nhà nghiêm gắt (quát nạt): tuy có hối, có nguy mà tốt; vợ con cười đùa hi hí, cuối cùng đáng tiếc. — Dương ở ngôi dương, quá cứng nên trị nhà gắt; gắt còn tốt, buông lỏng mới đáng tiếc.
[37.4] 六四富家，大吉。
  BY: 陽主義隂主利以隂居隂而在上位能富其家者也
  VI: Làm giàu nhà: tốt lớn. — Âm ở ngôi âm, ở trên, thuận mà đúng chỗ, nên làm cho nhà giàu thịnh.
[37.5] 九五王假有家，勿恤。吉。
  BY: 假更白反○假至也如假于太廟之假有家猶言有國也九五剛健中正下應六二之柔順中正王者以是至于其家則勿用憂恤而吉可必矣蓋聘納后妃之吉占而凡有是徳者遇之皆吉也
  VI: Vua đến với nhà mình, chớ lo: tốt. — Dương cương trung chính, ứng với hào hai nhu thuận trung chính: lấy đức ấy đến với nhà thì chắc tốt.
[37.6] 上九有孚威如，終吉。
  BY: 上九以剛居上在卦之終故言正家久逺之道占者必有誠信嚴威則終吉也
  VI: Có lòng tin và uy nghiêm, cuối cùng tốt. — Ở cuối quẻ, nói đạo giữ nhà lâu dài: thành tín và nghiêm từ chính mình thì người tự nể.

## 38 睽
[38.1] 初九悔亡，喪馬勿逐，自復；見惡人无咎。
  BY: 喪去聲○上无正應有悔也而居睽之時同德相應其悔亡矣故有喪馬勿逐而自復之象然亦必見惡人然後可以辟咎如孔子之於陽貨
  VI: Hối mất; mất ngựa chớ đuổi, tự trở về; gặp kẻ ác (cứ gặp) thì không lỗi. — Không có ứng nên có hối, nhưng cùng đức thì tự hợp; kẻ xấu cũng nên gặp để tránh lỗi.
[38.2] 九二遇主于巷，无咎。
  BY: 二五隂陽正應居睽之時乖戾不合必委曲相求而得會遇乃為无咎故其象占如此
  VI: Gặp chủ ở ngõ hẹp: không lỗi. — Hai và năm vốn chính ứng, nhưng thời trái nhau phải tìm đường vòng mới gặp; vòng mà vẫn đúng đạo.
[38.3] 六三見輿曳，其牛掣，其人天且劓，无初有終。
  BY: 曳以制反掣昌逝反劓魚器反○六三上九正應而三居二陽之間後為二所曳前為四所掣而當睽之時上九猜狠方深故又有髠劓之傷然邪不勝正終必得合故其象占如此
  VI: Thấy xe bị kéo lùi, bò bị giữ lại, người thì bị cạo đầu, cắt mũi; không có đầu nhưng có cuối. — Lúc đầu bị ngờ bị cản, sau rồi cũng hợp.
[38.4] 九四睽孤，遇元夫，交孚，厲无咎。
  BY: 夫如字○睽孤謂无應遇元夫謂得初九交孚謂同徳相信然當睽時故必危厲乃得无咎占者亦如是也
  VI: Chia lìa cô độc, gặp được người tốt, tin nhau; (biết) nguy (mà lo) thì không lỗi. — Không có ứng nên cô; gặp hào đầu cùng đức mà tin nhau, nhưng thời trái nên phải lo nguy mới yên.
[38.5] 六五悔亡，厥宗噬膚，往何咎。
  BY: 噬市制反○以隂居陽悔也居中得應故能亡之厥宗指九二噬膚言易合六五有柔中之徳故其象占如是
  VI: Hối mất; người cùng họ gắn bó dễ như cắn qua lớp da; đi thì có lỗi gì. — Âm ở ngôi dương lẽ có hối, nhưng ở giữa mà có ứng: hợp với hào hai dễ như cắn da mềm.
[38.6] 上九睽孤，見豕負塗，載鬼一車，先張之弧，後說之弧，匪寇婚媾，往遇雨則吉。
  BY: 弧音胡說吐活反媾古豆反○睽弧謂六三為二陽所制而已以剛處明極睽極之地又自猜狠而乖離也見豕負塗見其汚也載鬼一車以无為有也張弧欲射之也說弧疑稍釋也匪宼婚媾知其非宼而實親也往遇雨則吉疑盡釋而睽合也上九之與六三先睽後合故其象占如此
  VI: Chia lìa cô độc; thấy lợn đội bùn, một xe đầy quỷ; trước giương cung, sau buông cung; không phải giặc mà là cầu hôn; đi mà gặp mưa thì tốt. — Ở cực sáng, cực trái, tự đa nghi nên thấy có hóa không; ngờ vực tan hết thì hợp.

## 39 蹇
[39.1] 初六往蹇，來譽。
  BY: 往遇險来得譽
  VI: Đi thì gặp nạn, lại thì được khen. — Âm ở đầu, chưa vào sâu hiểm: tiến thì gặp hiểm, dừng lại chờ thời thì được khen.
[39.2] 六二王臣蹇蹇，匪躬之故。
  BY: 柔順中正正應在上而在險中故蹇而又蹇以求濟之非以其身之故也不言吉凶者占者但當鞠躬盡力而已至於成敗利鈍則非所論也
  VI: Bề tôi của vua gặp nạn chồng nạn, không phải vì việc riêng mình. — Trung chính, có ứng ở trên mà đang trong hiểm: cứ tận lực, thành bại không phải điều để bàn.
[39.3] 九三往蹇來反。
  BY: 反就二隂得其所安
  VI: Đi thì gặp nạn, lại thì quay về. — Dương ở trên thể dưới, tiến thì vào hiểm; quay về với hai âm bên dưới thì được yên.
[39.4] 六四往蹇來連。
  BY: 連於九三合力以濟
  VI: Đi thì gặp nạn, lại thì liên kết. — Tiến thì gặp hiểm; quay lại nối với hào ba, cùng góp sức thì vượt được nạn.
[39.5] 九五大蹇朋來。
  BY: 大蹇者非常之蹇也九五居尊而有剛健中正之德必有朋来而助之者占者有是德則有是助矣
  VI: Nạn lớn, bạn bè tới. — Dương cương trung chính ở ngôi tôn: gặp nạn lớn mà có đức thì có người đến giúp.
[39.6] 上六往蹇來碩，吉；利見大人。
  BY: 已在卦極往无所之益以蹇耳来就九五與之濟蹇則有碩大之功大人指九五曉占者宜如是也
  VI: Đi thì gặp nạn, lại thì có công lớn: tốt; lợi gặp bậc đại nhân. — Ở cuối quẻ, đi nữa chỉ thêm khó; quay về theo hào năm cùng gỡ nạn thì nên công lớn.

## 40 解
[40.1] 初六无咎。
  BY: 難既解矣以柔在下上有正應何咎之有故其占如此
  VI: Không lỗi. — Nạn đã gỡ, âm mềm ở dưới mà có ứng ở trên: chẳng có lỗi gì.
[40.2] 九二田獲三狐，得黃矢，貞吉。
  BY: 此爻取象之意未詳或曰卦凡四隂除六五君位餘三隂即三狐之象也大抵此爻為卜田之吉占亦為去邪媚而得中直之象能守其正則无不吉矣
  VI: Đi săn bắt được ba con cáo, được mũi tên vàng; giữ chính thì tốt. — Trừ được kẻ gian nịnh (ba cáo) mà được đạo trung thẳng (tên vàng); giữ chính thì tốt.
[40.3] 六三負且乘，致寇至，貞吝。
  BY: 乘如字又石證反○繫辭備矣貞吝言雖以正得之亦可羞也唯避而去之為可免耳
  VI: Vác đồ mà lại cưỡi xe, chuốc giặc đến; dù chính cũng đáng tiếc. — Kẻ hèn ngồi chỗ không xứng thì tự rước cướp; dù được bằng đường chính cũng đáng thẹn, chỉ nên lui.
[40.4] 九四解而拇，朋至斯孚。
  BY: 解佳買反象同拇茂后反○相指初初與四皆不得其位而相應應之不以正者也然四陽初隂其類不同若能解而去之則君子之朋至而相信也
  VI: Cởi bỏ ngón chân cái của ngươi (kẻ bám víu), bạn đến mới tin. — Hào bốn ứng với hào đầu không chính; dứt mối ấy thì bạn quân tử mới đến mà tin nhau.
[40.5] 六五君子維有解，吉；有孚于小人。
  BY: 解音蠏象同○卦凡四隂而六五當君位與三隂同類者必解而去之則吉也孚驗也君子有解以小人之退為驗也
  VI: Quân tử cởi gỡ được (bỏ kẻ tiểu nhân bám mình) thì tốt; lấy việc tiểu nhân tự lui làm chứng nghiệm. — Ngôi vua mà cùng loại với ba âm, phải dứt chúng; tiểu nhân lui là dấu chứng đã gỡ thật.
[40.6] 上六公用射隼，于高墉之上，獲之，无不利。
  BY: 射食亦反隼荀尹反○繫辭備矣
  VI: Bậc công bắn chim cắt trên tường cao, bắt được, không gì không lợi. — Cuối thời gỡ nạn, dẹp nốt kẻ ngang trái ở chỗ cao; có sẵn tài, đúng lúc mới động thì không gì không lợi.

## 41 損
[41.1] 初九已事遄往，无咎，酌損之。
  BY: 已音以遄市專反四爻同○初九當損下益上之時上應六四之隂輟所為之事而速往以益之无咎之道也故其象占如此然居下而益上亦當斟酌其淺深也
  VI: Gác việc mình mà đi giúp ngay: không lỗi; nhưng nên cân nhắc mức bớt. — Dương ở dưới ứng với hào bốn: bớt mình giúp trên là phải, nhưng phải cân nhắc nông sâu.
[41.2] 九二利貞，征凶，弗損益之。
  BY: 九二剛中志在自守不肯妄進故占者利貞而征則凶也弗損益之言不變其所守乃所以益上也
  VI: Lợi giữ chính; tiến thì xấu; không bớt mình mà vẫn thêm được cho người trên. — Dương cương ở giữa, giữ mình không vọng tiến; không đổi điều mình giữ chính là giúp người trên.
[41.3] 六三三人行，則損一人；一人行，則得其友。
  BY: 下卦本乾而損上爻以益坤三人行而損一人也一陽上而一隂下一人行而得其友也兩相與則專三則雜而亂卦有此象故戒占者當致一也
  VI: Ba người cùng đi thì bớt một người; một người đi thì được bạn. — Hai người thì chuyên một, ba người thì rối; quẻ có tượng này để răn phải chuyên nhất.
[41.4] 六四損其疾，使遄有喜，无咎。
  BY: 以初九之陽剛益已而損其陰柔之疾唯速則善戒占者如是則无咎矣
  VI: Bớt tật của mình, làm cho mau thì có vui; không lỗi. — Sửa chỗ yếu của mình càng sớm càng tốt.
[41.5] 六五或益之，十朋之龜弗克違，元吉。
  BY: 柔順虛中以居尊位當損之時受天下之益者也兩龜為朋十朋之龜大寶也或以此益之而不能辭其吉可知占者有是德則獲其應也
  VI: Có người thêm cho mười đôi rùa quý (của báu lớn), không thể từ chối: rất tốt. — Mềm, rỗng lòng, ở ngôi tôn trong thời bớt dưới thêm trên, nên được thiên hạ thêm cho.
[41.6] 上九弗損益之，无咎，貞吉，利有攸往，得臣无家。
  BY: 上九當損下益上之時居卦之上受益之極而欲自損以益人也然居上而益下有所謂惠而不費者不待損已然後可以益人也能如是則无咎然亦必以正則吉而利有所往惠而不費其惠廣矣故又曰得臣无家
  VI: Không bớt mà thêm cho người, không lỗi; giữ chính thì tốt; lợi có chỗ đi; được bề tôi theo về khắp nơi, không riêng một nhà. — Ở trên mà giúp dưới, không cần tự bớt: ơn rộng mà không tốn, nên người theo về khắp.

## 42 益
[42.1] 初九利用爲大作，元吉，无咎。
  BY: 初雖居下然當益下之時受上之益者也不可徒然无所報效故利用為大作必元吉然後得无咎
  VI: Lợi dùng để làm việc lớn; phải rất tốt (thì mới) không lỗi. — Ở dưới mà nhận ơn trên, không thể không đền đáp; làm nên việc lớn thật tốt mới khỏi lỗi.
[42.2] 六二或益之，十朋之龜弗克違，永貞吉。王用享于帝，吉。
  BY: 六二當益下之時虛中處下故其象占與損六五同然爻位皆隂故以永貞為戒以其居下而受上之益故又為卜郊之吉占
  VI: Có người thêm cho mười đôi rùa quý, không thể từ chối; giữ chính lâu dài thì tốt. Vua dùng (lòng thành ấy) tế Thượng đế: tốt. — Rỗng lòng ở dưới nên được thêm, nhưng âm ở ngôi âm phải bền giữ chính; tế lễ là ẩn dụ cho lòng thành.
[42.3] 六三益之用凶事，无咎。有孚中行，告公用圭。
  BY: 六三陰柔不中不正不當得益者也然當益下之時居下之上故有益之以凶事者蓋警戒震動乃所以益之也占者如此然後可以无咎又戒以有孚中行而告公用圭也用圭所以通信
  VI: Thêm cho bằng việc hung (gian nan, chấn động): không lỗi. Có lòng tin, đi theo trung đạo, cầm ngọc khuê báo với bậc công. — Âm không trung chính, vốn không đáng được thêm; cho nếm gian nan để răn là cách giúp, giữ thành tín và trung đạo.
[42.4] 六四中行，告公從。利用爲依遷國。
  BY: 三四皆不得中故皆以中行為戒此言以益下為心而合於中行則告公而見從矣傳曰周之東遷晉鄭焉依蓋古者遷國以益下必有所依然後能立此爻又為遷國之吉占也
  VI: Đi theo trung đạo, báo với bậc công thì được nghe theo; lợi dùng vào việc nương dựa (nước lớn) mà dời nước. — Lấy lòng giúp dưới, hợp trung đạo thì lời được nghe; dời nước phải có chỗ dựa mới đứng vững.
[42.5] 九五有孚惠心，勿問元吉。有孚惠我德。
  BY: 上有信以惠於下則下亦有信以惠於上矣不問而元吉可知
  VI: Có lòng tin, lòng muốn ban ơn, không cần hỏi cũng rất tốt; (người dưới) cũng có lòng tin mà đền đáp đức của ta. — Trên thật lòng làm ơn cho dưới thì dưới cũng thật lòng đáp lại; tốt đã rõ, khỏi hỏi.
[42.6] 上九莫益之，或擊之，立心勿恆，凶。
  BY: 以陽居益之極求益不已故莫益而或擊之立心勿恒戒之也
  VI: Không ai thêm cho, có kẻ đánh; lập tâm không bền: xấu. — Dương ở cuối thời Ích, đòi thêm mãi nên không ai giúp mà còn bị đánh; răn giữ lòng cho bền.

## 43 夬
[43.1] 初九壯于前趾，往不勝爲咎。
  BY: 前猶進也當決之時居下任壮不勝宜矣故其象占如此
  VI: Mạnh ở đầu ngón chân; đi mà không thắng thì thành lỗi. — Ở dưới cùng mà cậy mạnh đòi quyết, sức chưa kịp, không thắng là lẽ tất nhiên.
[43.2] 九二惕號，莫夜有戎，勿恤。
  BY: 莫音暮○九二當決之時剛而居柔又得中道故能憂惕號呼以自戒備而莫夜有戎亦可无患也
  VI: Cảnh giác kêu gọi; đêm khuya có giặc, chớ lo. — Dương ở ngôi âm lại đắc trung, biết lo và tự phòng bị, nên có biến cũng không hại.
[43.3] 九三壯于頄，有凶。君子夬夬，獨行遇雨，若濡有慍，无咎。
  BY: 頄求龜反○頄顴也九三當決之時以剛而過乎中是欲決小人而剛壮見于面目也如是則有凶道矣然在衆陽之中獨與上六為應若能果決其決不係私愛則雖合於上六如獨行遇雨至於若濡而為君子所愠然終必能決去小人而无所咎也温嶠之於王敦其事類此
  VI: Mạnh ở gò má: có xấu. Quân tử quyết dứt; đi một mình gặp mưa, như bị ướt, bị (các quân tử) giận; không lỗi. — Lộ vẻ hăng trên mặt thì xấu; quyết dứt, không vương tình riêng với hào trên thì dù bị ngờ, cuối cùng không lỗi.
[43.4] 九四臀无膚，其行次且。牽羊悔亡，聞言不信。
  BY: 臀徒敦反次七私反且七余反姤卦同○以陽居隂不中不正居則不安行則不進若不與衆陽競進而安出其後則可以亡其悔然當決之時志在上進必不能也占者聞言而信則轉凶而吉矣牽羊者當其前則不進縱之使前而隨其後則可以行矣
  VI: Mông không có da, đi lại khó khăn; dắt dê thì hối mất, nhưng nghe lời mà không tin. — Dương ở ngôi âm, ngồi không yên, đi không tới; chịu đi sau người thì hết hối, nhưng khó nghe theo.
[43.5] 九五莧陸夬夬，中行无咎。
  BY: 莧閑辨反○莧陸今馬齒莧感隂氣之多者九五當決之時為決之主而切近上六之隂如莧陸然若決而決之而又不為過暴合於中行則无咎矣戒占者當如是也
  VI: Rau sam (loại cỏ nhiễm nhiều khí âm), quyết dứt; đi theo trung đạo thì không lỗi. — Làm chủ việc quyết mà ở sát hào âm; dứt khoát mà không quá tay, hợp trung thì không lỗi.
[43.6] 上六无號，終有凶。
  BY: 隂柔小人居窮極之時黨類已盡无所號呼終必有凶也占者有君子之徳則其敵當之不然反是
  VI: Không còn kêu ai được, cuối cùng có xấu. — Tiểu nhân âm nhu ở chỗ cùng, bè đảng đã hết, không còn ai để kêu, tất có xấu.

## 44 姤
[44.1] 初六繫于金柅，貞吉，有攸往，見凶，羸豕，孚，蹢躅。
  BY: 柅乃李反又女紀反○柅所以止車以金為之其剛可知一隂始生靜正則吉往進則凶故以二義戒小人使不害於君子則有吉而无凶然其勢不可止也故以羸豕蹢躅曉君子使深為之備云
  VI: Buộc vào cái phanh bằng kim loại; giữ chính thì tốt; có chỗ đi thì thấy xấu; con lợn gầy chắc chắn sẽ nhảy nhót. — Một âm mới sinh: yên thì tốt, tiến thì xấu; thế nó khó ngăn, quân tử phải phòng sâu.
[44.2] 九二包有魚，无咎，不利賓。
  BY: 魚陰物二與初遇為包有魚之象然制之在已故猶可以无咎若不制而使遇於衆則其為害廣矣故其象占如此
  VI: Trong bọc có cá: không lỗi; không lợi (để cá) tới khách. — Hào hai gặp âm đầu như bọc được cá; tự mình giữ chặt thì không lỗi, để lan ra người khác thì hại rộng.
[44.3] 九三臀无膚，其行次且，厲，无大咎。
  BY: 九三過剛不中下不過於初上无應於上居則不安行則不進故其象占如此然既无所遇則无陰邪之傷故雖危厲而无大咎也
  VI: Mông không có da, đi lại khó khăn; nguy, không lỗi lớn. — Quá cương không trung, ở không yên, đi không tới; nhưng không gặp âm tà nên tuy nguy mà không lỗi lớn.
[44.4] 九四包无魚，起凶。
  BY: 初六正應已遇於二而不及於已故其象占如此
  VI: Trong bọc không có cá: dấy lên thì xấu. — Hào đầu là ứng của mình đã gặp hào hai trước; dân rời mình cũng như mình đã xa dân.
[44.5] 九五以杞包瓜，含章，有隕自天。
  BY: 瓜隂物之在下者甘美而善潰杞高大堅實之木也五以陽剛中正主卦於上而下防始生必潰之陰其象如此然隂陽迭勝時運之常若能含晦章美靜以制之則可以囘造化矣有隕自天本无而倏有之象也
  VI: Lấy cây kỷ (cao lớn) che bọc quả dưa, ngậm chứa vẻ đẹp; có cái từ trời rơi xuống. — Dương cương trung chính phòng cái âm mới sinh; giữ kín vẻ đẹp, lặng mà chế ngự thì xoay được thời.
[44.6] 上九姤其角，吝，无咎。
  BY: 角剛乎上者也上九以剛居上而无位不得其遇故其象占與九三類
  VI: Gặp ở sừng: đáng tiếc, không lỗi. — Dương cứng ở trên cùng, không ngôi, không gặp được ai; cô độc đáng tiếc nhưng không lỗi.

## 45 萃
[45.1] 初六有孚不終，乃亂乃萃，若號一握爲笑，勿恤，往无咎。
  BY: 號平聲○初六上應九四而隔於二隂當萃之時不能自守是有孚而不終志亂而妄聚也若呼號正應則衆以為笑但勿恤而往從正應則无咎矣戒占者當如是也
  VI: Có lòng tin mà không trọn, nên lòng rối mà tụ bừa; nếu kêu gọi (người chính ứng) thì bị cả đám (một nắm người) cười; chớ lo, đi thì không lỗi. — Ứng hào bốn mà bị hai âm ngăn, lòng rối nên tụ bừa; mặc người cười, cứ theo chính ứng thì không lỗi.
[45.2] 六二引吉，无咎，孚乃利用禴。
  BY: 禴羊畧反○二應五而雜於二隂之間必牽引以萃乃吉而无咎又二中正柔順虛中以上應九五剛健中正誠實而下交故卜祭者有其孚誠則雖薄物亦可以祭矣
  VI: Được dắt dẫn thì tốt, không lỗi; có lòng tin thì lễ mọn cũng được. — Ứng hào năm nhưng lẫn giữa hai âm, phải được kéo mới tụ; lòng thành thì lễ mọn cũng đủ (tế là ẩn dụ).
[45.3] 六三萃如，嗟如，无攸利，往无咎，小吝。
  BY: 六三陰柔不中不正上无應與欲求萃於近而不得故嗟如而无所利唯往從於上可以无咎然不得其萃困然後往復得隂極无位之爻亦可小羞矣戒占者當近捨不正之强援而逺結正應之窮交則无咎也
  VI: Tụ mà than thở, không lợi gì; đi thì không lỗi, hơi đáng tiếc. — Âm không trung chính, cầu tụ gần không được; bỏ chỗ dựa gần không chính, theo ứng xa thì không lỗi.
[45.4] 九四大吉，无咎。
  BY: 上比九五下比衆隂得其萃矣然以陽居陰不正故戒占者必大吉然後得无咎也
  VI: Tốt lớn thì mới không lỗi. — Trên gần vua, dưới được đám âm theo; nhưng dương ở ngôi âm không chính, phải thật tốt mới khỏi lỗi.
[45.5] 九五萃有位，无咎。匪孚，元永貞，悔亡。
  BY: 九五剛陽中正當萃之時而居尊固无咎矣若有未信則亦脩其元永貞之德而悔亡矣戒占者當如是也
  VI: Tụ mà có ngôi vị, không lỗi. Chưa được tin thì giữ đức lớn, bền, chính; hối mất. — Dương cương trung chính ở ngôi tôn nên không lỗi; người chưa tin thì sửa đức mình.
[45.6] 上六齎咨涕洟，无咎。
  BY: 齎音咨又将啼反洟音夷象同○處萃之終陰柔无位求萃不得故戒占者必如是而後可以无咎也
  VI: Than thở, nước mắt nước mũi: không lỗi. — Âm mềm ở cuối thời tụ, không ngôi, cầu tụ không được; biết lo sợ đến thế mới khỏi lỗi.

## 46 升
[46.1] 初六允升，大吉。
  BY: 初以柔順居下巽之主也當升之時巽於二陽占者如之則信能升而大吉矣
  VI: Quả thật được lên: tốt lớn. — Âm mềm ở dưới, làm chủ quẻ Tốn, nhún theo hai dương bên trên nên chắc lên được.
[46.2] 九二孚乃利用禴，无咎。
  BY: 義見萃卦
  VI: Có lòng tin thì lễ mọn cũng được: không lỗi. — Dương cương ở giữa, ứng với hào năm; lòng thành thì lễ mọn cũng đủ (tế là ẩn dụ).
[46.3] 九三升虛邑。
  BY: 陽實隂虛而坤有國邑之象九三以陽剛當升時而進臨於坤故其象占如此
  VI: Lên ấp trống. — Dương cứng tiến lên gặp đất Khôn trống trải: lên dễ như vào ấp không người, chẳng gì phải ngờ.
[46.4] 六四王用亨于岐山，吉无咎。
  BY: 義見隨卦
  VI: Vua dùng để tế ở núi Kỳ (Chu Hi đọc 亨 là 享: tế): tốt, không lỗi. — Thuận mà lên, như lên núi dâng lễ; lòng thành và thuận thì tốt (tế lễ là ẩn dụ).
[46.5] 六五貞吉，升階。
  BY: 以陰居陽當升而居尊位必能正固則可以得吉而升階矣階升之易者
  VI: Giữ chính thì tốt, lên từng bậc thềm. — Âm ở ngôi tôn, phải giữ chính bền mới tốt; lên thềm là lên dễ dàng, từng bước.
[46.6] 上六冥升，利于不息之貞。
  BY: 以陰居升極昏㝠不已者也占者遇此无適而利但可反其不已於外之心施之於不息之正而已
  VI: Lên mà mù quáng; lợi ở chỗ giữ chính không ngừng. — Âm ở cực của thời lên, mờ tối mà không biết dừng; nên đem cái không ngừng ấy vào việc giữ chính.

## 47 困
[47.1] 初六臀困于株木，入于幽谷，三歲不覿。
  BY: 臀物之底也困于株木傷而不能安也初六以隂柔處困之底居暗之甚故其象占如此
  VI: Mông khốn ở gốc cây, vào hang tối; ba năm không thấy mặt. — Âm mềm ở đáy cảnh khốn, chỗ tối nhất: ngồi không yên, chìm lâu chưa ra được.
[47.2] 九二困于酒食，朱紱方來，利用亨祀，征凶，无咎。
  BY: 紱音弗亨讀作享○困于酒食厭飫苦惱之意酒食人之所欲然醉飽過宜則是反為所困矣朱紱方来上應之也九二有剛中之徳以處困時雖无凶害而反困于得其所欲之多故其象如此而其占利以享祀若征行則非其時故凶而於義為无咎也
  VI: Khốn trong rượu thịt; áo đỏ (ân trên) sắp đến; lợi dùng việc cúng tế (Chu Hi đọc 亨 là 享); tiến thì xấu, không lỗi. — Dương cương ở giữa, khốn vì được quá nhiều điều mình muốn; giữ lòng thành, chưa phải lúc tiến (tế là ẩn dụ).
[47.3] 六三困于石，據于蒺藜，入于其宮，不見其妻，凶。
  BY: 陰柔而不中正故有此象而其占則凶石指四蒺蔾指二宫謂三而妻則六也其義則繫辭備矣
  VI: Khốn ở đá, tựa vào cây gai; vào nhà không thấy vợ: xấu. — Âm không trung chính: trước bị đá chặn, dưới đè lên gai, về nhà mất chỗ dựa; tiến lui đều khốn.
[47.4] 九四來徐徐，困于金車，吝，有終。
  BY: 初六九四之正應九四處位不當不能濟物而初六方困于下又為九二所隔故其象如此然邪不勝正故其占雖為可吝而必有終也金車為九二象未詳疑坎有輪象也
  VI: Đến chậm chạp, khốn trong xe vàng; đáng tiếc, nhưng có kết quả. — Muốn xuống với hào đầu mà bị hào hai cản nên chậm; tà không thắng chính, cuối cùng vẫn tới.
[47.5] 九五劓刖，困于赤紱，乃徐有說，利用祭祀。
  BY: 劓音見睽刖音月説音悦○劓刖者傷於上下上下既傷則赤紱无所用而反為困矣九五當困之時上為陰揜下則乘剛故有此象然剛中而説體故能遲久而有説也占具象中又利用祭祀久當獲福
  VI: Bị cắt mũi chặt chân, khốn vì áo đỏ; rồi dần dần có vui; lợi dùng việc tế lễ. — Trên bị âm che, dưới cưỡi lên dương: bị thương cả hai đầu (ẩn dụ); nhờ cương trung, lâu dần thoát khốn.
[47.6] 上六困于葛藟，于臲卼，曰動悔。有悔，征吉。
  BY: 藟力軌反臲五結反卼五骨反○以陰柔處困極故有困于葛藟于臲卼曰動悔之象然物窮則變故其占曰若能有悔則可以征而吉矣
  VI: Khốn trong dây sắn, ở chỗ chênh vênh; tự nhủ “động thì hối”; biết hối thì tiến lên tốt. — Âm mềm ở cực khốn, vướng víu chênh vênh; cùng thì biến, biết hối mà đổi thì tiến được.

## 48 井
[48.1] 初六井泥不食，舊井无禽。
  BY: 泥乃計反○井以陽剛為泉上出為功初六以隂居下故為此象蓋井不泉而泥則人所不食而禽鳥亦莫之顧也
  VI: Giếng bùn không ăn được; giếng cũ không có chim đến. — Âm ở dưới cùng, giếng không có mạch mà toàn bùn: người không dùng, chim chẳng ngó, bị thời bỏ.
[48.2] 九二井谷射鮒，甕敝漏。
  BY: 谷余六反音育射石亦反鮒音附○九二剛中有泉之象然上无正應下比初六功不上行故其象如此
  VI: Nước ở khe đáy giếng chỉ rót xuống cho cá nhỏ; vò thủng rò nước. — Có nguồn mà không lên tới người dùng.
[48.3] 九三井渫不食，爲我心惻，可用汲，王明，並受其福。
  BY: 渫息列反○渫不停汚也井渫不食而使人心惻可用汲矣王明則汲井以及物而施者受者並受其福也九三以陽居陽在下之上而未為時用故其象占如此
  VI: Giếng đã vét mà không ai uống, khiến lòng ta xót; có thể múc dùng; vua sáng thì cùng nhận phúc. — Dương ở ngôi dương, sạch mà chưa được dùng; gặp người trên sáng suốt thì người cho kẻ nhận đều được phúc.
[48.4] 六四井甃，无咎。
  BY: 甃側救反○以六居四雖得其正然陰柔不泉則但能脩治而无及物之功故其象為井甃而占則无咎占者能自脩治則雖无及物之功而亦可以无咎矣
  VI: Xây thành giếng: không lỗi. — Âm ở ngôi âm, chính nhưng không có mạch: chỉ sửa sang được, chưa giúp tới người, vẫn không lỗi.
[48.5] 九五井洌，寒泉食。
  BY: 洌音列○洌潔也陽剛中正功及於物故為此象占者有其徳則契其象也
  VI: Giếng trong, nước suối lạnh được uống. — Dương cương trung chính, công đến được người, như giếng sạch nước mát cho mọi người uống.
[48.6] 上六井收勿幕，有孚元吉。
  BY: 收詩救反又如字幕音莫○收汲取也晁氏云收鹿盧收繘者也亦通幕蔽覆也有孚謂其出有源而不窮也井以上出為功而坎口不揜故上六雖非陽剛而其象如此然占者應之必有孚乃元吉也
  VI: Múc giếng lên, chớ đậy lại; có lòng tin thì rất tốt. — Giếng lấy việc đưa nước lên làm công; miệng giếng không đậy, nguồn bền không cạn, thật lòng thì rất tốt.

## 49 革
[49.1] 初九鞏用黃牛之革。
  BY: 鞏九勇反○雖當革時居初无應未可有為故為此象鞏固也黄中色牛順物革所以固物亦取卦名而義不同也其占為當堅確固守而不可以有為聖人之於變革其謹如此
  VI: Buộc chặt bằng da bò vàng. — Ở đầu quẻ, không có ứng, chưa thể làm gì: hãy giữ mình vững chắc, chưa vội đổi.
[49.2] 六二已日乃革之，征吉，无咎。
  BY: 六二柔順中正而為文明之主有應於上於是可以革矣然必已日然後革之則征吉而无咎戒占者猶未可遽變也
  VI: Đến ngày thì đổi; tiến thì tốt, không lỗi. — Âm nhu trung chính, làm chủ quẻ Ly, trên có ứng: đổi được, nhưng vẫn chờ đúng ngày, đừng vội.
[49.3] 九三征凶，貞厲，革言三就，有孚。
  BY: 過剛不中居離之極躁動於革者也故其占有征凶貞厲之戒然其時則當革故至於革言三就則亦有孚而可革也
  VI: Tiến thì xấu, giữ chính mà vẫn lo nguy; lời bàn đổi mới đã ba lần thành (xét kỹ) thì có lòng tin. — Dương cương quá, không trung, ở cực quẻ Ly, nóng vội muốn đổi; bàn kỹ nhiều lần cho chín thì mới được tin.
[49.4] 九四悔亡，有孚改命，吉。
  BY: 以陽居陰故有悔然卦已過中水火之際乃革之時而剛柔不偏又革之用也是以悔亡然又必有孚然後革乃可獲吉明占者有其徳而當其時又必有信乃悔亡而得吉也
  VI: Hối mất; có lòng tin, đổi mệnh: tốt. — Dương ở ngôi âm vốn có hối, nhưng đúng lúc đổi, cương nhu vừa phải; có lòng tin thì đổi mới tốt.
[49.5] 九五大人虎變，未占有孚。
  BY: 虎大人之象變謂希革而毛毨也在大人則自新新民之極順天應人之時也九五以陽剛中正為革之主故有此象占而得此則有此應然亦必自其未占之時人已信其如此乃足以當之耳
  VI: Bậc đại nhân biến như cọp (thay lông rực rỡ); chưa cần bói đã được người tin. — Dương cương trung chính, làm chủ việc đổi: tự đổi mới mình và dân, chưa bói người đã tin.
[49.6] 上六君子豹變，小人革面，征凶，居貞吉。
  BY: 革道已成君子如豹之變小人亦革面以聴從矣不可以往而居正則吉變革之事非得已者不可以過而上六之才亦不可以有行也故占者如之
  VI: Quân tử biến như báo; tiểu nhân đổi mặt; tiến thì xấu, ở yên giữ chính thì tốt. — Việc đổi đã xong: quân tử đổi thật, tiểu nhân đổi mặt mà nghe theo; đừng đổi thêm, giữ chính mới tốt.

## 50 鼎
[50.1] 初六鼎顛趾，利出否，得妾以其子，无咎。
  BY: 出尺遂反又如字否音鄙○居鼎之下鼎趾之象也上應九四則顛矣然當卦初鼎未有實而舊有否惡之積焉因其顛而出之則為利矣得妾而因得其子亦猶是也此爻之象如此而其占无咎蓋因敗以為功因賤以致貴也
  VI: Vạc lật chân lên, lợi đổ cái dơ ra; được thiếp mà nhờ đó có con: không lỗi. — Âm ở dưới cùng, ứng lên hào bốn nên vạc lật; nhân chỗ hỏng mà trút cái cũ dơ, biến hỏng thành được.
[50.2] 九二鼎有實，我仇有疾，不我能即，吉。
  BY: 仇音求○以剛居中鼎有實之象也我仇謂初隂陽相求而非正則相陷於惡而為仇矣二能以剛中自守則初雖近不能以就之是以其象如此而其占為如是則吉也
  VI: Vạc có đồ ăn; kẻ thù của ta (hào đầu) có tật, không đến gần ta được: tốt. — Dương cương ở giữa, có thực chất; hào đầu cầu gần mà không chính, giữ mình bằng đức trung thì nó không kéo được.
[50.3] 九三鼎耳革，其行塞，雉膏不食，方雨虧悔，終吉。
  BY: 行下孟反塞悉則反○以陽居鼎腹之中本有美實者也然以過剛失中越五應上又居下之極為變革之時故為鼎耳方革而不可舉移雖承上卦文明之腴有雉膏之美而不得以為人之食然以陽居陽為得其正苟能自守則隂陽將和而失其悔矣占者如是則初雖不利而終得吉也
  VI: Tai vạc bị đổi, đường đi bị tắc; mỡ chim trĩ không được ăn; sắp mưa thì bớt hối, cuối cùng tốt. — Dương cương quá, không trung, chưa được dùng; nhưng ở ngôi chính, biết tự giữ thì âm dương sẽ hòa, cuối cùng tốt.
[50.4] 九四鼎折足，覆公餗，其形渥，凶。
  BY: 折之舌反覆方服反餗送六反渥乙角反○晁氏曰形渥諸本作刑剭謂重刑也今從之九四居上任重者也而下應初六之隂則不勝其任矣故其象如此而其占凶也
  VI: Vạc gãy chân, đổ cháo của bậc công, bị hình phạt nặng (Chu Hi theo Triều thị đọc 形渥 là 刑剭): xấu. — Ở trên gánh việc nặng mà lại ứng với âm yếu ở dưới, không kham nổi: nhận việc quá sức thì hỏng.
[50.5] 六五鼎黃耳金鉉，利貞。
  BY: 𤣥典反○五於象為耳而有中徳故云黄耳金堅剛之物貫耳以舉鼎者也五虛中以應九二之堅剛故其象如此而其占則利在貞固而已或曰金以上九而言更詳之
  VI: Vạc tai vàng, quai vàng; lợi giữ chính. — Ở ngôi giữa, có đức trung, lòng rỗng mà ứng với hào hai cương: dùng người vững giúp, giữ chính bền thì lợi.
[50.6] 上九鼎玉鉉，大吉，无不利。
  BY: 上於象為而以陽居陰剛而能温故有玉之象而其占為大吉无不利蓋有是徳則如其占也
  VI: Vạc có quai ngọc: tốt lớn, không gì không lợi. — Dương ở ngôi âm, cứng mà ôn hòa như ngọc: có đức ấy thì không gì không lợi.

## 51 震
[51.1] 初九震來虩虩，後笑言啞啞，吉。
  BY: 成震之主處震之初故其占如此
  VI: Sấm đến thì sợ hãi, sau cười nói ha hả: tốt. — Dương làm chủ quẻ Chấn, ở đầu: biết sợ ngay từ đầu thì sau được yên vui.
[51.2] 六二震來厲，億喪貝，躋于九陵，勿逐，七日得。
  BY: 躋子西反○六二乘初九之剛故當震之来而危厲也億字未詳又當喪其貨貝而升於九陵之上然柔順中正足以自守故不求而自獲也此爻占具象中但九陵七日之象則未詳耳
  VI: Sấm đến nguy, liệu chừng mất của, lên chín gò cao; chớ đuổi, bảy ngày lại được. — Âm cưỡi trên dương cương nên gặp nguy, mất của; nhưng nhu thuận trung chính, tự giữ thì không đuổi cũng lại được.
[51.3] 六三震蘇蘇，震行无眚。
  BY: 蘇蘇緩散自失之状以隂居陽當震時而居不正是以如此占者若因懼而能行以去其不正則可以无眚矣
  VI: Sấm làm bàng hoàng mất hồn; nhân sợ mà đi (bỏ chỗ không chính) thì không tai vạ. — Âm ở ngôi dương, không chính nên hoảng hốt; nhân nỗi sợ mà sửa bỏ chỗ sai thì không vạ.
[51.4] 九四震遂泥。
  BY: 泥乃計反○以剛處柔不中不正陷於二隂之間不能自震也遂者无反之意泥滯溺也
  VI: Sấm mà sa luôn vào bùn. — Dương ở ngôi âm, không trung không chính, kẹt giữa hai âm: không tự chấn được, cứ thế chìm lầy.
[51.5] 六五震往來厲，億无喪，有事。
  BY: 喪息浪反○以六居五而處震時无時而不危也以其得中故无所喪而能有事也占者不失其中則雖危无喪矣
  VI: Sấm qua lại đều nguy; liệu chừng không mất, vẫn giữ được việc. — Âm ở ngôi năm, lúc chấn động không lúc nào không nguy; nhờ giữ được trung nên không mất, vẫn làm được việc.
[51.6] 上六震索索，視矍矍，征凶。震不于其躬，于其鄰，无咎。婚媾有言。
  BY: 索桑落反矍俱縛反○以隂柔處震極故為索索矍矍之象以是而行其凶必矣然能及其震未及其身之時恐懼脩省則可以无咎而亦不能免於婚媾之有言戒占者當如是也
  VI: Sấm làm rã rời, mắt nhìn ngơ ngác; tiến thì xấu. Sấm chưa tới mình mà tới hàng xóm thì (lo trước) không lỗi; việc hôn nhân có lời ra tiếng vào. — Âm nhu ở cuối cơn chấn nên run sợ; biết sợ mà sửa mình khi việc chưa tới thân thì không lỗi.

## 52 艮
[52.1] 初六艮其趾，无咎，利永貞。
  BY: 以隂柔居艮初為艮止之象占者如之則无咎而又以其隂柔故又戒其利永貞也
  VI: Dừng ở ngón chân: không lỗi; lợi giữ chính lâu dài. — Âm nhu ở đầu, dừng ngay từ lúc mới động nên không lỗi; nhưng tính nhu yếu nên phải giữ chính lâu dài.
[52.2] 六二艮其腓，不拯其隨，其心不快。
  BY: 拯之凌反○六二居中得正既止其腓矣三為限則腓所隨也而過剛不中以止乎上二雖中正而體柔弱不能往而拯之是以其心不快也此爻占在象中下爻放此
  VI: Dừng ở bắp chân, không cứu được người mình theo; lòng không vui. — Trung chính nhưng nhu yếu, phải theo hào ba cương mà không cứu được nó: biết đúng mà không giúp được, lòng không vui.
[52.3] 九三艮其限，列其夤，厲薰心。
  BY: 夤引真反○限身上下之際即腰胯也夤膂也止于腓則不進而已九三以過則不中當限之處而艮其限則不得屈伸而上下判隔如列其夤矣危厲熏心不安之甚也
  VI: Dừng ở ngang lưng, đứt rời thăn lưng; nguy, lòng nóng như hun. — Dương cương quá, không trung, dừng cứng ở chỗ giao trên dưới: trên dưới cách đứt, lòng bất an cùng cực.
[52.4] 六四艮其身，无咎。
  BY: 以隂居隂時止而止故為艮其身之象而占得无咎也
  VI: Dừng ở thân: không lỗi. — Âm ở ngôi âm, lúc nên dừng thì dừng: giữ yên được thân mình nên không lỗi.
[52.5] 六五艮其輔，言有序，悔亡。
  BY: 六五當輔之處故其象如此而其占悔亡也悔謂以隂居陽
  VI: Dừng ở mép (giữ miệng), lời nói có thứ tự; hối mất. — Âm ở ngôi dương vốn có hối; nhưng ở giữa, dè dặt lời nói, nói có thứ tự nên hối mất.
[52.6] 上九敦艮，吉。
  BY: 以陽剛居止之極敦厚於止者也
  VI: Dừng một cách đôn hậu: tốt. — Dương cương ở cuối quẻ Cấn, dừng một cách dày dặn, bền chắc đến cùng nên tốt.

## 53 漸
[53.1] 初六鴻漸于干，小子厲，有言，无咎。
  BY: 鴻之行有序而進有漸干水涯也始進於下未得所安而上復无應故其象如此而其占則為小子厲雖有言而於義則无咎也
  VI: Chim hồng tiến dần tới bờ nước; đứa nhỏ gặp nguy, có lời ra tiếng vào; không lỗi. — Mới tiến ở dưới, chưa yên chỗ, trên không có ứng: người non dễ bị nguy, bị nói, nhưng về lẽ không lỗi.
[53.2] 六二鴻漸于磐，飲食衎衎，吉。
  BY: 衎苦旦反○磐大石也漸逺於水進於磐而益安矣衎衎和樂意六二柔順中正進以其漸而上有九五之應故其象如此而占則吉也
  VI: Chim hồng tiến dần lên tảng đá, ăn uống vui vẻ: tốt. — Nhu thuận trung chính, tiến từ từ, trên có hào năm ứng: được yên vui, ăn uống chính đáng chứ không ăn không.
[53.3] 九三鴻漸于陸，夫征不復，婦孕不育，凶；利禦寇。
  BY: 復房六反○鴻水鳥陸非所安也九三過剛不中而无應故其象如此而其占夫征則不復婦孕則不育凶莫甚焉然以其過剛也故利禦寇
  VI: Chim hồng tiến dần lên đất bằng; chồng đi không về, vợ có mang không nuôi được: xấu; lợi chống giặc. — Dương cương quá, không trung, không ứng, như chim nước lên cạn: xấu; chỉ cái cứng ấy dùng chống giặc thì lợi.
[53.4] 六四鴻漸于木，或得其桷，无咎。
  BY: 桷音角○鴻不木棲桷平柯也或得平柯則可以安矣六四乘則而順巽故其象如此占者如之則无咎也
  VI: Chim hồng tiến dần lên cây, có khi được cành bằng để đậu: không lỗi. — Âm ở ngôi âm, thuận mà nhún: chỗ tuy không hợp, tìm được chỗ bằng mà đậu thì yên, không lỗi.
[53.5] 九五鴻漸于陵，婦三歲不孕，終莫之勝，吉。
  BY: 陵高阜也九五居尊六二正應在下而為三四所隔然終不能奪其正也故其象如此而占者如是則吉也
  VI: Chim hồng tiến dần lên gò; vợ ba năm không có mang, cuối cùng (kẻ ngăn trở) không thắng nổi: tốt. — Ở ngôi tôn, có hào hai chính ứng nhưng bị hào ba, bốn ngăn; rốt cuộc chúng không cướp được chính đạo.
[53.6] 上九鴻漸于陸，其羽可用爲儀，吉。
  BY: 胡氏程氏皆云陸當作逵謂雲路也今以韻讀之良是儀羽旄旌纛之飾也上九至高出乎人位之外而其羽毛可用以為儀飾位雖極高而不為无用之象故其占為如是則吉也
  VI: Chim hồng tiến dần lên đường mây (Chu Hi đọc 陸 là 逵), lông nó dùng làm đồ trang sức nghi lễ được: tốt. — Ở chỗ cao nhất, ngoài ngôi vị người đời mà vẫn có ích như lông chim làm nghi trượng: chí cao vững nên tốt.

## 54 歸妹
[54.1] 初九歸妹以娣，跛能履，征吉。
  BY: 娣音弟跛波我反○初九居下而无正應故為娣象然陽剛在女子為賢正之徳但為娣之賤僅能承助其君而已故又為跛能履之象而其占則征吉也
  VI: Em gái về làm vợ lẽ; què mà đi được; tiến thì tốt. — Dương cương ở dưới, không chính ứng: phận phụ mà có đức hiền, giúp được người trên nên tiến thì tốt.
[54.2] 九二眇能視，利幽人之貞。
  BY: 眇能視承上爻而言九二陽剛得中女之賢也上有正應而反隂柔不正乃女賢而配不良不能大成内助之功故為眇能視之象而其占則利幽人之貞也幽人亦抱道守正而不偶者也
  VI: Chột mà thấy được; lợi cho người ở ẩn giữ chính. — Dương cương được trung là người hiền, nhưng ứng với hào năm âm nhu không chính: gặp bạn đời không tốt, nên lặng giữ đạo.
[54.3] 六三歸妹以須，反歸以娣。
  BY: 六三隂柔而不中正又為説之主女之不正人莫之取者也故為未得所適而反歸為娣之象或曰須女之賤者
  VI: Em gái về mà phải chờ; quay lại làm vợ lẽ. — Âm nhu không trung chính, lại là chủ sự vui: người không chính thì không ai cưới, đành quay về làm phận lẽ.
[54.4] 九四歸妹愆期，遲歸有時。
  BY: 九四以陽居上體而无正應賢女不輕從人而愆期以待所歸之象正與六三相反
  VI: Em gái về lỡ hẹn; về muộn là có thời của nó. — Dương ở trên mà không có chính ứng: người hiền không dễ theo ai, lỡ hẹn để chờ đúng nơi về.
[54.5] 六五帝乙歸妹，其君之袂，不如其娣之袂良，月幾望，吉。
  BY: 𬒮彌計反○六五柔中居尊下應九二尚德而不貴飾故為帝女下嫁而服不盛之象然女徳之盛无以加此故又為月幾望之象而占者如之則吉也
  VI: Đế Ất gả em gái; tay áo của chính thất không đẹp bằng tay áo của vợ lẽ; trăng gần rằm: tốt. — Âm nhu, trung, ở ngôi tôn mà ứng hào hai: trọng đức hơn trang sức; đức đầy như trăng gần rằm.
[54.6] 上六女承筐无實，士刲羊无血，无攸利。
  BY: 刲苦圭反○上六以隂柔居歸妹之終而无應約婚而不終者也故其象如此而於占為无所利也
  VI: Đàn bà bưng giỏ không có gì, đàn ông cắt cổ dê không có máu: không lợi gì. — Âm nhu ở cuối, không có ứng: như hôn ước không thành, lễ có hình thức mà không có thực chất.

## 55 豐
[55.1] 初九遇其配主，雖旬无咎，往有尚。
  BY: 配主謂四旬均也謂皆陽也當豐之時明動相資故初九之遇九四雖皆陽剛而其占如此也
  VI: Gặp người chủ xứng đôi, dù ngang nhau cũng không lỗi; đi thì được quý. — Thời thịnh, sáng và động giúp nhau: hào đầu gặp hào bốn cùng là dương vẫn hợp sức được, chỉ đừng cầu hơn bạn.
[55.2] 六二豐其蔀，日中見斗，往得疑疾，有孚發若，吉。
  BY: 蔀音部○六二居豐之時為離之主至明者也而上應六五之柔暗故為豐蔀見斗之象蔀障蔽也大其障蔽故日中而昏也往而從之則昏暗之主必反見疑唯在積其誠意以感𤼵之則吉戒占者宜如是也虛中有孚之象
  VI: Che rèm dày, giữa trưa thấy sao Đẩu; đi thì bị nghi ngờ; lấy lòng tin mà khơi mở thì tốt. — Rất sáng mà ứng với hào năm nhu tối: đến theo thì bị nghi; chỉ lấy lòng thành tích lâu mà cảm mở mới tốt.
[55.3] 九三豐其沛，日中見沬，折其右肱，无咎。
  BY: 沬昧同莫佩反折食列反○沛一作斾謂旌幔也其蔽甚於蔀矣沬小星也三處明極而應上六雖不可用而非咎也故其象占如此
  VI: Che màn dày, giữa trưa thấy sao nhỏ; gãy cánh tay phải: không lỗi. — Ở cực sáng mà ứng hào trên âm tối, bị che đến không được dùng như gãy tay phải; nhưng không phải lỗi mình.
[55.4] 九四豐其蔀，日中見斗，遇其夷主，吉。
  BY: 象與六二同夷等夷也謂初九也其占為當豐而遇暗主下就同徳則吉也
  VI: Che rèm dày, giữa trưa thấy sao Đẩu; gặp người chủ ngang hàng: tốt. — Gặp chủ tối nên bị che; xuống tìm người cùng đức (hào đầu) để hợp sức thì tốt.
[55.5] 六五來章，有慶譽，吉。
  BY: 質雖柔暗若能來致天下之明則有慶譽而吉矣蓋因其柔暗而設此以開之占者能如是則如其占矣
  VI: Đem người tài về, có mừng và được khen: tốt. — Bản chất nhu tối, nhưng biết mời cái sáng của thiên hạ về giúp thì có mừng, có tiếng khen.
[55.6] 上六豐其屋，蔀其家，闚其戶，闃其无人，三歲不覿，凶。
  BY: 闃苦鶪反○以隂柔居豐極處動終明極而反暗者也故為豐大其屋而反以自蔽之象无人不覿亦言障蔽之深其凶甚矣
  VI: Nhà to lớn, che kín nhà mình; nhìn qua cửa, vắng không có người; ba năm không thấy: xấu. — Âm nhu ở cực thịnh, sáng tột mà hóa tối: nhà càng to càng tự che kín, cô lập nên xấu.

## 56 旅
[56.1] 初六旅瑣瑣，斯其所取災。
  BY: 當旅之時以隂柔居下位故其象占如此
  VI: Đi xa mà nhỏ nhen vụn vặt; đó là tự chuốc vạ. — Âm nhu ở chỗ thấp lúc xa nhà: tính toán vụn vặt, chí hẹp hòi nên tự chuốc vạ.
[56.2] 六二旅即次，懷其資，得童僕貞。
  BY: 即次則安懐資則裕得其童僕之貞信則无欺而有賴旅之最吉者也二有柔順中正之徳故其象占如此
  VI: Đi xa tới chỗ trọ, mang theo của, được đứa hầu trung thành. — Nhu thuận trung chính: có chỗ ở, có của, có người hầu trung tín; là cảnh tốt nhất của người xa nhà.
[56.3] 九三旅焚其次，喪其童僕，貞厲。
  BY: 喪息浪反象同○過剛不中居下之上故其象占如此喪其童僕則不止於失其心矣故貞字連下句為義
  VI: Đi xa mà cháy chỗ trọ, mất đứa hầu; dù chính cũng nguy. — Dương cương quá, không trung, ở trên quẻ dưới, kiêu cứng với người dưới nên mất chỗ ở, mất người giúp.
[56.4] 九四旅于處，得其資斧，我心不快。
  BY: 以陽居隂處上之下用柔能下故其象占如此然非其正位又上无剛陽之與下唯隂柔之應故其心有所不快也
  VI: Đi xa ở tạm một nơi, được của và rìu; lòng ta không vui. — Dương ở ngôi âm, biết nhún nên có chỗ dừng, có của; nhưng ngôi không chính, trên không người giúp nên lòng chưa vui.
[56.5] 六五射雉一矢亡，終以譽命。
  BY: 射石亦反○雉文明之物離之象也六五柔順文明又得中道為離之主故得此爻者為射雉之象雖不无亡矢之費而所喪不多終有譽命也
  VI: Bắn chim trĩ, mất một mũi tên; cuối cùng được tiếng khen và tước mệnh. — Nhu thuận, sáng, được trung, làm chủ quẻ Ly: tốn chút ít mà sau được tiếng tốt thấu tới người trên.
[56.6] 上九鳥焚其巢，旅人先笑後號咷。喪牛于易，凶。
  BY: 喪易並去聲○上九過剛處旅之上離之極驕而不順凶之道也故其象占如此
  VI: Chim cháy tổ; người đi xa trước cười sau kêu khóc; mất bò lúc sơ ý dễ dãi: xấu. — Dương cương quá ở trên cùng lúc xa nhà, kiêu mà không thuận: mất chỗ dựa, sơ ý mất luôn cái quý.

## 57 巽
[57.1] 初六進退，利武人之貞。
  BY: 初以隂居下為巽之主卑巽之過故為進退不果之象若以武人之貞處之則有以濟其所不及而得所宜矣
  VI: Tiến lui do dự; lợi về sự giữ chính của người võ. — Âm ở dưới, làm chủ quẻ Tốn, nhún quá nên tiến lui không quyết; lấy sự cứng cỏi của người võ bù vào thì ổn.
[57.2] 九二巽在牀下，用史巫紛若，吉无咎。
  BY: 二以陽處隂而居下有不安之意然當巽之時不厭其卑而二又居中不至已甚故其占為能過於巽而丁寧煩悉其辭以自道達則可以吉而无咎亦竭誠意以祭祀之吉占也
  VI: Khom mình dưới giường; dùng thầy sử, thầy cúng rất nhiều: tốt, không lỗi. — Dương ở ngôi âm, chỗ thấp, nhún quá; nhưng được trung, như người nói đi nói lại cho tỏ hết lòng thành thì tốt.
[57.3] 九三頻巽，吝。
  BY: 過剛不中居下之上非能巽者勉為屢失吝之道也故其象占如此
  VI: Nhún nhường lặp đi lặp lại (gượng làm rồi lại hỏng): đáng tiếc. — Dương cương quá, không trung, vốn không biết nhún, gượng làm nên hỏng mãi.
[57.4] 六四悔亡，田獲三品。
  BY: 隂柔无應承乗皆剛宜有悔也而以隂居隂處上之下故得悔亡而又為卜田之吉占也三品者一為乾豆一為賓客一以充庖
  VI: Hối mất; đi săn được ba loại. — Âm không ứng, kẹp giữa các dương, lẽ ra có hối; nhưng ở ngôi chính, chịu dưới người trên nên hối mất, có công.
[57.5] 九五貞吉悔亡，无不利。无初有終，先庚三日，後庚三日，吉。
  BY: 先西薦反後胡豆反○九五剛健中正而居巽體故有悔以有貞而吉也故得亡其悔而无不利有悔是无初也亡之是有終也庚更也事之變也先庚三日丁也後庚三日癸也丁所以丁寧於其變之前癸所以揆度於其變之後有所變更而得此占者如是則吉也
  VI: Giữ chính thì tốt, hối mất, không gì không lợi; không có đầu mà có cuối; trước ngày Canh ba ngày, sau ngày Canh ba ngày: tốt. — Dương cương trung chính nên hối mất; đổi việc thì dặn kỹ trước (ngày Đinh), xét kỹ sau (ngày Quý).
[57.6] 上九巽在牀下，喪其資斧，貞凶。
  BY: 喪息浪反下同○巽在牀下過於巽者也喪其資斧失所以㫁也如是則雖貞亦凶矣居巽之極失其陽剛之徳故其象占如此
  VI: Khom mình dưới giường, mất của và rìu; dù chính cũng xấu. — Ở cuối quẻ Tốn, nhún quá đến mất cứng cỏi, mất cả cái để quyết đoán: xấu.

## 58 兌
[58.1] 初九和兌，吉。
  BY: 以陽爻居説體而處最下又无係應故其象占如此
  VI: Vui hòa: tốt. — Dương ở dưới cùng của quẻ vui, không vướng ứng riêng: vui hòa mà chính, chưa có gì đáng ngờ.
[58.2] 九二孚兌，吉，悔亡。
  BY: 剛中為孚居隂為悔占者以孚而説則吉而悔亡矣
  VI: Vui bằng lòng thành: tốt, hối mất. — Dương cương ở giữa là có thành tín, ở ngôi âm nên có hối; vui bằng lòng thật thì hối mất.
[58.3] 六三來兌，凶。
  BY: 隂柔不中正為兌之主上无所應而反來就二陽以求説凶之道也
  VI: Tìm đến để cầu vui: xấu. — Âm nhu không trung chính, trên không ứng, lại xuống tìm hai dương cầu vui: xu nịnh nên xấu.
[58.4] 九四商兌，未寧，介疾有喜。
  BY: 四上承九五之中正而下比六三之柔邪故不能決而商度所説未能有定然質本陽剛故能介然守正而疾惡柔邪也如此則有喜矣象占如此為戒深矣
  VI: Cân nhắc niềm vui, chưa yên; dứt khoát giữ chính, ghét bỏ cái tà thì có mừng. — Trên theo hào năm chính, dưới gần hào ba tà nên phân vân; nhờ bản chất dương cứng, dứt khoát giữ chính thì có mừng.
[58.5] 九五孚于剝，有厲。
  BY: 剝謂隂能剝陽者也九五陽剛中正然當説之時而居尊位密近上六上六隂柔為説之主處説之極能妄説以剝陽者也故其占但戒以信于上六則有危也
  VI: Tin vào kẻ bóc mòn (tiểu nhân): có nguy. — Dương cương trung chính ở ngôi tôn, nhưng gần sát kẻ khéo làm vui để bào mòn mình: tin nó thì nguy.
[58.6] 上六引兌。
  BY: 上六成説之主以隂居説之極引下二陽相與為説而不能必其從也故九五當戒而此爻不言其吉凶
  VI: Dẫn dụ để vui. — Âm ở cực vui, kéo hai dương dưới theo mình mà chưa chắc được theo; lời hào không nói tốt xấu.

## 59 渙
[59.1] 初六用拯馬壯，吉。
  BY: 居卦之初渙之始也始渙而拯之為力既易又有壮馬其吉可知初六非有濟渙之才但能順乎九二故其象占如此
  VI: Dùng ngựa mạnh để cứu: tốt. — Tan rã mới chớm, cứu thì dễ; tự mình không đủ tài nhưng biết thuận theo hào hai cương mạnh nên tốt.
[59.2] 九二渙奔其机，悔亡。
  BY: 机音几○九而居二宜有悔也然當渙之時來而不窮能亡其悔者也故其象占如此蓋九奔而二机也
  VI: Lúc tan rã chạy đến chỗ tựa: hối mất. — Dương ở ngôi âm lẽ có hối, nhưng lúc tan rã đến được chỗ vững như ghế tựa nên hối mất.
[59.3] 六三渙其躬，无悔。
  BY: 陰柔而不中正有私於已之象也然居得陽位志在濟時能散其私以得无悔故其占如此大率此上四爻皆因渙以濟渙者也
  VI: Tan cái thân riêng của mình: không hối. — Âm không trung chính, có lòng riêng; nhưng chí ở việc cứu thời, bỏ được cái riêng nên không hối.
[59.4] 六四渙其羣，元吉。渙有丘，匪夷所思。
  BY: 居隂得正上承九五當濟渙之任者也下无應與為能散其朋黨之象占者如是則大善而吉又言能散其小羣以成大羣使所散者聚而若丘則非常人思慮之所及也
  VI: Tan bè đảng: rất tốt. Tan rồi tụ lại thành gò lớn, không phải điều người thường nghĩ tới. — Âm ở ngôi âm, chính, gánh việc cứu tan rã: bỏ phe nhỏ để thành khối lớn, điều người thường không nghĩ tới.
[59.5] 九五渙汗其大號，渙王居，无咎。
  BY: 陽剛中正以居尊位當渙之時能散其號令與其居積則可以濟渙而无咎矣故其象占如此九五巽體有號令之象汗謂如汗之出而不反也渙王居如陸贄所謂散小儲而成大儲之意
  VI: Ban bố hiệu lệnh lớn như mồ hôi ra (không trở lại); tán của cải vua tích chứa (ban ra cho dân): không lỗi. — Dương cương trung chính ở ngôi tôn: ra lệnh lớn dứt khoát, đem của tích trữ ban ra để gom lòng người.
[59.6] 上九渙其血，去逖出，无咎。
  BY: 去起吕反○上九以陽居渙極能出乎渙故其象占如此血謂傷害逖當作惕與小畜六四同言渙其血則去渙其惕則出也
  VI: Làm tan sự tổn hại thì thoát đi, làm tan nỗi lo sợ thì ra khỏi (Chu Hi đọc 逖 là 惕): không lỗi. — Dương ở cực của Hoán, ra được ngoài cảnh tan rã: tránh xa chỗ tổn hại, thoát khỏi lo sợ nên không lỗi.

## 60 節
[60.1] 初九不出戶庭，无咎。
  BY: 户庭户外之庭也陽剛得正居節之初未可以行能節而止者也故其象占如此
  VI: Không ra khỏi sân ngoài cửa buồng (hộ đình): không lỗi. — Dương cương đắc chính, ở đầu thời Tiết, chưa nên đi: biết dừng đúng lúc nên không lỗi.
[60.2] 九二不出門庭，凶。
  BY: 門庭門内之庭也九二當可行之時而失剛不正上无應與知節而不知通故其象占如
  VI: Không ra khỏi sân trong cổng (môn đình): xấu. — Đã đến lúc nên đi mà dương ở ngôi âm, không ứng: chỉ biết tiết chế mà không biết thông, lỡ thời.
[60.3] 六三不節若，則嗟若，无咎。
  BY: 隂柔而不中正以當節時非能節者故其象占如此
  VI: Không tiết chế thì phải than thở: không trách ai được. — Âm nhu không trung chính, gặp thời Tiết mà không biết tiết chế: tự chuốc than thở, không trách ai được.
[60.4] 六四安節，亨。
  BY: 柔順得正上承九五自然有節者也故其象占如此
  VI: Yên với tiết chế: hanh thông. — Âm nhu đắc chính, thuận theo hào năm ở trên: tiết chế tự nhiên, yên ổn nên hanh thông.
[60.5] 九五甘節，吉；往有尚。
  BY: 所謂當位以節中正以通者也故其象占如此
  VI: Tiết chế một cách dễ chịu: tốt; đi thì được quý. — Dương ở ngôi chính giữa, tiết chế đúng mực mà thông suốt: mình thấy ngọt nên đi đâu cũng được quý.
[60.6] 上六苦節，貞凶，悔亡。
  BY: 居節之極故為苦節既處過極故雖得正而不免於凶然禮奢寧儉故雖有悔而終得亡之也
  VI: Tiết chế khắc khổ: dù chính cũng xấu; (nhưng thà kiệm hơn xa hoa nên) hối mất. — Ở cực thời Tiết, quá mức thành khổ nên dù chính cũng xấu; nhưng thà kiệm hơn phung phí, nên hối rồi cũng mất.

## 61 中孚
[61.1] 初九虞吉，有他不燕。
  BY: 他湯何反○當中孚之初上應六四能度其可信而信之則吉復有他焉則失其所以度之之正而不得其所安矣戒占者之辭也
  VI: Liệu định (chỗ tin) thì tốt; có ý khác thì không yên. — Mới vào thời tin, ứng với hào bốn: xét kỹ người đáng tin rồi mới tin thì tốt; lại sinh lòng khác thì mất yên.
[61.2] 九二鳴鶴在陰，其子和之，我有好爵，吾與爾靡之。
  BY: 和胡卧反靡亡池反○九二中孚之實而九五亦以中孚之實應之故有鶴鳴子和我爵爾靡之象鶴在隂謂九居二好爵謂得中靡與縻同言懿徳人之所好故好爵雖我之所獨有而彼亦係戀之也
  VI: Chim hạc kêu trong bóng râm, con nó họa theo; ta có tước tốt, ta với ngươi cùng gắn bó (với nó). — Dương cương ở giữa, lòng thật, hào năm cũng thật mà ứng: đức tốt tự cảm, người khác cũng quý mến, gắn bó.
[61.3] 六三得敵，或鼓或罷，或泣或歌。
  BY: 敵謂上九信之窮者六三隂柔不中正以居説極而與之為應故不能自主而其象如此
  VI: Gặp kẻ đối ứng (hào trên), khi đánh trống, khi thôi; khi khóc, khi hát. — Âm nhu không trung chính, ở cực vui, lại ứng với kẻ tin đến cùng cực: không tự làm chủ, vui buồn thất thường.
[61.4] 六四月幾望，馬匹亡，无咎。
  BY: 幾音機望无方反○六四居隂得正位近於君為月幾望之象馬匹謂初與已為匹四乃絶之而上以信於五故為馬匹亡之象占者如是則无咎也
  VI: Trăng gần rằm; ngựa mất bạn đi cặp: không lỗi. — Âm ở ngôi âm, chính, gần vua: dứt bạn ngang hàng (hào đầu) để một lòng tin người trên, nên không lỗi.
[61.5] 九五有孚攣如，无咎。
  BY: 攣力圓反○九五剛健中正中孚之實而居尊位為孚之主者也下應九二與之同徳故其象占如此
  VI: Có lòng tin gắn bó: không lỗi. — Dương cương trung chính ở ngôi tôn, làm chủ lòng tin, cùng đức với hào hai: tin gắn chặt nên không lỗi.
[61.6] 上九翰音登于天，貞凶。
  BY: 居信之極而不知變雖得其貞亦凶道也故其象占如此雞曰翰音乃巽之象居巽之極為登于天雞非登天之物而欲登天信非所信而不知變亦猶是也
  VI: Tiếng gà bay lên tới trời; dù chính cũng xấu. — Ở cực của tin mà không biết biến, như gà muốn bay lên trời: tin điều không đáng tin thì dù chính cũng xấu.

## 62 小過
[62.1] 初六飛鳥以凶。
  BY: 初六隂柔上應九四又居過時上而不下者也飛鳥遺音不宜上宜下故其象占如此郭璞洞林占得此者或致羽蟲之孽
  VI: Chim bay (lên cao) nên gặp xấu. — Âm nhu ở dưới mà ứng lên hào bốn, lúc nên xuống lại muốn lên: như chim bay cao, tự chuốc xấu.
[62.2] 六二過其祖，遇其妣；不及其君，遇其臣；无咎。
  BY: 六二柔順中正進則過三四而遇六五是過陽而反遇隂也如此則不及六五而自得其分是不及君而適遇其臣也皆過而不過守正得中之意无咎之道也故其象占如此
  VI: Vượt qua ông, gặp bà; không vượt tới vua, gặp được bề tôi: không lỗi. — Nhu thuận trung chính: vượt mà không quá, không lấn tới vua mà giữ phận bề tôi, nên không lỗi.
[62.3] 九三弗過防之，從或戕之，凶。
  BY: 戕在良反○小過之時事每當過然後得中九三以剛居正衆隂所欲害者也而自恃其剛不肯過為之備故其象占如此故占者能過防之則可以免矣
  VI: Không chịu đề phòng hơn mức thường, cứ buông theo thì có kẻ hại: xấu. — Dương cương đắc chính, bị bầy âm muốn hại mà cậy cứng không phòng bị: thời này phải phòng kỹ hơn lệ thường.
[62.4] 九四无咎，弗過遇之。往厲必戒，勿用永貞。
  BY: 當過之時以剛處柔過乎恭矣无咎之道也弗過遇之言弗過於剛而適合其宜也往則過矣故有厲而當戒陽性堅剛故又戒以勿用永貞言當隨時之宜不可固守也或曰弗過遇之若以六二爻例則當如此説若依九三爻例則過遇當如過防之義未詳孰是當闕以俟知者
  VI: Không lỗi; không quá (cứng) mà vừa hợp; đi thì nguy, phải răn; chớ dùng (cách) giữ chính lâu dài (mà phải tùy thời). — Dương ở ngôi âm, cứng mà biết mềm nên vừa hợp, không lỗi; tiến thêm là quá, phải tùy thời, đừng cố giữ.
[62.5] 六五密雲不雨，自我西郊，公弋取彼在穴。
  BY: 弋餘職反○以隂居尊又當隂過之時不能有為而弋取六二以為助故有此象在穴隂物也兩陰相得其不能濟大事可知
  VI: Mây dày không mưa, từ vùng ngoài thành phía tây của ta; bậc công bắn bắt con thú trong hang. — Âm ở ngôi tôn lúc âm vượt, bất lực, tìm hào hai âm giúp sức; hai âm gặp nhau khó thành việc lớn.
[62.6] 上六弗遇過之，飛鳥離之，凶，是謂災眚。
  BY: 眚生領反○六以隂居動體之上處隂過之極過之已高而甚逺者也故其象占如此或曰遇過恐亦只當作過遇義同九四未知是否
  VI: Không gặp mà vượt quá; chim bay xa mất: xấu, gọi là tai vạ. — Âm ở trên cùng quẻ động, lúc âm vượt đến cực: vượt đã quá cao, quá xa nên chuốc tai vạ.

## 63 既濟
[63.1] 初九曳其輪，濡其尾，无咎。
  BY: 曳以制反濡音如○輪在下尾在後初之象也曳輪則車不前濡尾則狐不濟既濟之初謹戒如是无咎之道占者如是則无咎矣
  VI: Kéo bánh xe lại, ướt đuôi: không lỗi. — Mới xong việc mà biết kìm lại như kéo bánh xe, như cáo ướt đuôi không vội qua: cẩn trọng nên không lỗi.
[63.2] 六二婦喪其茀，勿逐，七日得。
  BY: 喪息浪反茀力佛反○二以文明中正之徳上應九五剛陽中正之君宜得行其志而九五居既濟之時不能下賢以行其道故二有婦喪其茀之象茀婦車之蔽言失其所以行也然中正之道不可終廢時過則行矣故又有勿逐而自得之戒
  VI: Đàn bà mất tấm rèm xe; chớ đuổi, bảy ngày lại được. — Trung chính mà người trên không dùng, như mất đồ che xe không đi được; đạo trung không bỏ mãi, chờ thì tự được.
[63.3] 九三高宗伐鬼方，三年克之，小人勿用。
  BY: 既濟之時以剛居剛高宗伐鬼方之象也三年克之言其久而後克戒占者不可輕動之意小人勿用占法與師上六同
  VI: Cao Tông đánh nước Quỷ Phương, ba năm mới thắng; tiểu nhân chớ dùng. — Dương ở ngôi dương lúc việc đã thành, như đánh xa ba năm mới thắng: chớ khinh suất hành động, chớ dùng tiểu nhân.
[63.4] 六四繻有衣袽，終日戒。
  BY: 繻而朱反袽女居反○既濟之時以柔居柔能預備而戒懼者也故其象如此程子曰繻當作濡衣袽所以塞舟之罅漏
  VI: Thuyền rò (Chu Hi dẫn Trình Tử đọc 繻 là 濡) có sẵn giẻ để bít; suốt ngày cảnh giác. — Âm ở ngôi âm lúc việc đã xong, biết phòng sẵn và lo sợ: như thuyền có sẵn giẻ bít chỗ rò.
[63.5] 九五東鄰殺牛，不如西鄰之禴祭，實受其福。
  BY: 東陽西隂言九五居尊而時已過不如六二之在下而始得時也又當文王與紂之事故其象占如此彖辭初吉終亂亦此意也
  VI: Hàng xóm phía đông giết bò, không bằng lễ mọn của hàng xóm phía tây mà thật nhận phúc. — Hào năm ở ngôi tôn mà thời thịnh đã qua, không bằng hào hai ở dưới vừa gặp thời: đúng thời hơn phô trương.
[63.6] 上六濡其首，厲。
  BY: 既濟之極險體之上而以隂柔處之為狐涉水而濡其首之象占者不戒危之道也
  VI: Ướt cả đầu: nguy. — Âm nhu ở cực của Ký Tế, trên quẻ hiểm, như cáo lội ướt cả đầu: không răn ngừa thì nguy.

## 64 未濟
[64.1] 初六濡其尾，吝。
  BY: 以隂居下當未濟之初未能自進故其象占如此
  VI: Ướt đuôi: đáng tiếc. — Âm ở dưới cùng lúc việc chưa thành, chưa đủ sức tự tiến: liều qua thì ướt đuôi, đáng tiếc.
[64.2] 九二曳其輪，貞吉。
  BY: 以九二應六五而居柔得中為能自止而不進得為下之正也故其象占如此
  VI: Kéo bánh xe lại; giữ chính thì tốt. — Dương ở ngôi nhu, được trung, ứng hào năm: biết tự hãm lại không vội tiến, giữ đúng phận dưới nên tốt.
[64.3] 六三未濟，征凶，利涉大川。
  BY: 隂柔不中正居未濟之時以征則凶然以柔乘剛將出乎故有利涉之象故其占如此蓋行者可以水浮而不可以陸走也或疑利字上當有不字
  VI: Chưa qua sông, tiến thì xấu; lợi vượt sông lớn (Chu Hi ngờ trước chữ 利 sót chữ 不: “không lợi vượt sông lớn”). — Âm nhu không trung chính lúc chưa xong: tiến bừa thì xấu; nhưng sắp ra khỏi hiểm, nương nước mà đi thì lợi.
[64.4] 九四貞吉，悔亡，震用伐鬼方，三年有賞于大國。
  BY: 以九居四不正而有悔也能勉而貞則悔亡矣然以不貞之資欲勉而貞非極其陽剛用力之久不能也故為伐鬼方三年而受賞之象
  VI: Giữ chính thì tốt, hối mất; dùng uy đánh nước Quỷ Phương, ba năm được thưởng nước lớn. — Dương ở ngôi âm, không chính nên có hối; gắng giữ chính thì hối mất, nhưng phải dốc sức lâu như đánh xa ba năm.
[64.5] 六五貞吉，无悔，君子之光，有孚，吉。
  BY: 以六居五亦非正也然文明之主居中應剛虛心以求下之助故得貞而吉且无悔又有光煇之盛信實而不妄吉而又吉也
  VI: Giữ chính thì tốt, không hối; ánh sáng của quân tử, có lòng tin: tốt. — Âm ở ngôi tôn vốn không chính, nhưng sáng, trung, khiêm hư tìm người giúp: chính mà tốt, đức sáng tỏa rộng.
[64.6] 上九有孚于飲酒，无咎，濡其首，有孚失是。
  BY: 以剛明居未濟之極時将可以有為而自信自養以俟命无咎之道也若縱而不反如狐之涉水而濡其首則過於自信而失其義矣
  VI: Có lòng tin mà uống rượu (thong thả chờ thời): không lỗi; (buông thả đến) ướt cả đầu thì có lòng tin mà mất lẽ phải. — Dương cương sáng ở cuối thời chưa xong, sắp làm được việc: tự tin chờ thời thì được, buông thả thì hỏng.