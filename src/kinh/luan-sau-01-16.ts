// Luận sâu, quẻ 1–16. Quy tắc: docs/thap-duc/QUY-TAC-LUAN-SAU.md; quẻ 5 là mẫu.
import type { LuanSau } from './luan-sau';

export const SAU_01_16: Record<number, LuanSau> = {
  1: { // Càn
    viSao: {
      v: 'Lời quẻ Càn có hai nửa. Nửa đầu là lời đoán: rất hanh thông, vì đạo Càn lớn và thông suốt. Nửa sau là điều kiện: phải chính và bền thì mới giữ được tới cuối. Hai nửa gắn chặt vào nhau, vì không có lúc kết lại cho chắc thì cũng không có gì để bắt đầu vòng sau. Thoán truyện đọc rộng hơn, coi nguyên, hanh, lợi, trinh là bốn đức của trời, rồi của bậc thánh ở ngôi cao. Chu Hi nhận rằng cách đọc ấy có chỗ không phải nghĩa cũ của Văn Vương, nhưng hai cách vẫn đi song song được.',
      can: [
        { han: '文王以為乾道大通而至正', viet: 'Văn Vương cho rằng đạo Càn thông suốt lớn lao và rất chính.' },
        { han: '必利在正固然後可以保其終也', viet: 'Ắt lợi ở chỗ chính và bền, rồi sau mới giữ được tới cuối.' },
        { han: '不終則无始不貞則无以為元也', viet: 'Không có kết thì không có đầu, không có trinh thì không lấy gì làm nguyên.' },
        { han: '雖其文義有非文王之舊者然讀者各以其意求之則並行而不悖也', viet: 'Tuy nghĩa văn có chỗ không phải nghĩa cũ của Văn Vương, nhưng người đọc cứ theo ý từng bên mà tìm thì hai đường cùng đi, không trái nhau.' },
      ],
    },
    hao: [
      { v: 'Rồng chỉ khí dương. Bảo “chớ dùng” không phải vì rồng này kém, mà vì khí dương còn ở dưới, chưa đem ra dùng được. Văn ngôn tả đó là người có đức mà ở ẩn, không ai cho là phải cũng không buồn. Chu Hi thêm rằng sáu hào trong Văn ngôn đều lấy bậc thánh mà giảng, chỉ khác ở chỗ ẩn hay hiện, không khác nhau về sâu hay nông.', can: [
        { han: '初陽在下未可施用', viet: 'Khí dương đầu tiên ở dưới, chưa thể đem ra dùng.' },
        { han: '遯世无悶，不見是而无悶', viet: 'Lánh đời mà không buồn, chẳng được ai cho là phải cũng không buồn.' },
        { han: '有隱顯而无淺深也', viet: 'Có khác về ẩn và hiện, không khác về nông và sâu.' }] },
      { v: 'Lên tới mặt ruộng là đã ra khỏi chỗ ẩn, và ơn đã thấm tới muôn vật. Hào này chưa có ngôi cao, nhưng đức của bậc đại nhân đã rõ, nên ai gặp được người ấy thì lợi. Chu Hi còn chỉ ra một chiều ngược lại: nếu chính người bói có đức của rồng hiện, thì bậc đại nhân nên gặp lại là hào năm ở trên.', can: [
        { han: '出潛離隱澤及於物', viet: 'Ra khỏi chỗ chìm, lìa chỗ ẩn, ơn thấm tới muôn vật.' },
        { han: '九二雖未得位而大人之德已著', viet: 'Hào hai tuy chưa được ngôi mà đức của bậc đại nhân đã rõ.' },
        { han: '若有見龍之德則為利見九五在上之大人矣', viet: 'Nếu có đức của rồng hiện thì lại là lợi gặp bậc đại nhân ở trên, tức hào năm.' }] },
      { v: 'Các hào kia lấy hình con rồng, riêng hào này nói về quân tử, và Chu Hi hiểu đó chính là người đang bói. Chỗ đứng thật sự nguy: cứng chồng lên cứng, không ở giữa, lại ở trên cùng quẻ dưới. Nhưng tính cứng mạnh ấy cũng là thứ khiến người ta hăng hái và biết lo răn được. Nguy là do chỗ đứng, còn “không lỗi” là nhờ biết lo sợ. Văn ngôn tả người ấy ở ngôi trên không kiêu, ở ngôi dưới không lo.', can: [
        { han: '重剛不中居下之上乃危地也', viet: 'Cứng chồng lên cứng, không ở giữa, lại ở trên cùng quẻ dưới, đó là chỗ nguy.' },
        { han: '君子指占者而言言能憂懼如是則雖處危地而无咎也', viet: 'Quân tử là chỉ người bói, ý nói biết lo sợ như thế thì dù ở chỗ nguy cũng không lỗi.' },
        { han: '居上位而不驕，在下位而不憂', viet: 'Ở ngôi trên mà không kiêu, ở ngôi dưới mà không lo.' }] },
      { v: 'Vực là chỗ sâu tối không dò được. Rồng ở đó trông như thấp hơn ruộng, nhưng chỉ một cái nhảy là hướng thẳng lên trời. Hào dương ở ngôi âm, vừa bước sang quẻ trên, nên còn lưỡng lự là phải. Lời hào không thúc tiến cũng không bảo lùi: tùy thời mà tiến hay lui thì không lỗi. Tiểu tượng nói tiến lên không lỗi; Chu Hi giảng thêm là có thể tiến mà không nhất thiết phải tiến.', can: [
        { han: '淵者上空下洞深昧不測之所龍之在是若下於田或躍而起則向乎天矣', viet: 'Vực là nơi trên trống dưới hút, sâu tối không dò được. Rồng ở đó như thấp hơn ruộng, nhưng có khi nhảy vọt lên thì hướng tới trời.' },
        { han: '其占能隨時進退則无咎也', viet: 'Lời đoán là: biết tùy thời mà tiến lui thì không lỗi.' },
        { han: '可以進而不必進也', viet: 'Có thể tiến, nhưng không nhất thiết phải tiến.' }] },
      { v: 'Ở đây đức và ngôi gặp nhau: cứng mạnh, trung chính mà ngồi chỗ tôn quý, như người có đức bậc thánh ở đúng ngôi bậc thánh. Văn ngôn giảng cái lợi được gặp bằng lẽ cùng tiếng thì ứng nhau: bậc thánh dấy lên thì mọi người đều trông thấy. Lời đoán đọc được từ hai phía. Người thường thì lợi gặp bậc đại nhân ở trên; còn ai đang có ngôi ấy thì lợi gặp người hiền ở dưới, tức hào hai.', can: [
        { han: '如以聖人之德居聖人之位', viet: 'Như lấy đức của bậc thánh mà ở ngôi của bậc thánh.' },
        { han: '聖人作而萬物覩', viet: 'Bậc thánh dấy lên thì muôn người đều trông vào.' },
        { han: '若有其位則為利見九二在下之大人也', viet: 'Nếu có ngôi ấy thì lại là lợi gặp bậc đại nhân ở dưới, tức hào hai.' }] },
      { v: 'Cái đáng ngại không phải là cao, mà là lên quá rồi không xuống được nữa. Dương đã cùng ở trên thì hễ động là có hối. Văn ngôn nói rõ cảnh ấy: quý mà không có ngôi, cao mà không có dân, người hiền ở dưới mà không giúp. Chu Hi giải vì sao họ không tới giúp: hào này ở quá cao và lòng đã tự mãn. Tiểu tượng gọi đó là đầy, mà đầy thì không giữ lâu được.', can: [
        { han: '亢者過於上而不能下之意也', viet: 'Kháng có ý là lên quá mức mà không xuống được.' },
        { han: '陽極於上動必有悔', viet: 'Dương đã cùng ở trên, động thì ắt có hối.' },
        { han: '以上九過高志滿不來輔助之也', viet: 'Vì hào trên cùng quá cao và lòng đã đầy, nên họ không tới giúp.' },
        { han: '盈不可久也', viet: 'Đã đầy thì không giữ lâu được.' }] },
    ],
    dung: { v: 'Lời này dành cho khi cả sáu hào cùng biến. Sáu dương đều hóa âm là cứng mà biết mềm, nên thành cảnh bầy rồng không con nào đứng đầu, và được lời tốt. Tiểu tượng cho lý do: đức của trời không thể đứng làm đầu. Chu Hi đọc câu ấy là dương cứng không nên giành đứng trước muôn vật. Ông còn nối lời này với quẻ Khôn, nơi giành đi trước thì lạc, đi sau thì được.', can: [
      { han: '六陽皆變剛而能柔吉之道也', viet: 'Sáu dương đều biến, cứng mà biết mềm, đó là đường tốt.' },
      { han: '陽剛不可為物先故六陽皆變而吉', viet: 'Dương cứng không nên đứng trước muôn vật, nên sáu dương đều biến thì tốt.' },
      { han: '蓋即純坤卦辭牝馬之貞先迷後得東北喪朋之意', viet: 'Đó cũng là ý lời quẻ Thuần Khôn: sự chính bền của ngựa cái, trước thì lạc sau thì được, đông bắc thì mất bạn.' }] },
    nghia: {
      cotLoi: ['Dương thuần và mạnh tới tột bậc.', 'Ắt lợi ở chỗ chính và bền, rồi sau mới giữ được tới cuối.'],
      tuong: ['Trời thì chỉ có một mà thôi.', 'Mỗi ngày đi một vòng, hôm sau lại đi một vòng.', 'Không lấy lòng ham muốn của người làm hại cái cứng của đức trời, thì tự mạnh lên mà không nghỉ.'],
      thoi: ['Nguyên là vật mới sinh, hanh là vật lớn lên tươi tốt, lợi là lúc sắp thành hạt, trinh là lúc hạt đã thành.', 'Có thể gieo lại mà mọc lên.'],
      hao: ['Cứng chồng lên cứng, không ở giữa, lại ở trên cùng quẻ dưới, đó là chỗ nguy.', 'Lúc tiến hay lui chưa định.', 'Cứng mạnh, trung chính mà ở ngôi tôn.', 'Dương đã cùng ở trên, động thì ắt có hối.', 'Cứng mà biết mềm, đó là đường tốt.'],
    },
    goiY: 'Có việc nào mình đã khởi đầu rất hăng mà mãi chưa tới chỗ chắc chắn không? Thử chọn một việc như thế, tự hỏi nó còn thiếu điều gì để kết được hạt, rồi làm nốt đúng điều ấy trước khi mở thêm việc mới.',
  },
  2: { // Khôn
    viSao: {
      v: 'Khôn cũng rất hanh thông như Càn, nhưng cái chính của nó có kèm một hình ảnh: ngựa cái. Ngựa cái thuận theo mà vẫn đi khỏe, nên Chu Hi hiểu chỗ lợi ở đây là lấy cả thuận lẫn mạnh làm điều chính. Đi trước thì lạc vì dương đi trước, âm theo sau. Tây nam là phương của âm nên được bạn, đông bắc là phương của dương nên mất bạn. Câu cuối gom lại trong hai chữ yên và chính: yên là việc của sức thuận, chính là chỗ giữ của sức mạnh. Yên được ở điều chính thì tốt.',
      can: [
        { han: '牝馬順而健行者', viet: 'Ngựa cái là con vật thuận mà đi khỏe.' },
        { han: '陽先隂後陽主義隂主利', viet: 'Dương đi trước, âm theo sau; dương chủ về nghĩa, âm chủ về lợi.' },
        { han: '西南隂方東北陽方', viet: 'Tây nam là phương của âm, đông bắc là phương của dương.' },
        { han: '安順之為也貞健之守也', viet: 'Yên là việc làm của sức thuận, chính là chỗ giữ của sức mạnh.' },
        { han: '大抵能安於正則吉也', viet: 'Nói chung, yên được ở điều chính thì tốt.' },
      ],
    },
    hao: [
      { v: 'Sương là khí âm vừa đọng, băng là khí âm đã thịnh. Lời hào chỉ đặt hai hình ảnh cạnh nhau mà không nói tốt hay xấu. Chu Hi giải thích sự im lặng ấy: ý phải cẩn thận từ điều nhỏ đã thấy ngay trong hình ảnh rồi. Văn ngôn kể một chuyện lớn để làm rõ: con giết cha, bề tôi giết vua, không phải việc một sớm một chiều mà do dần dần tích lại, vì không phân biệt từ sớm.', can: [
        { han: '霜隂氣所結盛則水凍而為冰', viet: 'Sương là khí âm đọng lại; âm thịnh thì nước đông thành băng.' },
        { han: '不言其占者謹微之意已可見於象中矣', viet: 'Không nói lời đoán, vì ý phải cẩn thận từ điều nhỏ đã thấy được trong hình ảnh.' },
        { han: '非一朝一夕之故，其所由來者漸矣，由辯之不早辯也', viet: 'Không phải chuyện một sớm một chiều; nó đến dần dần, chỉ vì không sớm phân biệt.' }] },
      { v: 'Đây là hào giữ trọn đạo Khôn nhất: mềm thuận, ở giữa, đúng ngôi. Vuông là vì vật trên đất có hình nhất định, lớn là vì đức đất sánh với cái không bờ bến. Văn ngôn giảng vào việc học: lấy kính giữ cho lòng thẳng, lấy nghĩa làm cho việc vuông. Chu Hi giảng “không tập” ở lời hào là không đợi học tập mà không gì không lợi. Khi chú Văn ngôn, ông nói rõ lý do: lòng không còn ngờ thì cần gì phải tập. Chu Hi cũng ghi điều kiện: người bói có đức ấy thì mới ứng lời này.', can: [
        { han: '賦形有定坤之方也德合无疆坤之大也', viet: 'Cho vật hình nhất định là cái vuông của Khôn, đức sánh với cái không bờ bến là cái lớn của Khôn.' },
        { han: '六二柔順而中正又得坤道之純者', viet: 'Hào hai mềm thuận mà trung chính, lại được phần thuần của đạo Khôn.' },
        { han: '疑故習而後利不疑則何假於習', viet: 'Còn ngờ nên phải tập rồi mới lợi; không ngờ thì cần gì mượn tới tập.' },
        { han: '占者有其德則其占如是也', viet: 'Người bói có đức ấy thì lời đoán mới được như thế.' }] },
      { v: 'Hào mềm ở ngôi cứng, như vẻ đẹp ngậm ở bên trong, nên giữ được. Nhưng đứng trên cùng quẻ dưới thì không giấu mãi được, có lúc phải ra làm việc cho người trên. Về mấy chữ “không thành”, Chu Hi hiểu theo thứ tự trước sau: lúc đầu chưa thành, về sau ắt có kết cục. Văn ngôn hiểu theo cách ở đời: có vẻ đẹp mà không dám nhận phần thành về mình.', can: [
        { han: '六隂三陽内含章美可貞以守', viet: 'Hào âm ở ngôi dương, bên trong ngậm vẻ đẹp, có thể giữ lấy điều chính.' },
        { han: '然居下之上不終含藏故或時出而從上之事', viet: 'Nhưng ở trên cùng quẻ dưới, không ngậm giấu mãi được, nên có lúc ra theo việc người trên.' },
        { han: '始雖无成而後必有終', viet: 'Lúc đầu tuy không thành mà về sau ắt có kết cục.' },
        { han: '陰雖有美，含之以從王事，弗敢成也', viet: 'Âm dù có vẻ đẹp cũng ngậm lại để theo việc vua, không dám nhận là mình làm nên.' }] },
      { v: 'Buộc miệng túi lại thì đồ bên trong không ra ngoài. Âm chồng lên âm mà không ở giữa, nên hợp với sự kín đáo hơn là phô bày. Vì sao kín đáo lại mất luôn tiếng khen? Chu Hi hiểu chữ khen ở đây là cái tiếng vượt quá sự thật, nên tránh được lỗi thì cũng không có tiếng ấy. Ông nêu hai cảnh hợp với hào: việc cần giữ kín, hoặc thời nên ở ẩn.', can: [
        { han: '括囊言結囊口而不出也譽者過實之名', viet: 'Thắt túi là buộc miệng túi cho đồ không ra ngoài; tiếng khen là cái tiếng vượt quá sự thật.' },
        { han: '六四重隂不中', viet: 'Hào bốn là âm chồng lên âm, không ở giữa.' },
        { han: '蓋或事當謹密或時當隱遯也', viet: 'Có lẽ vì việc cần giữ kín, hoặc vì thời nên ở ẩn.' }] },
      { v: 'Vàng là màu của chính giữa, xiêm là đồ mặc phía dưới. Hào mềm ngồi ngôi cao mà vẫn giữ đức trung và thuận, đầy ở trong rồi mới hiện ra ngoài. Lời “rất tốt” này có điều kiện ngặt. Chu Hi kể chuyện Nam Khoái sắp làm phản, bói được hào này, mừng là rất tốt. Tử Phục Huệ Bá bảo: việc trung tín thì được, không thì ắt hỏng. Về sau Nam Khoái quả nhiên thua.', can: [
        { han: '黄中色裳下飾', viet: 'Vàng là màu của chính giữa, xiêm là đồ mặc ở dưới.' },
        { han: '以隂居尊中順之德充諸内而見於外', viet: 'Âm ở ngôi tôn, đức trung thuận đầy ở trong mà hiện ra ngoài.' },
        { han: '占者德必如是則其占亦如是矣', viet: 'Đức của người bói phải được như thế thì lời đoán mới như thế.' },
        { han: '忠信之事則可不然必敗', viet: 'Việc trung tín thì được, không thế thì ắt hỏng.' }] },
      { v: 'Cả quẻ không có hào dương nào, sao lại nói tới rồng? Văn ngôn trả lời: âm ngang sức với dương thì ắt đánh nhau, gọi là rồng để người ta khỏi tưởng không còn dương. Chu Hi nói thêm, Khôn tuy không có dương nhưng dương chưa từng mất hẳn. Máu có cả màu trời lẫn màu đất nên hai bên cùng bị thương. Tiểu tượng bảo đường đã cùng. Hào không ghi chữ xấu, nhưng Chu Hi viết: ai như thế thì cái xấu đủ biết.', can: [
        { han: '陰疑於陽必戰', viet: 'Âm ngang sức với dương thì ắt đánh nhau.' },
        { han: '坤雖无陽然陽未嘗无也', viet: 'Khôn tuy không có dương, nhưng dương chưa từng không có.' },
        { han: '言隂陽皆傷也', viet: 'Ý nói âm và dương đều bị thương.' },
        { han: '占者如是其凶可知', viet: 'Người bói như thế thì cái xấu đủ biết.' }] },
    ],
    dung: { v: 'Khi cả sáu hào cùng biến thì âm hóa thành dương. Âm mềm khó giữ được cho bền, hóa dương rồi thì giữ chính lâu dài được, nên lời ở đây là lời răn hướng vào chữ bền. Chu Hi để ý rằng lời này chỉ nói lợi và chính, không nói rất hanh thông như Càn: vì là từ Khôn biến sang nên phần ấy còn thiếu. Tiểu tượng nói có kết cục lớn, tức là đầu âm mà sau thành dương.', can: [
      { han: '隂柔而不能固守變而為陽則能永貞矣', viet: 'Âm mềm nên không giữ được cho chắc; biến thành dương thì giữ chính được lâu dài.' },
      { han: '自坤而變故不足於元亨云', viet: 'Vì từ Khôn biến sang nên còn thiếu phần nguyên hanh.' },
      { han: '初隂後陽故曰大終', viet: 'Đầu là âm, sau là dương, nên nói là kết cục lớn.' }] },
    nghia: {
      cotLoi: ['Ngựa cái là con vật thuận mà đi khỏe.', 'Lấy thuận và mạnh làm điều chính.', 'Nói chung, yên được ở điều chính thì tốt.'],
      tuong: ['Cao thấp nối theo nhau không cùng.', 'Rất thuận, rất dày, không gì không chở.'],
      thoi: ['Bắt đầu là khí mở ra, sinh là hình mở ra.', 'Thuận nhận điều trời ban, đó là đạo của đất.', 'Quay về tây nam thì rốt cuộc có phúc mừng.'],
      hao: ['Mầm rất nhỏ mà thế thì ắt lớn.', 'Lại được phần thuần của đạo Khôn.', 'Cẩn thận kín đáo như thế thì không lỗi.', 'Âm ở ngôi tôn, đức trung thuận đầy ở trong mà hiện ra ngoài.', 'Tới mức tranh với dương, hai bên cùng hỏng, cùng bị thương.', 'Biến thành dương thì giữ chính được lâu dài.'],
    },
    goiY: 'Nhớ lại một lần mình làm phần sau cho việc người khác khởi đầu. Lúc ấy mình yên lòng, hay vẫn ngấm ngầm muốn dẫn đường? Phân biệt được hai điều ấy sẽ dễ biết lần này nên theo ai và theo tới đâu.',
  },
  3: { // Truân
    viSao: {
      v: 'Một quẻ nói về cái khó mà mở đầu bằng “rất hanh thông” là vì bên dưới có sức động: động được ngay trong chỗ hiểm thì có đường thông. Nhưng hiểm vẫn còn ở trên, nên phải giữ chính và chưa thể vội đi đâu. Lời lập chư hầu gắn với hào một, hào làm nên quẻ này: cứng mà ở dưới các hào mềm, như người hiền chịu ở dưới người nên được lòng dân. Thoán truyện lại lấy lý do ở hình tượng sấm mưa: thiên hạ chưa định, phận ai chưa rõ, nên cần người đứng ra trông coi. Chu Hi coi đó là hai cách lấy nghĩa, mỗi chỗ nêu một.',
      can: [
        { han: '能動雖可以亨而在險則宜守正而未可遽進', viet: 'Động được thì tuy có thể hanh thông, nhưng ở trong hiểm thì nên giữ chính, chưa thể vội tiến.' },
        { han: '初九陽居隂下而為成卦之主是能以賢下人得民而可君之象', viet: 'Hào một là dương ở dưới âm, là chủ làm nên quẻ, tức là hình của người hiền biết chịu ở dưới người, được dân và có thể làm chủ.' },
        { han: '天下未定名分未明宜立君以統治而未可遽謂安寧之時也', viet: 'Thiên hạ chưa định, danh phận chưa rõ, nên lập người làm chủ để trông coi, và chưa thể vội cho là đã yên.' },
        { han: '不取初九爻義者取義多端姑舉其一也', viet: 'Không lấy nghĩa ở hào một là vì có nhiều lối lấy nghĩa, đây chỉ nêu một.' },
      ],
    },
    hao: [
      { v: 'Hào này có sức động, nhưng phía trên lại ứng với một hào mềm nằm trong chỗ hiểm, nên chần chừ khó đi. Nó đúng ngôi, vì thế cái lợi trước hết là ở yên giữ chính. Đứng yên không phải là bỏ chí: Tiểu tượng nói chí vẫn là làm điều chính. Còn lời lập chư hầu là do hào cứng chịu ở dưới các hào mềm, dân thấy vậy mà quy về.', can: [
        { han: '磐桓難進之貌', viet: 'Bàn hoàn là dáng khó tiến.' },
        { han: '上應隂柔險陷之爻', viet: 'Ở trên ứng với hào âm mềm nằm trong chỗ hiểm.' },
        { han: '雖磐桓，志行正也', viet: 'Tuy chần chừ khó tiến, chí vẫn là làm điều chính.' },
        { han: '以陽下隂為民所歸侯之象也', viet: 'Dương chịu ở dưới âm, được dân quy về, đó là hình của bậc chư hầu.' }] },
      { v: 'Hào mềm này trung chính, có người ứng đúng nghĩa ở trên là hào năm. Cái khó là nó đang cưỡi lên hào một cứng, bị níu lại nên quanh quẩn. Hào một không phải giặc, chỉ muốn cưới, nhưng không phải người nó chờ, nên nó không nhận lời. Mười năm là lúc số đã hết, lẽ đã cùng: người cầu không đúng phải bỏ đi, người ứng đúng thì hợp lại. Tiểu tượng gọi đó là trở lại lẽ thường.', can: [
        { han: '六二之難，乘剛也', viet: 'Cái khó của hào hai là vì cưỡi lên hào cứng.' },
        { han: '然初非為寇也乃求與己為婚媾耳但己守正故不之許', viet: 'Nhưng hào một không phải làm giặc, chỉ muốn kết hôn với mình; có điều mình giữ chính nên không nhận lời.' },
        { han: '數窮理極則妄求者去正應者合而可許矣', viet: 'Khi số đã hết, lẽ đã cùng, thì người cầu sai bỏ đi, người ứng đúng hợp lại, bấy giờ hứa gả được.' },
        { han: '十年乃字，反常也', viet: 'Mười năm mới gả là trở lại lẽ thường.' }] },
      { v: 'Hào này mềm, không ở giữa, không đúng ngôi, phía trên lại không có ai ứng, nên đuổi theo hươu là tự lạc. Tiểu tượng chỉ ra gốc lỗi: chạy theo con thú. Lời hào chỉ cho một lối: thấy dấu hiệu sớm thì bỏ. Cứ đuổi không chịu bỏ thì mới tới chỗ đáng tiếc.', can: [
        { han: '隂柔居下不中不正上无正應妄行取困', viet: 'Âm mềm ở dưới, không trung không chính, trên không có ai ứng, làm liều nên chuốc khốn.' },
        { han: '即鹿无虞，以從禽也', viet: 'Đuổi hươu mà không có người dẫn đường là vì chạy theo con thú.' },
        { han: '君子見幾不如舍去若往逐而不舍必致羞吝', viet: 'Quân tử thấy dấu hiệu thì chi bằng bỏ đi; nếu cứ đuổi mà không bỏ thì ắt tới chỗ hổ thẹn, đáng tiếc.' }] },
      { v: 'Một mình hào mềm này không đủ sức vượt cái khó, nên ngựa đã cưỡi mà vẫn đứng. Lời hào lại nói tốt, không gì không lợi, vì bên dưới có hào một giữ chính và ứng với nó. Chu Hi đọc việc “đi cầu hôn” là người ở trên xuống tìm người ở dưới. Tiểu tượng khen đó là sáng suốt. Điều làm nên cái tốt vì vậy không phải sức mình, mà là biết mình thiếu và tìm đúng người.', can: [
        { han: '隂柔居屯不能上進', viet: 'Âm mềm ở lúc khó khăn, không tiến lên được.' },
        { han: '初九守正居下以應於己', viet: 'Hào một giữ chính ở dưới mà ứng với mình.' },
        { han: '其占為下求婚媾則吉也', viet: 'Lời đoán là xuống dưới cầu hôn thì tốt.' },
        { han: '求而往，明也', viet: 'Tìm cầu mà đi tới, thế là sáng suốt.' }] },
      { v: 'Chỗ ngồi thì cao, hào thì cứng và trung chính, nhưng thời khó đã nhốt nó trong hiểm. Người ứng với nó là hào hai lại yếu, không đủ giúp; còn dân thì đã theo hào một. Có nước mà không tưới ra được, nên gọi là ơn bị ứ. Vì vậy cùng một chữ chính mà kết quả khác nhau: việc nhỏ thì vẫn được tốt, việc lớn thì dù chính cũng không tránh khỏi xấu.', can: [
        { han: '雖有六二正應而隂柔才弱不足以濟', viet: 'Tuy có hào hai ứng đúng nghĩa, nhưng âm mềm, sức yếu, không đủ để giúp.' },
        { han: '初九得民於下衆皆歸之', viet: 'Hào một được dân ở dưới, mọi người đều theo về.' },
        { han: '九五坎體有膏潤而不得施', viet: 'Hào năm thuộc quẻ Khảm, có nước nhuần mà không ban ra được.' },
        { han: '以處小事則守正猶可獲吉以處大事則雖正而不免於凶', viet: 'Dùng vào việc nhỏ thì giữ chính còn có thể được tốt; dùng vào việc lớn thì dù chính cũng không khỏi xấu.' }] },
      { v: 'Hình ảnh ngựa đứng dùng dằng hiện ra lần thứ ba, và lần này không có lối gỡ. Hào hai còn có người để chờ, hào bốn còn có người để tìm; hào này mềm mà không ai ứng, lại ở chót cái khó, nên tiến không có chỗ tới. Lời hào không ghi tốt xấu, chỉ còn tiếng khóc. Tiểu tượng hỏi một câu: lâu dài sao được?', can: [
        { han: '隂柔无應處屯之終', viet: 'Âm mềm, không có ai ứng, ở chỗ cuối của thời khó.' },
        { han: '進无所之憂懼而已', viet: 'Tiến thì không có chỗ tới, chỉ còn lo sợ mà thôi.' },
        { han: '何可長也', viet: 'Lâu dài sao được?' }] },
    ],
    nghia: {
      cotLoi: ['Có ý là vật mới sinh mà chưa thông.', 'Chọc đất mới ra mà chưa vươn thẳng.', 'Động được thì tuy có thể hanh thông, nhưng ở trong hiểm thì nên giữ chính, chưa thể vội tiến.'],
      tuong: ['Quẻ Khảm ở đây không gọi là nước mà gọi là mây, ý là chưa thông.', 'Kinh luân là việc làm tơ: kinh là kéo sợi ra, luân là xếp sợi lại.', 'Đời khó khăn là lúc quân tử có việc để làm.'],
      thoi: ['Càn và Khôn mới giao nhau mà gặp chỗ hiểm.', 'Truân là lúc vật mới sinh.', 'Thiên hạ chưa định, danh phận chưa rõ, nên lập người làm chủ để trông coi, và chưa thể vội cho là đã yên.'],
      hao: ['Là chủ làm nên quẻ, dương chịu ở dưới âm, được dân quy về.', 'Cưỡi lên hào một cứng nên bị làm khó, quanh quẩn không tiến.', 'Hào một giữ chính ở dưới mà ứng với mình.', 'Có nước nhuần mà không ban ra được.', 'Làm liều nên chuốc khốn.', 'Tiến thì không có chỗ tới, chỉ còn lo sợ mà thôi.'],
    },
    goiY: 'Khi việc mới bắt đầu mà cứ giậm chân, hãy tự hỏi mình đang vướng kiểu nào: chưa có người dẫn đường, chưa gặp đúng người, hay việc đang lớn quá sức lúc này? Mỗi kiểu vướng cần một cách gỡ khác nhau.',
  },
  4: { // Mông
    viSao: {
      v: 'Mông được lời hanh thông vì cái tối ở đây có người mở. Hào hai cứng mà ở giữa, đủ sức dạy; hào năm mềm, còn tối nhưng chịu tìm xuống. Vì thế lời quẻ nói trẻ dại tìm ta, không phải ta tìm trẻ dại. Chu Hi cho rằng lời này đổi vai theo người bói. Người bói đã sáng thì nên để người khác đến hỏi; người bói còn tối thì chính mình phải đi hỏi. Hỏi lần đầu thì đáp, hỏi nhờn thì thôi: đó là dạy có chừng mực, nhờ người dạy vừa cứng vừa giữ mức giữa.',
      can: [
        { han: '九二内卦之主以剛居中能𤼵人之䝉者', viet: 'Hào hai là chủ quẻ trong, cứng mà ở giữa, là người mở được cái tối cho người khác.' },
        { han: '筮者明則人當求我而其亨在人筮者暗則我當求人而亨在我', viet: 'Người bói sáng thì người khác nên tìm mình, và cái hanh thông ở nơi họ; người bói tối thì mình nên tìm người, và cái hanh thông ở nơi mình.' },
        { han: '二剛明五柔暗故二不求五而五求二其志自相應也', viet: 'Hào hai cứng và sáng, hào năm mềm và tối, nên hai không tìm năm mà năm tìm hai, chí hai bên tự ứng nhau.' },
        { han: '以剛而中故能告而有節也', viet: 'Vì cứng mà ở giữa nên bảo được, lại có chừng mực.' },
      ],
    },
    hao: [
      { v: 'Mềm mà nằm dưới cùng là tối nhất, nên phải dùng cách mạnh. Hình phạt trong lời hào là để người ta tỉnh ra; tháo gông là tạm thả để xem về sau thế nào. Chỗ đáng tiếc không nằm ở việc phạt, mà ở chỗ cứ phạt tới không chịu buông. Tiểu tượng nói đó là giữ phép cho chính, và Chu Hi giảng: lúc đầu mở cái tối thì phép tắc không thể không nghiêm chính.', can: [
        { han: '以隂居下䝉之甚也', viet: 'Âm ở dưới cùng là tối tăm hơn cả.' },
        { han: '當痛懲而暫舍之以觀其後', viet: 'Nên răn cho đau rồi tạm thả ra để xem về sau.' },
        { han: '若遂往而不舍則致羞吝矣', viet: 'Nếu cứ thế đi tới mà không buông thì tới chỗ hổ thẹn, đáng tiếc.' },
        { han: '𤼵䝉之初法不可不正懲戒所以正法也', viet: 'Lúc đầu mở cái tối, phép tắc không thể không chính; răn phạt là để giữ phép cho chính.' }] },
      { v: 'Chu Hi giải riêng từng hình ảnh của hào này. Bao dung được là nhờ cứng nhưng không quá. Nó phải lo cho cả bốn hào mềm, mà tính người thì không đều, không thể bắt ai cũng theo một khuôn, nên mới cần bao dung. Cưới vợ là hình dương nhận lấy âm. Người con gánh được nhà là hình kẻ ở dưới mà lo nổi việc của người trên. Chu Hi ghi điều kiện: có đức ấy và gặp đúng việc ấy thì mới tốt như vậy.', can: [
        { han: '所治既廣物性不齊不可一㮣取必', viet: 'Phần phải lo đã rộng, tính vật lại không đều, không thể nhất loạt đòi cho bằng được.' },
        { han: '剛而不過為能有所包容', viet: 'Cứng mà không quá nên có thể bao dung.' },
        { han: '以陽受隂為納婦之象又居下位而能任上事為子克家之象', viet: 'Dương nhận âm là hình cưới vợ; ở ngôi dưới mà gánh được việc trên là hình người con lo được nhà.' },
        { han: '占者有其德而當其事則如是而吉也', viet: 'Người bói có đức ấy mà gặp việc ấy thì tốt như thế.' }] },
      { v: 'Kẻ lắm tiền trong lời hào là người đem vàng ra để dụ. Hào này mềm, không ở giữa, không đúng ngôi, thấy của thì không còn giữ được mình, nên lời hào khuyên đừng gắn bó. Tiểu tượng chép là nết không thuận; Chu Hi cho rằng chữ ấy nên đọc là cẩn trọng, vì hai chữ xưa dùng thay nhau. Theo cách đọc này, chỗ hỏng là nết không cẩn trọng.', can: [
        { han: '六三隂柔不中不正女之見金夫而不能有其身之象也', viet: 'Hào ba âm mềm, không trung không chính, là hình cô gái thấy kẻ có vàng mà không giữ được thân mình.' },
        { han: '金夫蓋以金賂己而挑之', viet: 'Kẻ có vàng là người lấy vàng cho mình để khêu gợi.' },
        { han: '順當作慎蓋順慎古字通用', viet: 'Chữ thuận nên đọc là thận, vì hai chữ ấy thời xưa dùng thay nhau.' }] },
      { v: 'Khốn ở đây không phải vì tối hơn người khác, mà vì đứng lẻ. Trong bốn hào mềm, chỉ hào này vừa xa các hào dương vừa không có ai ứng. Tiểu tượng gọi đó là riêng mình ở xa chỗ thực. Chu Hi không để lời đáng tiếc thành ngõ cụt: tìm được người cứng cỏi, sáng suốt mà gần gũi thì có thể thoát.', can: [
        { han: '既逺於陽又无正應', viet: 'Đã xa hào dương lại không có ai ứng.' },
        { han: '困蒙之吝，獨遠實也', viet: 'Cái đáng tiếc của người dại mà bị vây khốn là vì riêng mình ở xa chỗ thực.' },
        { han: '能求剛明之徳而親近之則可免矣', viet: 'Tìm được người có đức cứng và sáng mà gần gũi thì có thể thoát.' }] },
      { v: 'Cũng là còn dại, vậy mà hào này tốt. Nó ở ngôi cao nhưng mềm và ở giữa, ứng xuống hào hai, lòng còn thuần, chưa phân tán, chịu nghe theo người. “Trẻ dại” vì thế là lời khen về cách học: ngồi trên mà vẫn chịu hỏi người ở dưới. Tiểu tượng gọi tên điều ấy là thuận và nhún nhường.', can: [
        { han: '柔中居尊下應九二', viet: 'Mềm, ở giữa, ngồi ngôi tôn, ứng xuống hào hai.' },
        { han: '純一未𤼵以聽於人', viet: 'Thuần một lòng, chưa mở ra, mà nghe theo người.' },
        { han: '童蒙之吉，順以巽也', viet: 'Trẻ dại mà tốt là vì thuận và nhún nhường.' }] },
      { v: 'Hào cứng trên cùng trị cái dại quá mạnh tay, nên lời hào vẽ ra hai lối. Đòi cho bằng được, đánh vào quá sâu thì hóa thành kẻ làm hại, đó là “làm giặc”. Còn chặn những thứ dụ dỗ từ bên ngoài để giữ lòng thật thà cho người học thì dù nghiêm ngặt vẫn đúng, đó là “chống giặc”. Chu Hi dặn thêm rằng lẽ này đúng với mọi việc, không chỉ việc dạy người.', can: [
        { han: '以剛居上治䝉過剛', viet: 'Cứng mà ở trên cùng, trị cái dại quá cứng.' },
        { han: '取必太過攻治太深則必反為之害', viet: 'Đòi cho được quá mức, đánh vào quá sâu thì ắt quay lại thành cái hại cho người ta.' },
        { han: '惟捍其外誘以全其真純則雖過於嚴密乃為得宜', viet: 'Chỉ chặn cái dụ dỗ từ ngoài để giữ trọn lòng thật thà, thì dù quá nghiêm ngặt vẫn là phải.' },
        { han: '凡事皆然不止為誨人也', viet: 'Mọi việc đều thế, không chỉ là việc dạy người.' }] },
    ],
    nghia: {
      cotLoi: ['Lúc vật mới sinh, còn mờ tối chưa sáng.', 'Mở được cái tối cho người, lại cùng hào năm âm dương ứng nhau, nên gặp quẻ này thì có đường hanh thông.', 'Người tìm mình thì nên xem có đáp được không rồi mới đáp; mình tìm người thì nên dốc lòng chuyên nhất mà hỏi.', 'Người sáng nuôi dạy kẻ tối, và kẻ tối tự nuôi mình, đều lợi ở chỗ lấy điều chính.'],
      tuong: ['Trong thì hiểm, ngoài thì dừng, đó là ý của Mông.', 'Nước suối mới ra thì ắt chảy đi, và đi dần dần.', 'Quân tử theo đó quả quyết việc làm, nuôi dưỡng đức.'],
      thoi: ['Vật mới sinh thì ắt còn mông muội.', 'Là lúc vật còn non.', 'Lúc còn mông muội mà nuôi lấy điều chính, đó là công phu để nên bậc thánh.', 'Được mức vừa phải của thời.', 'Người hỏi đã nhờn thì người bảo cũng thành nhờn.'],
      hao: ['Trông coi các hào âm, là người nhận việc mở cái tối.', 'Cứng mà không quá nên có thể bao dung.', 'Trị cái dại quá cứng.', 'Chỉ chặn cái dụ dỗ từ ngoài để giữ trọn lòng thật thà.', 'Thuần một lòng, chưa mở ra, mà nghe theo người.', 'Nên răn cho đau rồi tạm thả ra để xem về sau.', 'Thấy kẻ có vàng mà không giữ được thân mình.', 'Đã xa hào dương lại không có ai ứng.'],
    },
    goiY: 'Lần gần nhất có người chỉ cho mình một điều chưa biết, mình đã nghe hết chưa, hay đang nghe thì đã lo cãi lại? Thử nhớ xem điều ấy là gì, rồi làm theo trọn một lần trước khi xét đúng sai.',
  },
  5: { // Nhu
    viSao: {
      v: 'Đứng lại vì yếu thì chưa phải là Nhu. Trong quẻ, phần mạnh ở dưới đủ sức đi, chỉ vì chỗ hiểm ở ngay trước mặt nên không vội tiến. Lời quẻ khen sự chờ ấy, nhưng kèm hai điều kiện. Có lòng tin thật ở bên trong thì sáng sủa, hanh thông; thêm giữ chính thì mới tốt. Cả hai đều thấy ở hào năm: cứng, ở giữa, chính, lại ở ngôi cao. Riêng việc vượt sông thì càng cần biết chờ, vì người nóng lòng qua cho nhanh là người dễ mắc nạn.',
      can: [
        { han: '剛健而不陷，其義不困窮矣', viet: 'Cứng và mạnh mà không sa vào hiểm, theo nghĩa ấy thì không khốn cùng.' },
        { han: '以剛遇險而不遽進以陷於險待之義也', viet: 'Lấy cái cứng gặp chỗ hiểm mà không vội tiến để sa vào hiểm, đó là nghĩa của chờ.' },
        { han: '其卦九五以坎體中實陽剛中正而居尊位為有孚得正之象', viet: 'Hào năm của quẻ là chỗ đặc ở giữa quẻ Khảm, cứng, trung chính mà ở ngôi tôn, nên là hình của có lòng tin và được chính.' },
        { han: '涉川尤貴於能待則不欲速而犯難也', viet: 'Vượt sông càng quý ở chỗ biết chờ, vì như thế thì không ham nhanh mà mắc nạn.' },
      ],
    },
    hao: [
      { v: 'Đồng xa là nơi trống trải, chưa kề chỗ hiểm. Hào này cứng, lại có thể ở yên lâu dài tại chỗ của mình, nên lời hào khuyên giữ nếp thường. Tiểu tượng nói rõ hai mặt: không xông vào chỗ khó, và chưa mất lẽ thường. “Không lỗi” ở đây là điều được nếu giữ được như vậy, không phải tự nhiên mà có.', can: [
        { han: '初九陽剛又有能恒於其所之象', viet: 'Hào một là dương cứng, lại có hình của người bền được ở chỗ của mình.' },
        { han: '不犯難行也', viet: 'Không xông vào chỗ khó mà đi.' }] },
      { v: 'Bãi cát đã gần nước hơn, nên bắt đầu có tổn hại, nhưng mới là tổn hại nhỏ: vài lời nói làm đau. Hào này cứng mà ở giữa nên chờ được. Tiểu tượng gọi đó là lòng khoan thai; Chu Hi giải là lấy sự rộng rãi mà ở giữa, không vội tiến. Vì thế lời ra tiếng vào không đổi được kết cục tốt.', can: [
        { han: '言語之傷亦災害之小者', viet: 'Bị lời nói làm tổn thương cũng là một thứ tai hại nhỏ.' },
        { han: '剛中能需故得終吉', viet: 'Cứng mà ở giữa, biết chờ, nên cuối cùng được tốt.' },
        { han: '以寛居中不急進也', viet: 'Lấy sự khoan thai mà ở giữa, không vội tiến.' }] },
      { v: 'Bùn là chỗ sắp sa vào hiểm, và giặc là cái hại lớn. Chỗ đứng đã sát, tính lại quá cứng, không ở giữa, nên hại tìm tới. Nhưng Tiểu tượng không coi đó là việc đã rồi: giặc tới là do mình chuốc lấy, biết kính và cẩn thận thì không hỏng. Chu Hi xem đây là lời chỉ bảo rất thiết tha, nằm ngoài lời đoán của hào.', can: [
        { han: '九三去險愈近而過剛不中', viet: 'Hào ba càng gần chỗ hiểm, lại quá cứng mà không ở giữa.' },
        { han: '自我致寇，敬慎不敗也', viet: 'Giặc tới là do mình chuốc lấy; kính và cẩn thận thì không hỏng.' },
        { han: '聖人示人之意切矣', viet: 'Ý bậc thánh chỉ bảo người ta thật thiết tha.' }] },
      { v: 'Máu là nơi giết hại, hang là nơi hiểm sâu. Từ hào này đã bước vào phần nước, nên không còn là chờ ở ngoài mà là chờ ngay giữa chỗ thương tổn. Điều cứu được mình là mềm mà đúng chỗ, chờ mà không cố tiến. Tiểu tượng tóm trong mấy chữ: thuận mà nghe theo. Nhờ vậy dù ở nơi bị thương, cuối cùng vẫn ra được.', can: [
        { han: '四交坎體入乎險矣', viet: 'Hào bốn đi vào phần Khảm, tức là đã vào chỗ hiểm.' },
        { han: '柔得其正需而不進', viet: 'Mềm mà được chính, chờ mà không tiến.' },
        { han: '順以聽也', viet: 'Thuận mà nghe theo.' }] },
      { v: 'Cùng ở trong phần nước hiểm mà hào này lại chờ giữa rượu thịt. Rượu thịt nói sự yên ổn trong lúc đợi. Yên được như thế vì hào này cứng, trung chính, lại chờ ở ngôi cao. Lời tốt vẫn có điều kiện: phải chính và giữ cho bền.', can: [
        { han: '酒食宴樂之其言安以待之', viet: 'Rượu thịt là đồ để ăn uống vui vẻ, ý nói yên ổn mà chờ.' },
        { han: '九五陽剛中正需于尊位', viet: 'Hào năm cứng, trung chính, chờ ở ngôi tôn.' },
        { han: '如是而貞固則得吉也', viet: 'Được như thế mà chính và bền thì được tốt.' }] },
      { v: 'Đây là chỗ cùng của hiểm: không còn gì để chờ, chỉ còn sa vào hang. Ba hào cứng ở dưới đã chờ xong, cùng tiến lên, nên gọi là ba người khách không mời. Hào này mềm, không chống nổi họ, nhưng biết thuận và kính, nên cuối cùng tốt. Tiểu tượng nói ngôi không đáng; Chu Hi thấy hào mềm ở đây vốn là đáng ngôi, và ghi rằng chỗ ấy chưa rõ.', can: [
        { han: '隂居險極无復有需有陷而入穴之象', viet: 'Âm ở chỗ cùng của hiểm, không còn chờ gì nữa, có hình sa vào hang.' },
        { han: '柔不能禦而能順之有敬之之象', viet: 'Mềm không chống được mà biết thuận theo, có hình của sự kính trọng.' },
        { han: '以隂居上是為當位言不當位未詳', viet: 'Âm ở trên cùng là đáng ngôi; nói không đáng ngôi thì chưa rõ vì sao.' }] },
    ],
    nghia: {
      cotLoi: ['Lấy cái cứng gặp chỗ hiểm mà không vội tiến để sa vào hiểm, đó là nghĩa của chờ.', 'Có điều phải chờ mà giữ được lòng tin thì sáng sủa hanh thông; lại được chính thì tốt.', 'Vượt sông càng quý ở chỗ biết chờ, vì như thế thì không ham nhanh mà mắc nạn.'],
      tuong: ['Mây đã lên trời thì không còn việc gì phải làm, chỉ đợi âm dương hòa rồi tự mưa.', 'Cứ ăn uống, yên vui, đợi nó tự đến mà thôi; hễ có làm thêm gì thì không phải là chờ.'],
      thoi: ['Vật còn non thì không thể không nuôi.', 'Nhu là đạo ăn uống.', 'Hiểm ở phía trước; cứng và mạnh mà không sa vào, theo nghĩa ấy thì không khốn cùng.', 'Yên ổn mà chờ.', 'Đi thì có công.'],
      hao: ['Hình của chỗ chưa gần hiểm.', 'Bãi cát thì đã gần hiểm.', 'Lấy sự khoan thai mà ở giữa, không vội tiến.', 'Bùn là sắp sa vào hiểm.', 'Quá cứng, không ở giữa.', 'Mềm mà được chính, chờ mà không tiến.', 'Không còn chờ gì nữa, có hình sa vào hang.', 'Với việc đến ngoài ý mình, kính trọng mà đợi thì cuối cùng được tốt.'],
    },
    goiY: 'Trước khi chờ, hãy tự hỏi: mình chờ vì biết chưa tới lúc, hay chỉ vì ngại đi? Nếu là chưa tới lúc thì cứ sống đều đặn như thường ngày. Nếu là ngại, hãy gọi đúng tên nỗi ngại ấy rồi tính tiếp.',
  },
  6: { // Tụng
    viSao: {
      v: 'Trong một lời mà có cả tốt lẫn xấu, vì kết quả tùy ở chỗ dừng. Phần tốt lấy từ hào hai: bên trong đặc nên có lòng tin, trên không có ai ứng nên bị nghẽn, biết lo sợ và ở được mức giữa. Phần xấu lấy từ hào trên cùng: quá cứng, ở chót việc tranh, cố kiện cho tới cùng. Lợi gặp bậc đại nhân là gặp hào năm, người trung chính ở ngôi tôn. Còn vượt sông thì không lợi, vì lấy cái cứng đè lên chỗ hiểm, lấy chỗ đặc giẫm lên chỗ hõm. Chu Hi tóm lại: đã có việc tranh thì tốt hay xấu theo cách mình xử.',
      can: [
        { han: '有孚而見窒能懼而得中之象', viet: 'Có hình của người có lòng tin mà bị nghẽn, biết sợ mà được mức giữa.' },
        { han: '上九過剛居訟之極有終極其訟之象', viet: 'Hào trên cùng quá cứng, ở chót việc kiện, có hình kiện cho tới cùng.' },
        { han: '九五剛健中正以居尊位有大人之象', viet: 'Hào năm cứng mạnh, trung chính mà ở ngôi tôn, có hình bậc đại nhân.' },
        { han: '以剛乘險以實履陷', viet: 'Lấy cái cứng đè lên chỗ hiểm, lấy cái đặc giẫm lên chỗ hõm.' },
        { han: '必有爭辯之事而隨其所處為吉凶也', viet: 'Ắt có việc tranh cãi, rồi tùy cách mình xử mà thành tốt hay xấu.' },
      ],
    },
    hao: [
      { v: 'Mềm và ở dưới cùng thì không đủ sức theo kiện tới nơi, mà ở quẻ này sự thiếu sức ấy lại hóa hay. Tranh chưa sâu đã thôi, chỉ còn vài lời qua lại. Tiểu tượng thêm hai lý do cho cái tốt lúc cuối: việc kiện vốn không nên kéo dài, và tuy có lời qua tiếng lại nhưng phải trái đã được nói rõ.', can: [
        { han: '隂柔居下不能終訟', viet: 'Âm mềm ở dưới, không theo kiện tới cùng được.' },
        { han: '訟不可長也', viet: 'Việc kiện không nên kéo dài.' },
        { han: '雖小有言，其辯明也', viet: 'Tuy hơi có lời ra tiếng vào, nhưng phải trái đã được nói rõ.' }] },
      { v: 'Hào này là chủ của phần hiểm, vốn muốn kiện. Người nó đối mặt là hào năm, cứng, ở ngôi tôn, thế không địch nổi. Nó dừng được là nhờ cứng mà ở ngôi mềm, lại ở giữa. Ấp ba trăm nhà là một ấp nhỏ: lui về chỗ nhỏ, sống khiêm nhường và giản dị để tránh vạ. Tiểu tượng nói khá nặng: ở dưới mà kiện người trên thì vạ tới như tự tay nhặt lấy.', can: [
        { han: '九二陽剛為險之主本欲訟者也', viet: 'Hào hai dương cứng, là chủ của phần hiểm, vốn là kẻ muốn kiện.' },
        { han: '以剛居柔得下之中而上應九五陽剛居尊勢不可敵', viet: 'Cứng mà ở ngôi mềm, được chỗ giữa của quẻ dưới, nhưng ở trên gặp hào năm dương cứng ngồi ngôi tôn, thế không địch nổi.' },
        { han: '邑人三百户邑之小者言自處卑約以免災患', viet: 'Ấp ba trăm nhà là ấp nhỏ, ý nói tự ở mức thấp và giản dị để khỏi tai vạ.' },
        { han: '自下訟上，患至掇也', viet: 'Ở dưới mà kiện người trên thì vạ tới như tự tay nhặt lấy.' }] },
      { v: 'Đức cũ ở đây là phần mình vẫn được hưởng từ trước, như bổng lộc của một ấp. Hào mềm này không phải người kiện được, nên giữ phần cũ và ở điều chính thì tuy nguy mà cuối cùng tốt. Vế sau trông như trái với Tiểu tượng, vì Tiểu tượng nói theo người trên thì tốt. Chu Hi gỡ chỗ ấy: đi theo người thì tốt, tự mình đứng ra làm chủ việc thì không thành công.', can: [
        { han: '食猶食邑之食言所享也', viet: 'Chữ ăn ở đây như trong ăn lộc của ấp, ý nói phần mình được hưởng.' },
        { han: '六三隂柔非能訟者故守舊居正則雖危而終吉', viet: 'Hào ba âm mềm, không phải người kiện được, nên giữ phần cũ, ở điều chính thì tuy nguy mà cuối cùng tốt.' },
        { han: '從上吉謂隨人則吉明自主事則无成功也', viet: 'Theo người trên thì tốt là nói đi theo người thì tốt, để rõ rằng tự mình làm chủ việc thì không thành công.' }] },
      { v: 'Lời “kiện không thắng” xuất hiện lần nữa, nhưng khác hào hai. Hào hai lui vì thế không địch nổi; hào này lui vì tự đổi lòng. Cứng mà không ở giữa nên có ý muốn kiện, song lại ở ngôi mềm nên bỏ được, trở về với lẽ phải. Chữ mệnh trong lời hào được Chu Hi hiểu là lẽ chính, không phải số phận. Tiểu tượng khen như vậy là không sai mất gì.', can: [
        { han: '九四剛而不中故有訟象以其居柔故又為不克', viet: 'Hào bốn cứng mà không ở giữa nên có hình của việc kiện; vì ở ngôi mềm nên lại là không kiện được.' },
        { han: '命正理也渝變也', viet: 'Mệnh là lẽ chính, du là đổi.' },
        { han: '復就正理渝變其心', viet: 'Quay về với lẽ chính, đổi lòng mình.' },
        { han: '復即命渝，安貞，不失也', viet: 'Quay về theo lẽ phải, đổi ý, yên giữ chính, thế là không sai.' }] },
      { v: 'Giữa một quẻ khuyên đừng kiện lại có một hào kiện mà rất tốt, vì hào này là người ngồi xử. Ở giữa thì nghe không lệch, chính thì phán hợp lẽ. Lời tốt vì thế thuộc về người có lý: Chu Hi nói ai gặp hào này, kiện mà có lẽ phải thì ắt được tỏ. Người không có lẽ phải thì lời hào không hứa gì.', can: [
        { han: '陽剛中正以居尊位聽訟而得其平者也', viet: 'Dương cứng, trung chính mà ở ngôi tôn, là người nghe kiện mà giữ được công bằng.' },
        { han: '中則聽不偏正則㫁合理', viet: 'Ở giữa thì nghe không lệch, chính thì phán hợp lẽ.' },
        { han: '訟而有理必獲伸矣', viet: 'Kiện mà có lẽ phải thì ắt được tỏ.' }] },
      { v: 'Đai lớn là vật đi kèm áo mũ được vua ban. Cứng mà ở chót việc tranh, theo tới cùng và thắng được, nên có hình ảnh được ban. Nhưng của có được nhờ tranh thì không yên lâu, một buổi sáng bị tước tới ba lần. Chu Hi nói rõ lời này dành cho người theo kiện tới cùng mà không có lẽ phải. Tiểu tượng xét từ phía danh dự: dù chưa mất, áo mũ ấy cũng chẳng đáng kính.', can: [
        { han: '以剛居訟極終訟而能勝之故有錫命受服之象', viet: 'Cứng ở chót việc kiện, kiện tới cùng mà thắng được, nên có hình được vua ban áo mũ.' },
        { han: '然以訟得之豈能安久', viet: 'Nhưng nhờ kiện mà được thì sao yên lâu được.' },
        { han: '其占為終訟无理而或取勝然其所得終必失之', viet: 'Lời đoán là kiện tới cùng mà không có lẽ phải, có khi cũng thắng, nhưng cái được rốt cuộc ắt mất.' },
        { han: '以訟受服，亦不足敬也', viet: 'Nhờ kiện mà được ban áo mũ thì cũng chẳng đáng kính.' }] },
    ],
    nghia: {
      cotLoi: ['Tụng là tranh cãi.', 'Ắt có việc tranh cãi, rồi tùy cách mình xử mà thành tốt hay xấu.', 'Có hình của người có lòng tin mà bị nghẽn, biết sợ mà được mức giữa.', 'Quá cứng, ở chót việc kiện.', 'Lấy cái cứng đè lên chỗ hiểm, lấy cái đặc giẫm lên chỗ hõm.'],
      tuong: ['Trời ở trên, nước chảy xuống, đường đi trái nhau.', 'Người trên lấy cái cứng để chế người dưới, người dưới lấy cái hiểm để rình người trên.', 'Làm việc mà lo từ lúc đầu thì mối kiện dứt hẳn.'],
      thoi: ['Có chuyện ăn uống thì ắt có tranh kiện.', 'Nhu thì không tiến, Tụng thì không thân.', 'Việc kiện không nên kéo dài.', 'Việc kiện không nên làm cho tới cùng.'],
      hao: ['Là người nghe kiện mà giữ được công bằng.', 'Kiện mà có lẽ phải thì ắt được tỏ.', 'Âm mềm ở dưới, không theo kiện tới cùng được.', 'Thế không địch nổi.', 'Tự ở mức thấp và giản dị để khỏi tai vạ.', 'Giữ phần cũ, ở điều chính.', 'Quay về với lẽ chính, đổi lòng mình.', 'Cái được rốt cuộc ắt mất.'],
    },
    goiY: 'Giữa lúc cãi nhau, thử dừng lại hỏi: nếu ngay bây giờ người kia nhận là mình đúng, mình còn muốn gì thêm nữa không? Nếu còn, có lẽ điều mình theo đuổi đã không còn là lẽ phải nữa.',
  },
  7: { // Sư
    viSao: {
      v: 'Việc quân vốn có hại cho thiên hạ, nên lời tốt ở đây kèm hai đòi hỏi: việc phải chính, và người cầm quân phải già dặn. Thiếu một trong hai thì không có chỗ “không lỗi”. Thoán truyện giải bằng hai đức của quẻ: đi vào chỗ hiểm, nhưng thuận lòng người. Hào hai cứng mà ở giữa là người tướng, hào năm mềm ở trên tin và giao việc cho. Nhờ có tài đức ấy nên dù chịu khổ dân vẫn vui lòng theo. Chu Hi nói việc này không phải người có đức già dặn thì không làm nổi.',
      can: [
        { han: '用師之道利於得正而任老成之人乃得吉而无咎', viet: 'Đạo dùng quân lợi ở chỗ được chính và giao cho người già dặn, như thế mới tốt mà không lỗi.' },
        { han: '九二以剛居下而用事六五以柔居上而任之', viet: 'Hào hai cứng ở dưới mà làm việc, hào năm mềm ở trên mà giao việc cho.' },
        { han: '此非有老成之徳者不能也', viet: 'Việc này không phải người có đức già dặn thì không làm được.' },
        { han: '師旅之興不无害於天下然以其有是才徳是以民恱而從之也', viet: 'Dấy quân thì không khỏi có hại cho thiên hạ, nhưng vì người ấy có tài đức như thế nên dân vui lòng theo.' },
      ],
    },
    hao: [
      { v: 'Hào đầu ứng với lúc quân vừa ra khỏi cửa, nên cả hào chỉ nói một điều: phép tắc. Có một chữ khó đọc trong câu; Chu Hi theo người trước mà đọc là “không”, nên nghĩa là không nghiêm thì xấu. Lời hào chỉ ghi mặt xấu, còn Chu Hi nói đủ cả hai mặt: theo phép thì tốt, không nghiêm thì xấu. Đây là lời răn phải cẩn thận từ lúc bắt đầu.', can: [
        { han: '律法也否臧謂不善也', viet: 'Luật là phép tắc, phủ tang là không tốt.' },
        { han: '在卦之初為師之始', viet: 'Ở đầu quẻ là lúc bắt đầu việc quân.' },
        { han: '以律則吉不臧則凶', viet: 'Theo phép thì tốt, không nghiêm thì xấu.' }] },
      { v: 'Đây là vị tướng của cả quẻ. Các hào mềm đều quy về nó, và nó có đức cứng mà giữ mức giữa, nên ở giữa quân thì tốt. Nhưng công ấy không chỉ của riêng nó: phía trên có hào năm ứng với nó, yêu và tin dùng. Vua ban mệnh tới ba lần là hình ảnh của sự tin dùng ấy. Tiểu tượng nói thêm lòng vua khi ban mệnh: muốn vỗ về muôn nước.', can: [
        { han: '九二在下為衆隂所歸而有剛中之徳', viet: 'Hào hai ở dưới được các hào âm quy về, lại có đức cứng mà ở giữa.' },
        { han: '上應於五而為所寵任', viet: 'Ở trên ứng với hào năm và được hào năm yêu, tin dùng.' },
        { han: '王三錫命，懷萬邦也', viet: 'Vua ba lần ban mệnh là đem lòng vỗ về muôn nước.' }] },
      { v: 'Chở xác về là cảnh quân thua tan tác. Chu Hi chỉ ra gốc của cái thua: hào mềm ở ngôi cứng, tài yếu mà chí lại hăng, không ở giữa cũng không đúng ngôi, rồi nhận lấy việc không phải phần mình. Hỏng là do sức một đằng, chí một nẻo. Tiểu tượng kết luận: hoàn toàn không có công.', can: [
        { han: '輿尸謂師徒撓敗輿尸而歸也', viet: 'Chở xác là nói quân lính thua vỡ, chở xác mà về.' },
        { han: '以隂居陽才弱志剛不中不正而犯非其分', viet: 'Âm ở ngôi dương, tài yếu mà chí cứng, không trung không chính, lại phạm vào việc không phải phần mình.' },
        { han: '大无功也', viet: 'Hoàn toàn không có công.' }] },
      { v: 'Hào này cũng yếu, cũng không ở giữa như hào ba, nhưng kết quả khác hẳn vì nó đúng ngôi: mềm ở ngôi mềm. Nó cho quân lùi lại đóng trại. Chu Hi nói giữ được toàn quân mà lui thì hơn hào ba rất xa. Tiểu tượng cho rằng như thế chưa mất lẽ thường, vì thấy khó mà lui vốn là chuyện thường của việc quân, không phải điều đáng hổ.', can: [
        { han: '左次謂退舍也', viet: 'Tả thứ là nói lui về đóng trại.' },
        { han: '隂柔不中而居隂得正', viet: 'Âm mềm, không ở giữa, nhưng ở ngôi âm nên được chính.' },
        { han: '全師以退賢於六三逺矣', viet: 'Giữ toàn quân mà lui, hơn hào ba rất xa.' },
        { han: '知難而退師之常也', viet: 'Biết khó mà lui là lẽ thường của việc quân.' }] },
      { v: 'Thú vào ruộng phá lúa là hình ảnh giặc lấn tới trước. Hào này là vua, mềm và giữ mức giữa, không gây chiến; bị xâm phạm, không đừng được mới đáp, nên bắt lấy thì lợi. Nửa sau là lời răn về cách dùng người. Con trưởng là hào hai, con thứ là hào ba và hào bốn. Đã giao cho người giỏi mà còn cho kẻ kém xen vào thì quân vẫn thua, dù việc là chính.', can: [
        { han: '六五用師之主柔順而中不為兵端者也', viet: 'Hào năm là chủ việc dùng quân, mềm thuận mà ở giữa, không phải kẻ gây chiến.' },
        { han: '敵加於己不得已而應之', viet: 'Giặc đánh tới mình, không đừng được mới đáp lại.' },
        { han: '長子九二也弟子三四也', viet: 'Con trưởng là hào hai, con thứ là hào ba và hào bốn.' },
        { han: '則是使之輿尸而歸故雖貞而亦不免於凶也', viet: 'Thế là khiến quân phải chở xác về, nên dù chính cũng không khỏi xấu.' }] },
      { v: 'Việc quân đã xong, vua xét công mà ban thưởng. Quẻ trên là đất, nên có hình ảnh mở nước, nối nhà. Lời răn nằm ở chữ “chớ dùng”: tiểu nhân dù có công cũng không nên cho tước và đất, thưởng hậu bằng vàng lụa là được. Tiểu tượng nói lý do rất thẳng: vì ắt làm loạn nước. Chu Hi còn dặn ngược lại phía người bói: tiểu nhân gặp hào này thì cũng không được dùng lời tốt của nó.', can: [
        { han: '師之終順之極論功行賞之時也', viet: 'Cuối việc quân, tột bậc của sự thuận, là lúc xét công ban thưởng.' },
        { han: '雖有功亦不可使之得有爵土但優以金帛可也', viet: 'Dù có công cũng không nên cho được tước và đất, chỉ thưởng hậu bằng vàng lụa là được.' },
        { han: '小人勿用，必亂邦也', viet: 'Tiểu nhân chớ dùng, vì ắt làm loạn nước.' },
        { han: '小人遇之亦不得用此爻也', viet: 'Tiểu nhân gặp hào này cũng không được dùng lời của nó.' }] },
    ],
    nghia: {
      cotLoi: ['Sư là đông quân lính.', 'Đạo dùng quân lợi ở chỗ được chính và giao cho người già dặn, như thế mới tốt mà không lỗi.', 'Đi vào hiểm là đi con đường nguy, thuận là thuận lòng người.', 'Dấy quân thì không khỏi có hại cho thiên hạ, nhưng vì người ấy có tài đức như thế nên dân vui lòng theo.'],
      tuong: ['Đời xưa gửi quân ở trong nhà nông.', 'Giấu điều khó lường ở trong chỗ rất yên.', 'Nước không ở ngoài đất, quân không ở ngoài dân, nên nuôi được dân thì có được đông người.'],
      thoi: ['Tranh kiện thì ắt có đông người nổi lên.', 'Tỷ thì vui, Sư thì lo.', 'Không phải kẻ gây chiến; giặc đánh tới mình, không đừng được mới đáp lại.', 'Nên cẩn thận từ đầu và giữ phép.', 'Để định công cho đúng.'],
      hao: ['Chỉ hào hai là một hào dương ở giữa quẻ dưới, là hình người tướng.', 'Năm hào âm trên dưới đều thuận mà theo.', 'Phải chuyên lòng giao việc; nếu đã cho quân tử lo việc mà lại cho tiểu nhân xen vào, thế là khiến quân phải chở xác về.', 'Nên cẩn thận từ lúc đầu.', 'Tài yếu mà chí cứng.', 'Giữ toàn quân mà lui.', 'Dù có công cũng không nên cho được tước và đất, chỉ thưởng hậu bằng vàng lụa là được.'],
    },
    goiY: 'Trước khi rủ nhiều người cùng làm một việc, thử nói ra trong một câu: việc này đúng ở chỗ nào, và ai phải chịu cực vì nó? Nếu chính mình còn ngập ngừng khi nói, có lẽ chưa nên gọi thêm người.',
  },
  8: { // Tỷ
    viSao: {
      v: 'Tốt vì có một người đáng để nương vào: hào năm cứng, ở giữa, đúng ngôi, và cả năm hào mềm đều theo về. Nhưng được nhiều người tìm đến cũng là một gánh nặng, nên lời quẻ bảo bói lại lần nữa để tự xét. Có đức thiện, bền lâu và chính thì mới nhận nổi lòng tin của nhiều người mà không lỗi. Chữ xấu ở cuối dành cho người đến muộn: khi ấy người ta đã gắn với nhau chắc rồi. Thoán truyện nói gọn là đường đã cùng.',
      can: [
        { han: '九五以陽剛居上之中而得其正上下五隂比而從之', viet: 'Hào năm dương cứng ở giữa quẻ trên mà được chính, năm hào âm trên dưới đều gần gũi mà theo.' },
        { han: '必再筮以自審有元善長永正固之徳然後可以當衆之歸而无咎', viet: 'Ắt phải bói lại để tự xét, có đức thiện lớn, lâu dài, chính bền, rồi mới nhận được sự quy về của nhiều người mà không lỗi.' },
        { han: '若又遲而後至則此交已固彼來已晚而得凶矣', viet: 'Nếu lại chậm mà đến sau thì bên này gắn bó đã chắc, bên kia tới đã muộn, nên phải chịu xấu.' },
      ],
    },
    hao: [
      { v: 'Mở đầu việc gần gũi thì quý nhất là tin. Lời hào chia làm hai mức. Có lòng tin mà đến thì đã không lỗi. Lòng tin đầy lên, như cái vò đầy ắp, thì còn thêm điều tốt khác nữa. Chu Hi giải chữ đầy là sự chắc đặc bên trong. Điều tốt “khác” ấy là gì thì cả lời hào lẫn chú đều không nói rõ.', can: [
        { han: '比之初貴乎有信則可以无咎矣', viet: 'Lúc đầu của sự gần gũi, quý ở chỗ có lòng tin, như thế thì có thể không lỗi.' },
        { han: '若其充實則又有他吉也', viet: 'Nếu lòng tin đầy và chắc thì còn có điều tốt khác nữa.' },
        { han: '比之初六，有它吉也', viet: 'Hào đầu của quẻ Tỷ có điều tốt khác tới.' }] },
      { v: 'Hào này ở quẻ trong, ứng lên hào năm ở quẻ ngoài, nên gọi là gần nhau từ bên trong. Nó mềm thuận, ở giữa, đúng ngôi, nghĩa là đến với người trên bằng điều chính sẵn có của mình. Vì thế Tiểu tượng không bàn tới chuyện được gì, chỉ nói một điều: không tự đánh mất mình. Chu Hi giảng rõ hơn, được điều chính thì không mất mình.', can: [
        { han: '柔順中正上應九五自内比外', viet: 'Mềm thuận, trung chính, trên ứng với hào năm, từ bên trong mà gần ra bên ngoài.' },
        { han: '比之自內，不自失也', viet: 'Gần nhau từ bên trong là không tự đánh mất mình.' },
        { han: '得正則不自失矣', viet: 'Được điều chính thì không tự đánh mất mình.' }] },
      { v: 'Nhìn lên, nhìn xuống, nhìn sang hào ứng, đâu cũng là hào mềm cả, mà chính nó cũng không ở giữa, không đúng ngôi. Xung quanh vì vậy không có ai đáng để nương. Lời hào không ghi chữ xấu. Chu Hi cho rằng không cần ghi: xấu lớn, chẳng nói cũng biết. Tiểu tượng thì chỉ thở than: chẳng đau xót sao!', can: [
        { han: '隂柔不中正承乗應皆隂所比皆非其人之象', viet: 'Âm mềm, không trung chính, hào trên, hào dưới và hào ứng đều là âm, là hình của việc gần toàn người không đáng.' },
        { han: '其占大凶不言可知', viet: 'Lời đoán là rất xấu, không nói cũng biết.' },
        { han: '比之匪人，不亦傷乎', viet: 'Gần gũi với kẻ không đáng, chẳng đau xót sao!' }] },
      { v: 'Hào hai gần hào năm từ xa, nhờ có ứng; hào này ở ngay dưới hào năm, thuộc quẻ ngoài, nên gọi là gần ra bên ngoài. Mềm ở ngôi mềm là được chính. Tiểu tượng nêu hai lý do để sự gần ấy là phải: người được gần là người hiền, và cũng là người ở trên mình. Lời tốt vẫn đi kèm chữ chính như ở hào hai.', can: [
        { han: '以柔居柔外比九五為得其正吉之道也', viet: 'Mềm ở ngôi mềm, gần ra ngoài với hào năm, thế là được chính, là đường tốt.' },
        { han: '外比於賢，以從上也', viet: 'Gần người hiền ở ngoài để theo người trên.' }] },
      { v: 'Vua đi săn chỉ vây ba mặt, chừa một mặt cho thú chạy. Chu Hi giải hình ảnh ấy là gần người mà không có lòng riêng: đến thì không cự, đi thì không đuổi. Người trong ấp không răn nhau cũng cùng một ý. Cả kẻ thân thuộc cũng hiểu lòng vua, nên không nhắc nhau canh giữ để bắt cho bằng được. Tiểu tượng nói nhờ người trên mà họ giữ được mức giữa, không lệch.', can: [
        { han: '一陽居尊剛健中正卦之羣隂皆來比己顯其比而无私', viet: 'Một hào dương ở ngôi tôn, cứng mạnh, trung chính, các hào âm đều đến gần mình; nó làm rõ sự gần gũi ấy mà không riêng tư.' },
        { han: '來者不拒去者不追', viet: 'Kẻ đến thì không cự, kẻ đi thì không đuổi.' },
        { han: '蓋雖私屬亦喻上意不相警備以求必得也', viet: 'Vì cả người thân thuộc cũng hiểu ý người trên, không nhắc nhau canh phòng để bắt cho bằng được.' },
        { han: '由上之徳使不偏也', viet: 'Nhờ đức của người trên khiến họ không lệch.' }] },
      { v: 'Lên tới chỗ cao nhất mà tính lại mềm, không có gì để người dưới nương vào, nên gọi là không có đầu. Tiểu tượng lại nói là không có cuối. Chu Hi cho thấy hai lời là một: nhìn theo trên dưới thì hào này là cái đầu bị thiếu, nhìn theo trước sau thì nó là đoạn kết bị thiếu. Đã không có đầu thì cũng không có cuối.', can: [
        { han: '隂柔居上无以比下凶之道也', viet: 'Âm mềm ở trên cùng, không có gì để gần người dưới, đó là đường xấu.' },
        { han: '以上下之象言之則為无首以終始之象言之則為无終无首則无終矣', viet: 'Theo hình trên dưới mà nói là không có đầu, theo hình trước sau mà nói là không có cuối; không có đầu thì không có cuối.' }] },
    ],
    nghia: {
      cotLoi: ['Tỷ là gần gũi và giúp đỡ.', 'Ắt phải bói lại để tự xét, có đức thiện lớn, lâu dài, chính bền, rồi mới nhận được sự quy về của nhiều người mà không lỗi.', 'Nếu muốn đi gần người thì cũng lấy những điều ấy mà xét ngược lại.', 'Bên này gắn bó đã chắc, bên kia tới đã muộn.'],
      tuong: ['Nước áp vào đất, không để có khe hở.', 'Dựng nước, thân với chư hầu cũng là cách tiên vương gần gũi thiên hạ mà không có khoảng cách.', 'Lời quẻ có ý người đến gần mình, ở đây lấy ý mình đi đến gần người.'],
      thoi: ['Đông người thì ắt có chỗ gần gũi nhau.', 'Tỷ thì vui, Sư thì lo.', 'Những người chưa gần mà còn chưa yên cũng sẽ đều đến quy về.', 'Trên dưới đều ứng.', 'Đường đã cùng.'],
      hao: ['Một hào dương ở ngôi tôn.', 'Các hào âm trong quẻ đều đến gần mình.', 'Làm rõ sự gần gũi của mình mà không riêng tư.', 'Kẻ đến thì không cự, kẻ đi thì không đuổi.', 'Lúc đầu của sự gần gũi, quý ở chỗ có lòng tin.', 'Từ bên trong mà gần ra bên ngoài, được đường chính và tốt.', 'Gần ra ngoài với hào năm là được chính.', 'Người mình gần đều không phải người đáng.', 'Âm mềm ở trên cùng, không có gì để gần người dưới.'],
    },
    goiY: 'Nghĩ tới một người đang tin mình. Điều gì ở mình khiến họ tin, và điều ấy hôm nay còn nguyên không? Nếu đã mòn đi ít nhiều, thử làm một việc nhỏ để đáng với lòng tin ấy hơn.',
  },
  9: { // Tiểu Súc
    viSao: {
      v: 'Bị kìm mà vẫn hanh thông, vì sức kìm nhỏ và phần bị kìm vẫn còn khỏe. Một hào mềm giữ năm hào cứng thì buộc lại được chứ không giữ chắc. Trong quẻ, bên trong mạnh, bên ngoài nhún, hào hai và hào năm đều cứng mà ở giữa, nên chí vẫn làm được. Nửa sau lời quẻ nói phần chưa xong: kìm chưa tới cùng nên ơn chưa ban ra, như mây dày mà chưa mưa. Mây là vật thuộc âm, phía tây là phương của âm. Chu Hi hiểu chữ “ta” là Văn Vương tự xưng, khi ở Dũ Lý nhìn về đất cũ.',
      can: [
        { han: '以隂畜陽能係而不能固亦為所畜者小之象', viet: 'Lấy âm kìm dương, buộc được mà không giữ chắc được, cũng là hình của việc phần bị kìm chỉ nhỏ.' },
        { han: '二五皆陽各居一卦之中而用事有剛而能中其志得行之象', viet: 'Hào hai và hào năm đều là dương, mỗi hào ở giữa một quẻ mà làm việc, có hình cứng mà giữ được mức giữa, chí làm được.' },
        { han: '然畜未極而施未行故有密雲不雨自我西郊之象', viet: 'Nhưng kìm chưa tới cùng, ơn chưa ban ra, nên có hình mây dày không mưa, từ vùng ngoài thành phía tây của ta.' },
        { han: '蓋密雲隂物西郊隂方我者文王自我也', viet: 'Mây dày là vật thuộc âm, ngoài thành phía tây là phương thuộc âm, ta là Văn Vương tự xưng.' },
      ],
    },
    hao: [
      { v: 'Hào bốn là kẻ kìm giữ, lại chính là hào ứng với hào này. Đáng lẽ dễ bị níu nhất, nhưng nó ở xa và đúng ngôi, tự giữ bằng điều chính nên không bị níu. Quẻ dưới là trời, vốn là vật ở trên cao, cho nên tiến lên với nó là trở về chỗ của mình. Vì vậy lời hào hỏi ngược: có lỗi gì đâu? Tiểu tượng cũng nói xét theo nghĩa thì tốt.', can: [
        { han: '下卦乾體本皆在上之物志欲上進而為隂所畜', viet: 'Quẻ dưới là Càn, vốn đều là vật ở trên, chí muốn tiến lên mà bị âm kìm.' },
        { han: '前逺於隂雖與四為正應而能自守以正不為所畜', viet: 'Phía trước còn xa hào âm; tuy ứng với hào bốn mà tự giữ được điều chính, không bị kìm.' },
        { han: '復自道，其義吉也', viet: 'Trở lên theo đường của mình, theo nghĩa thì tốt.' }] },
      { v: 'Càng lên cao càng gần hào mềm đang kìm giữ, nên hào này không đi một mình được như hào một. Điều giúp nó là cứng mà ở giữa: nó nắm tay hào một cùng trở lên, vì ba hào cứng vốn chung một chí. Tiểu tượng dùng chữ “cũng”: cũng không tự đánh mất mình. Chu Hi giải chữ ấy là nối ý của hào một.', can: [
        { han: '三陽志同而九二漸近於隂', viet: 'Ba hào dương cùng một chí, mà hào hai thì dần gần hào âm.' },
        { han: '以其剛中故能與初九牽連而復', viet: 'Nhờ cứng mà ở giữa nên cùng hào một dắt nhau trở lên được.' },
        { han: '牽復在中，亦不自失也', viet: 'Dắt nhau trở lên mà ở giữa, cũng không tự đánh mất mình.' }] },
      { v: 'Hai hình ảnh nói hai chặng của cùng một chuyện. Xe tuột nan là không tiến được: hào này ở sát hào mềm, không phải ứng nhau, chỉ vì âm dương ưa nhau mà bị níu. Vợ chồng trừng mắt là chuyện tới sau: tính cứng không chịu yên nên quay ra tranh. Tiểu tượng trách nó không giữ được cửa nhà ngay ngắn. Chu Hi dẫn lời Trình Tử: cả hai việc đều do hào ba tự gây ra.', can: [
        { han: '剛而不中迫近於隂而又非正應但以隂陽相説而為所係畜不能自進', viet: 'Cứng mà không ở giữa, sát với hào âm mà lại không phải ứng nhau, chỉ vì âm dương ưa nhau mà bị buộc giữ, không tự tiến được.' },
        { han: '然以志剛故又不能平而與之爭', viet: 'Nhưng vì chí cứng nên lại không yên được mà tranh với nó.' },
        { han: '説輻反目三自為也', viet: 'Xe tuột nan, vợ chồng trừng mắt là do hào ba tự làm ra.' }] },
      { v: 'Một mình kìm cả năm hào mạnh thì đáng lẽ phải bị thương và lo sợ. Máu và nỗi sợ trong lời hào là hai điều ấy. Chúng lui đi nhờ hai thứ. Một là ở chính nó: mềm thuận, đúng ngôi, lòng trống mà tin. Hai là ở trên nó: hai hào dương của quẻ trên giúp sức, Tiểu tượng gọi là người trên hợp chí. Chu Hi ghi rằng người bói cũng phải có đức ấy thì mới không lỗi.', can: [
        { han: '以一隂畜衆陽本有傷害憂懼', viet: 'Một hào âm kìm nhiều hào dương, vốn phải bị thương hại và lo sợ.' },
        { han: '以其柔順得正虛中巽體二陽助之', viet: 'Nhờ mềm thuận, được chính, trong lòng trống, thuộc quẻ Tốn và có hai hào dương giúp.' },
        { han: '上合志也', viet: 'Người trên hợp chí với mình.' },
        { han: '故戒占者亦有其徳則无咎也', viet: 'Nên răn người bói cũng phải có đức ấy thì mới không lỗi.' }] },
      { v: 'Láng giềng là hai hào bên cạnh trong cùng quẻ trên; ba hào hợp sức để kìm phần trời ở dưới. Hào này ở giữa và ở ngôi tôn, có thế để kéo cả trên lẫn dưới. Giàu ở đây là sức dày của mình, đem ra để người bên cạnh cùng làm theo. Tiểu tượng nhìn vào lòng người giàu: không giàu một mình. Lời này không ghi tốt xấu, chỉ có điều kiện của Chu Hi: có lòng tin thì mới làm được như thế.', can: [
        { han: '巽體三爻同力畜乾鄰之象也', viet: 'Ba hào quẻ Tốn cùng sức kìm quẻ Càn, đó là hình của láng giềng.' },
        { han: '九五居中處尊勢能有為以兼乎上下', viet: 'Hào năm ở giữa, ở ngôi tôn, có thế làm được việc, gồm cả trên và dưới.' },
        { han: '不獨富也', viet: 'Không giàu một mình.' },
        { han: '占者有孚則能如是也', viet: 'Người bói có lòng tin thì làm được như thế.' }] },
      { v: 'Suốt quẻ chỉ có mây, tới đây mới mưa: việc kìm đã tới cùng, âm dương hòa nhau. Nhưng mưa xuống được là do sức âm đã chứa đầy, nên lời hào vừa báo xong việc vừa báo nguy. Người vợ là âm lấn lên dương, vì thế dù chính vẫn nguy. Trăng gần rằm là âm đã thịnh, sánh ngang với dương; quân tử lúc ấy không nên đi. Chu Hi gọi đây là lời răn sâu.', can: [
        { han: '畜極而成隂陽和矣', viet: 'Kìm tới cùng thì thành, âm dương đã hòa.' },
        { han: '蓋尊尚隂德至於積滿而然也', viet: 'Ấy là do chuộng đức âm tới mức chứa đầy mà thành ra thế.' },
        { han: '隂加於陽故雖正亦厲', viet: 'Âm lấn lên dương nên dù chính cũng nguy.' },
        { han: '隂既盛而抗陽則君子亦不可以有行矣', viet: 'Âm đã thịnh mà chống lại dương thì quân tử cũng không nên đi làm việc gì.' }] },
    ],
    nghia: {
      cotLoi: ['Chỉ hào bốn là một hào âm, năm hào dương trên dưới đều bị nó kìm, nên gọi là Tiểu Súc.', 'Lấy âm kìm dương, buộc được mà không giữ chắc được, cũng là hình của việc phần bị kìm chỉ nhỏ.', 'Trong mạnh, ngoài nhún.', 'Có hình cứng mà giữ được mức giữa, chí làm được.'],
      tuong: ['Gió có hơi mà không có chất, kìm được mà không lâu được.', 'Trau dồi văn đức là nói chưa chứa được dày để ban ra xa.'],
      thoi: ['Gần gũi nhau thì ắt có chỗ kìm giữ nhau.', 'Văn Vương diễn Kinh Dịch ở Dũ Lý, nhìn đất Kỳ Chu là phương tây, chính là thời của Tiểu Súc.', 'Nói kìm chưa tới cùng, khí ấy còn tiến lên.', 'Ơn chưa ban ra được.'],
      hao: ['Chí muốn tiến lên mà bị âm kìm.', 'Tự giữ được điều chính, không bị kìm, nên có hình tiến trở lên theo đường của mình.', 'Nhờ cứng mà ở giữa nên cùng hào một dắt nhau trở lên được.', 'Cứng mà không ở giữa, sát với hào âm.', 'Một hào âm kìm nhiều hào dương, vốn phải bị thương hại và lo sợ.', 'Hai hào dương giúp nó.', 'Dùng sức giàu có dày dặn.', 'Kìm tới cùng thì thành, âm dương đã hòa.', 'Âm đã thịnh mà chống lại dương thì quân tử cũng không nên đi làm việc gì.'],
    },
    goiY: 'Khi một chuyện nhỏ làm mình chậm lại, thử hỏi: nó đang chặn hẳn đường đi, hay chỉ níu tay áo? Nếu chỉ là níu, hãy nhớ lại đường của mình là gì, rồi xem chuyện nhỏ ấy có đáng để nổi nóng không.',
  },
  10: { // Lý
    viSao: {
      v: 'Cọp không cắn chẳng phải vì cọp hiền, cũng chẳng phải vì người mạnh. Đi sau lưng kẻ cứng mạnh mà giữ được vẻ hòa vui, nên giẫm phải đuôi vẫn không bị hại. Quẻ dưới là hòa vui, quẻ trên là cứng mạnh, và Thoán truyện nói cái vui ấy ứng với cái mạnh. Chu Hi rút ra lời cho người: đi được như vậy thì ở chỗ nguy mà không bị thương. Thoán truyện còn nêu một lý do nữa ở hào năm: cứng, trung chính, bước lên ngôi vua mà không có gì phải áy náy.',
      can: [
        { han: '以兌遇乾和説以躡剛强之後有履虎尾而不見傷之象', viet: 'Đoài gặp Càn, lấy vẻ hòa vui mà giẫm theo sau kẻ cứng mạnh, có hình giẫm đuôi cọp mà không bị thương.' },
        { han: '說而應乎乾，是以履虎尾，不咥人，亨', viet: 'Vui hòa mà ứng với Càn, cho nên giẫm đuôi cọp, cọp không cắn người, hanh thông.' },
        { han: '人能如是則處危而不傷矣', viet: 'Người làm được như thế thì ở chỗ nguy mà không bị thương.' },
        { han: '剛中正，履帝位而不疚，光明也', viet: 'Cứng mà trung chính, bước lên ngôi vua mà không áy náy, thế là sáng tỏ.' },
      ],
    },
    hao: [
      { v: 'Đi theo nếp vốn có thì khỏi lỗi, vì đây là bước đầu tiên, chưa bị ngoại vật lôi kéo đổi khác. Tiểu tượng nói đó là một mình làm theo ý nguyện của mình. Lời đoán chỉ nói đi thì không lỗi.', can: [
        { han: '以陽在下居履之初未為物遷率其素履者也', viet: 'Dương ở dưới, ở đầu bước đi, chưa bị vật ngoài làm đổi, cứ theo nếp vốn có của mình.' },
        { han: '素履之往，獨行願也', viet: 'Đi theo nếp vốn có là một mình làm theo ý nguyện của mình.' }] },
      { v: 'Đường bằng không phải vì hào này được ai nâng đỡ. Trái lại, phía trên không có ai ứng với nó, nên nó lặng lẽ một mình, và chính sự lặng lẽ ấy làm đường đi thong thả. Cứng mà ở giữa nên lòng không rối. Chu Hi nói người bói phải là người ở ẩn đang đi đúng đạo thì lời tốt này mới hợp.', can: [
        { han: '剛中在下无應於上故為履道平坦幽獨守貞之象', viet: 'Cứng mà ở giữa, ở dưới, trên không có ai ứng, nên là hình đường đi bằng phẳng, một mình lặng lẽ giữ chính.' },
        { han: '幽人貞吉，中不自亂也', viet: 'Người ở ẩn giữ chính thì tốt, vì trong lòng không tự rối.' },
        { han: '幽人履道而遇其占則貞而吉矣', viet: 'Người ở ẩn đi đúng đạo mà gặp lời đoán này thì chính và tốt.' }] },
      { v: 'Cùng là giẫm đuôi cọp mà ở đây bị cắn. Lời quẻ xét vẻ hòa vui của cả quẻ dưới, còn lời hào xét riêng hào này: mềm, không ở giữa, không đúng ngôi, sức yếu mà chí lại cứng. Chột mà cho là thấy, què mà cho là đi, là cái lầm về sức mình. Kẻ võ biền làm vua là một hình ảnh khác của cùng cái chí ấy. Chu Hi nhắc Tần Thủy Hoàng và Hạng Vũ, rồi hỏi: thế thì lâu sao được?', can: [
        { han: '六三不中不正柔而志剛以此履乾必見傷害', viet: 'Hào ba không trung không chính, mềm mà chí cứng, lấy thế mà giẫm theo Càn thì ắt bị thương hại.' },
        { han: '眇能視，不足以有明也。跛能履，不足以與行也', viet: 'Chột mà cho là thấy thì không đủ để thấy rõ. Què mà cho là đi thì không đủ để cùng đi.' },
        { han: '又為剛武之人得志而肆暴之象如秦政項籍豈能久也', viet: 'Lại là hình kẻ võ biền đắc chí mà làm điều tàn bạo, như Tần Thủy Hoàng, Hạng Vũ, lâu sao được.' }] },
      { v: 'Chỗ đứng không hơn gì hào ba: cũng không ở giữa, cũng không đúng ngôi, lại theo sát hào năm rất cứng. Khác nhau ở bên trong. Hào ba mềm mà chí cứng nên liều; hào này cứng mà ở ngôi mềm nên biết sợ. Vì thế cũng giẫm đuôi cọp mà cuối cùng tốt. Tiểu tượng nói chí làm được, nghĩa là biết sợ ở đây không làm người ta bỏ việc.', can: [
        { han: '九四亦以不中不正履九五之剛', viet: 'Hào bốn cũng không trung không chính mà giẫm theo cái cứng của hào năm.' },
        { han: '以剛居柔故能戒懼而得終吉', viet: 'Cứng mà ở ngôi mềm nên biết răn sợ, và cuối cùng được tốt.' },
        { han: '愬愬終吉，志行也', viet: 'Sợ sệt cẩn trọng mà cuối cùng tốt, vì chí làm được.' }] },
      { v: 'Thoán truyện khen hào này không có gì áy náy, vậy mà lời hào lại nói nguy. Hai lời không chống nhau: nó có đủ cả, cứng, trung chính, ngôi vua, người dưới lại vui theo. Chính vì đủ cả nên muốn gì cũng làm ngay, không còn gì ngăn để phải nghĩ lại. Chu Hi giảng câu Tiểu tượng “ngôi chính và đáng” bằng mấy chữ: hại ở chỗ mình cậy vào.', can: [
        { han: '九五以剛中正履帝位而下以兌説應之', viet: 'Hào năm cứng mà trung chính, bước lên ngôi vua, ở dưới lại có quẻ Đoài vui theo.' },
        { han: '凡事必行无所疑礙', viet: 'Việc gì cũng cứ làm, không ngờ vực, không vướng gì.' },
        { han: '雖使得正亦危道也', viet: 'Dù có được chính thì cũng là đường nguy.' },
        { han: '傷於所恃', viet: 'Hại ở chỗ mình cậy vào.' }] },
      { v: 'Hào cuối không bước thêm mà quay nhìn. Điềm lành không ở đâu xa, nó nằm trong những bước đã đi: đi trọn vòng không khuyết chỗ nào thì rất tốt. Lời “rất tốt” vì vậy chưa phải là lời chắc. Chu Hi nói rõ là lành hay dữ còn tùy cách đã đi mà chưa định. Tiểu tượng cho biết nếu được vậy thì có phúc mừng lớn.', can: [
        { han: '視履之終以考其祥周旋无虧則得元吉', viet: 'Nhìn chặng cuối của bước đi để xét điềm lành; trọn vòng không khuyết thì được rất tốt.' },
        { han: '占者禍福視其所履而未定也', viet: 'Họa phúc của người bói tùy theo bước mình đi mà chưa định.' },
        { han: '元吉在上，大有慶也', viet: 'Rất tốt ở hào trên cùng là có phúc mừng lớn.' }] },
    ],
    nghia: {
      cotLoi: ['Lý có nghĩa là giẫm theo mà bước tới.', 'Lấy vẻ hòa vui mà giẫm theo sau kẻ cứng mạnh, có hình giẫm đuôi cọp mà không bị thương.', 'Lý là lễ: trên trời dưới đầm, phận đã định không đổi, ắt phải cẩn thận ở chỗ ấy thì đức mới có nền mà đứng.', 'Người làm được như thế thì ở chỗ nguy mà không bị thương.'],
      tuong: ['Trời ở trên, đầm ở dưới, đó là lẽ đúng của trên và dưới.', 'Phận trên dưới có rõ thì chí của dân mới định.', 'Khiến ai cũng đúng với phận mình, để định lòng dân.', 'Lòng muôn người cùng chạy theo lợi, thiên hạ rối bời.'],
      thoi: ['Vật được giữ lại rồi sau mới có lễ.', 'Không ở yên là nghĩa bước tới.', 'Chín quẻ đều dạy quay về mình, sửa đức để sống qua việc lo âu, hoạn nạn.', 'Lý là nền của đức.'],
      hao: ['Chưa bị vật ngoài làm đổi, cứ theo nếp vốn có của mình.', 'Là hình đường đi bằng phẳng, một mình lặng lẽ giữ chính.', 'Mềm mà chí cứng, lấy thế mà giẫm theo Càn thì ắt bị thương hại.', 'Cứng mà ở ngôi mềm nên biết răn sợ, và cuối cùng được tốt.', 'Việc gì cũng cứ làm, không ngờ vực, không vướng gì.', 'Hại ở chỗ mình cậy vào.', 'Họa phúc tùy theo bước mình đi mà chưa định.'],
    },
    goiY: 'Trước mặt một người mạnh hơn mình, mình thường co lại, gồng lên, hay vẫn nói năng như mọi ngày? Lần tới gặp họ, thử giữ một điều thôi: giọng nói hòa nhã mà không bớt lời thật.',
  },
  11: { // Thái
    viSao: {
      v: 'Lời quẻ tốt vì hướng đi của hai phần. Nhỏ là âm, lớn là dương: đất đi ra ở ngoài, trời đi vào ở trong, nhờ vậy hai khí mới giao nhau mà thông. Thoán truyện chuyển điều ấy sang việc người: trên dưới cùng một chí, quân tử ở trong, tiểu nhân ở ngoài, đạo quân tử lớn dần lên. Lời quẻ không ghi điều kiện, nhưng Chu Hi thêm một điều cho người bói: có đức cứng cỏi của dương thì mới tốt và hanh thông. Thời tốt, mà người cũng phải hợp với thời ấy.',
      can: [
        { han: '小謂隂大謂陽言坤往居外乾來居内', viet: 'Nhỏ là nói âm, lớn là nói dương; ý nói Khôn đi ra ở ngoài, Càn đi vào ở trong.' },
        { han: '天地交而二氣通故為泰', viet: 'Trời đất giao nhau mà hai khí thông, nên là Thái.' },
        { han: '內君子而外小人，君子道長，小人道消也', viet: 'Trong là quân tử, ngoài là tiểu nhân; đạo quân tử lớn dần, đạo tiểu nhân tiêu dần.' },
        { han: '占者有陽剛之徳則吉而亨矣', viet: 'Người bói có đức cứng của dương thì tốt và hanh thông.' },
      ],
    },
    hao: [
      { v: 'Cỏ tranh có rễ đan nhau, nhổ một cây thì cả bụi lên theo. Đó là hình của ba hào cứng ở dưới cùng tiến một lượt, nên đi thì tốt. Tiểu tượng chỉ hướng đi của chí: ra bên ngoài, không bo giữ trong nhà. Lời tốt ấy hợp với người có chất cứng cỏi của dương; Chu Hi ghi rõ điều đó trong lời đoán.', can: [
        { han: '三陽在下相連而進拔茅連茹之象征行之吉也', viet: 'Ba hào dương ở dưới nối nhau mà tiến, là hình nhổ cỏ tranh kéo theo rễ, đi lên thì tốt.' },
        { han: '拔茅征吉，志在外也', viet: 'Nhổ cỏ tranh mà tiến thì tốt, vì chí hướng ra ngoài.' },
        { han: '占者陽剛則其征吉矣', viet: 'Người bói có chất dương cứng thì tiến là tốt.' }] },
      { v: 'Bốn việc trong lời hào đi thành hai cặp. Bao dung chỗ thô kệch thì phải có sự quyết đoán đi kèm, đó là nghĩa của lội qua sông. Nhớ tới người ở xa thì cũng không thiên vị người thân, đó là nghĩa của không kéo bè. Hào này cứng mà ở ngôi mềm, ở giữa, trên có hào năm ứng, nên giữ được cả hai đầu. Tiểu tượng quy về một chỗ: lòng sáng và rộng.', can: [
        { han: '九二以剛居柔在下之中上有六五之應主乎泰而得中道者也', viet: 'Hào hai cứng ở ngôi mềm, ở giữa quẻ dưới, trên có hào năm ứng, là người làm chủ thời Thái và được đạo giữa.' },
        { han: '包容荒穢而果斷剛決不遺遐逺而不昵朋比', viet: 'Bao dung chỗ thô bẩn mà quả quyết cứng cỏi, không bỏ sót nơi xa mà không thiên vị bè bạn.' },
        { han: '包荒，得尚于中行，以光大也', viet: 'Bao dung cả kẻ thô, hợp với đạo trung, vì sáng và lớn.' }] },
      { v: 'Hào cứng cuối cùng của quẻ dưới, kề bên phần âm. Tiểu tượng gọi đây là chỗ trời đất giáp nhau. Lời hào nói lẽ trước: bằng rồi sẽ nghiêng, đi rồi sẽ trở lại. Sau đó mới nói việc người: chịu khó giữ chính thì không lỗi. Còn điều mình trông đợi có tới hay không thì khỏi lo. Lời hào không hứa chặn được lúc nghiêng, chỉ hứa cho người giữ chính là không lỗi và có phúc.', can: [
        { han: '將過於中泰將極而否欲來之時也', viet: 'Sắp quá chỗ giữa, Thái sắp tới cùng, là lúc Bĩ muốn đến.' },
        { han: '无往不復，天地際也', viet: 'Không có đi nào mà không trở lại, đó là chỗ trời đất giáp nhau.' },
        { han: '恤憂也孚所期之信也', viet: 'Tuất là lo, phu là điều tin chắc mà mình trông đợi.' },
        { han: '戒占者艱難守貞則无咎而有福', viet: 'Răn người bói: chịu khó mà giữ chính thì không lỗi và có phúc.' }] },
      { v: 'Bay chập chờn là ba hào mềm cùng rủ nhau xuống lại chỗ cũ. Không cần của cải, không cần dặn dò mà vẫn theo nhau, nghe qua tưởng là đẹp. Tiểu tượng nói vì trong lòng họ muốn thế. Chu Hi lại thấy ở đây một điều đáng phòng: tiểu nhân kết với nhau để hại đường chính. Chữ “không giàu” chỉ hào âm: âm rỗng, dương đặc, mà âm vốn ở dưới, nay ở trên nên gọi là mất chỗ thực.', can: [
        { han: '已過乎中泰已極矣故三隂翩然而下復', viet: 'Đã quá chỗ giữa, Thái đã tới cùng, nên ba hào âm chập chờn bay xuống trở lại.' },
        { han: '其占為有小人合交以害正道君子所當戒也', viet: 'Lời đoán là có tiểu nhân kết với nhau để hại đường chính, quân tử nên đề phòng.' },
        { han: '隂本居下在上為失實', viet: 'Âm vốn ở dưới, nay ở trên là mất chỗ thực.' },
        { han: '不戒以孚，中心願也', viet: 'Không cần răn bảo mà tin nhau, vì trong lòng muốn thế.' }] },
      { v: 'Người ở ngôi tôn mà mềm, giữ mức giữa, để lòng trống mà hướng xuống hào hai. Vua gả em gái cho người dưới là hình ảnh của sự hạ mình ấy. Chu Hi cho biết thêm một điều về lời hào: khi Đế Ất gả em gái, người ta từng bói được chính hào này. Tiểu tượng nói ông lấy đức giữa mà làm theo điều mình mong, tức là chính lòng ông muốn hạ mình như vậy.', can: [
        { han: '以隂居尊為泰之主柔中虛己下應九二', viet: 'Âm ở ngôi tôn, là chủ của thời Thái; mềm, ở giữa, để lòng trống mà ứng xuống hào hai.' },
        { han: '而帝乙歸妹之時亦嘗占得此爻', viet: 'Mà khi Đế Ất gả em gái cũng từng bói được hào này.' },
        { han: '以祉，元吉。中以行願也', viet: 'Nhờ đó có phúc, rất tốt, vì lấy đức giữa mà làm theo điều mình mong.' }] },
      { v: 'Thành đổ trở lại xuống hào là hình ảnh thông đã tới cùng và bế tắc trở về. Lời hào bảo thôi dùng quân, vì lúc này giành bằng sức không được, chỉ tự giữ lấy mình. Ban lệnh trong ấp là để sửa cho yên, bởi mệnh lệnh đã rối nên mới ra cảnh ấy. Làm đúng như vậy vẫn không tránh khỏi hổ thẹn: lời hào không hứa rằng giữ chính thì cứu được thành.', can: [
        { han: '泰極而否城復于隍之象', viet: 'Thái tới cùng thì thành Bĩ, là hình thành đổ trở lại xuống hào.' },
        { han: '戒占者不可力爭但可自守', viet: 'Răn người bói: không thể lấy sức mà tranh, chỉ nên tự giữ.' },
        { han: '雖得其貞亦不免於羞吝', viet: 'Dù được chính cũng không khỏi hổ thẹn, đáng tiếc.' },
        { han: '命亂故復否告命所以治之也', viet: 'Mệnh lệnh rối nên trở lại Bĩ; ban lệnh là để sửa cho yên.' }] },
    ],
    nghia: {
      cotLoi: ['Trời đất giao nhau mà hai khí thông, nên là Thái.', 'Trên dưới giao nhau mà chí giống nhau.', 'Nhỏ là nói âm, lớn là nói dương.', 'Người bói có đức cứng của dương thì tốt và hanh thông.'],
      tuong: ['Khôn đi ra ở ngoài, Càn đi vào ở trong.', 'Trời đất giao nhau mà hai khí thông.', 'Cắt đặt là để chặn chỗ quá, giúp đỡ là để bù chỗ chưa tới.', 'Để nâng đỡ dân.'],
      thoi: ['Bước đi mà thông thì sau mới yên.', 'Là quẻ của tháng giêng.', 'Bĩ và Thái là hai loại trái ngược nhau.', 'Thái sắp tới cùng, là lúc Bĩ muốn đến.', 'Không có đi nào mà không trở lại.'],
      hao: ['Ba hào dương ở dưới nối nhau mà tiến.', 'Là người làm chủ thời Thái và được đạo giữa.', 'Bao dung chỗ thô bẩn mà quả quyết cứng cỏi, không bỏ sót nơi xa mà không thiên vị bè bạn.', 'Sắp quá chỗ giữa.', 'Chịu khó mà giữ chính.', 'Tiểu nhân kết với nhau để hại đường chính, quân tử nên đề phòng.', 'Mềm, ở giữa, để lòng trống mà ứng xuống hào hai.', 'Không thể lấy sức mà tranh, chỉ nên tự giữ.'],
    },
    goiY: 'Lúc mọi chuyện đang êm, thử hỏi: sự êm này có được nhờ thói quen nào, nhờ ai? Chọn một thói quen mà mình sắp bỏ vì thấy không còn cần nữa, và giữ nó thêm một thời gian.',
  },
  12: { // Bĩ
    viSao: {
      v: 'Bĩ trái hẳn với Thái: trời đi ra ngoài, đất đi vào trong, hai khí không gặp nhau. Vì vậy lời quẻ gọi đây là lúc chẳng phải đạo người. Thoán truyện nói rõ hậu quả: vật không thông, trên dưới không qua lại thì thiên hạ không còn ra nước. Lời “không lợi cho quân tử giữ chính” được Chu Hi hiểu là đạo chính của quân tử lúc này không gặp thuận lợi, chứ lời quẻ không chê điều chính. Ông cũng ghi có người ngờ mấy chữ “chẳng phải đạo người” là chữ thừa, lẫn từ quẻ Tỷ sang.',
      can: [
        { han: '正與泰反故曰匪人謂非人道也', viet: 'Trái hẳn với Thái nên nói là phỉ nhân, nghĩa là không phải đạo người.' },
        { han: '其占不利於君子之正道蓋乾往居外坤來居内', viet: 'Lời đoán là không lợi cho đạo chính của quân tử, vì Càn đi ra ở ngoài, Khôn đi vào ở trong.' },
        { han: '天地不交而萬物不通也，上下不交而天下无邦也', viet: 'Trời đất không giao nhau mà muôn vật không thông, trên dưới không giao nhau mà thiên hạ không còn ra nước.' },
        { han: '或疑之匪人三字衍文由比六三而誤也', viet: 'Có người ngờ ba chữ ấy là chữ thừa, do hào ba quẻ Tỷ mà lầm sang.' },
      ],
    },
    hao: [
      { v: 'Hình ảnh giống hệt hào đầu quẻ Thái, nhưng ở đó khuyên tiến, còn ở đây khuyên giữ chính. Khác nhau vì người kéo nhau đi lần này là tiểu nhân. Hào đầu mới là lúc cái xấu chưa thành hình, nên còn kịp: giữ chính được thì đổi thành quân tử, và lời tốt là dành cho sự đổi ấy. Tiểu tượng nói chí để ở vua; Chu Hi giảng là khi đã đổi thì biết nghĩ tới vua mà không tính điều riêng.', can: [
        { han: '三隂在下當否之時小人連類而進之象而初之惡則未形也', viet: 'Ba hào âm ở dưới lúc bế tắc là hình tiểu nhân kéo cả loại mà tiến, nhưng cái xấu của hào đầu thì chưa thành hình.' },
        { han: '故戒其貞則吉而亨蓋能如是則變而為君子矣', viet: 'Nên răn rằng giữ chính thì tốt và hanh thông, vì được như thế là đổi thành quân tử.' },
        { han: '小人而變為君子則能以愛君為念而不計其私矣', viet: 'Tiểu nhân mà đổi thành quân tử thì biết lấy lòng yêu vua làm nghĩ, không tính điều riêng.' }] },
      { v: 'Một lời đoán chia cho hai hạng người. Tiểu nhân mà biết bao dung, vâng thuận quân tử thì đó là đường tốt của họ, và hào mềm trung chính này có hình ấy. Bậc đại nhân thì ngược lại: được người ta chiều theo chính là lúc dễ mất chỗ giữ của mình. Chịu yên trong bế tắc thì đạo mới thông. Tiểu tượng nói vì sao: để không lẫn vào bầy; Chu Hi chú rõ là bầy tiểu nhân.', can: [
        { han: '隂柔而中正小人而能包容承順乎君子之象小人之吉道也', viet: 'Âm mềm mà trung chính, là hình tiểu nhân biết bao dung, vâng thuận quân tử; đó là đường tốt của tiểu nhân.' },
        { han: '大人則當安守其否而後道亨', viet: 'Bậc đại nhân thì nên yên giữ trong bế tắc, rồi sau đạo mới hanh thông.' },
        { han: '蓋不可以彼包承於我而自失其守也', viet: 'Vì không nên thấy họ chiều theo mình mà tự mất chỗ giữ của mình.' },
        { han: '言不亂於小人之羣', viet: 'Nói là không lẫn vào bầy tiểu nhân.' }] },
      { v: 'Điều hổ thẹn được bọc kín bên trong là ý muốn hại người tốt mà chưa làm được. Hào mềm ở ngôi cứng, không ở giữa, không đúng ngôi, nên có ý mà không đủ sức. Lời hào không ghi xấu, cũng không ghi lỗi. Chu Hi giải thích chỗ trống ấy: vì cái hại chưa phát ra nên chưa có lời răn về xấu hay lỗi. Không ghi xấu ở đây không có nghĩa là được khen.', can: [
        { han: '以隂居陽而不中正小人志於傷善而未能也', viet: 'Âm ở ngôi dương mà không trung chính, là tiểu nhân có chí hại người tốt mà chưa làm được.' },
        { han: '然以其未𤼵故无凶咎之戒', viet: 'Nhưng vì chưa phát ra nên không có lời răn về xấu hay lỗi.' },
        { han: '包羞，位不當也', viet: 'Bao chứa sự hổ thẹn là vì ngôi không đáng.' }] },
      { v: 'Từ đây bế tắc đã quá nửa, sắp qua được. Mệnh trong lời hào là mệnh trời, tức là thời đã cho phép. Nhưng thời thôi chưa đủ: hào này cứng mà ở ngôi mềm, không cứng tới cùng, nên mới không lỗi. Bạn cùng loại là cả ba hào cứng ở trên. Khi thời xoay lại, phúc không về một người mà cả ba cùng được.', can: [
        { han: '否過中矣將濟之時也', viet: 'Bế tắc đã quá nửa, là lúc sắp qua được.' },
        { han: '九四以陽居隂不極其剛', viet: 'Hào bốn là dương ở ngôi âm, không cứng tới cùng.' },
        { han: '疇類三陽皆獲其福也命謂天命', viet: 'Bạn cùng loại là ba hào dương đều được phúc; mệnh là mệnh trời.' }] },
      { v: 'Làm cho bế tắc ngừng lại là việc của bậc đại nhân, người vừa có đức cứng, trung chính, vừa có ngôi. Nhưng lời hào chưa vui vội: ngay sau chữ tốt là câu tự nhắc “sắp mất rồi”. Hệ từ giảng câu ấy: kẻ bị mất chính là kẻ tin mình còn mãi. Quân tử lúc yên không quên nguy nên thân mới yên. Chu Hi bảo đọc hào này theo đúng lời Hệ từ ấy.', can: [
        { han: '陽剛中正以居尊位能休時之否大人之事也', viet: 'Dương cứng, trung chính mà ở ngôi tôn, làm ngừng được cái bế tắc của thời, đó là việc của bậc đại nhân.' },
        { han: '然又當戒懼如繫辭傳所云也', viet: 'Nhưng lại phải răn sợ như lời Hệ từ đã nói.' },
        { han: '亡者，保其存者也', viet: 'Kẻ bị mất là kẻ tin mình còn mãi.' }] },
      { v: 'Hào năm làm bế tắc ngừng lại, còn hào này lật đổ hẳn. Về lý do, hai nguồn nói hai mặt. Tiểu tượng nói theo lẽ của thời: tắc tới cuối thì phải đổ, không kéo dài được. Chu Hi nói theo sức người: hào cứng ở chỗ cùng của bế tắc nên lật được nó. Cả hai đều cho thấy vì sao trước tắc mà sau vui.', can: [
        { han: '以陽剛居否極能傾時之否者也', viet: 'Dương cứng ở chỗ cùng của bế tắc, là người lật đổ được cái bế tắc của thời.' },
        { han: '否終則傾，何可長也', viet: 'Bế tắc tới cuối thì đổ, lâu dài sao được?' }] },
    ],
    nghia: {
      cotLoi: ['Bĩ là đóng kín, bế tắc.', 'Trái hẳn với Thái nên nói là phỉ nhân, nghĩa là không phải đạo người.', 'Lời đoán là không lợi cho đạo chính của quân tử.', 'Trên dưới không giao nhau.', 'Bậc đại nhân thì nên yên giữ trong bế tắc, rồi sau đạo mới hanh thông.'],
      tuong: ['Trời đất không giao nhau, đó là Bĩ.', 'Thu đức lại, không để lộ ra ngoài, để tránh cái hại của tiểu nhân; người ta không thể lấy bổng lộc, chức vị mà làm vinh cho mình.'],
      thoi: ['Vật không thể thông mãi.', 'Là quẻ của tháng bảy.', 'Bế tắc đã quá nửa, là lúc sắp qua được.', 'Bế tắc tới cuối thì đổ, lâu dài sao được?', 'Quân tử lúc yên không quên nguy.'],
      hao: ['Là hình tiểu nhân kéo cả loại mà tiến, nhưng cái xấu của hào đầu thì chưa thành hình.', 'Đổi thành quân tử.', 'Là hình tiểu nhân biết bao dung, vâng thuận quân tử.', 'Nói là không lẫn vào bầy tiểu nhân.', 'Tiểu nhân có chí hại người tốt mà chưa làm được.', 'Bế tắc đã quá nửa, là lúc sắp qua được.', 'Làm ngừng được cái bế tắc của thời, đó là việc của bậc đại nhân.', 'Lại phải răn sợ.', 'Là người lật đổ được cái bế tắc của thời.'],
    },
    goiY: 'Giữa lúc nói gì cũng không ai nghe, thử tách hai câu hỏi: mình có đang đúng không, và lúc này có phải lúc nói không? Câu đầu đúng mà câu sau chưa phải thì cứ giữ điều mình tin, chưa cần chứng tỏ với ai.',
  },
  13: { // Đồng Nhân
    viSao: {
      v: 'Mỗi phần lời quẻ có một lý do riêng. Hanh thông vì cùng người ở nơi rộng và xa, không có lòng riêng. Vượt được sông lớn vì quẻ có sức mạnh mà đi. Hợp với quân tử vì bên trong sáng, bên ngoài mạnh, hào hai trung chính mà có người ứng. Điều kiện nằm ở cuối: cái mà mọi người cùng theo phải hợp đạo quân tử thì mới lợi. Chu Hi nói thẳng, không thông được chí của thiên hạ thì chỉ là họp nhau vì tình riêng, sao mà hanh thông và vượt sông được.',
      can: [
        { han: '于野謂曠逺而无私也有亨道矣', viet: 'Nơi đồng nội là nói rộng và xa, không có lòng riêng, nên có đường hanh thông.' },
        { han: '以健而行故能涉川', viet: 'Lấy sức mạnh mà đi nên vượt sông được.' },
        { han: '必其所同合於君子之道乃為利也', viet: 'Điều cùng nhau phải hợp với đạo quân tử thì mới là lợi.' },
        { han: '通天下之志乃為大同不然則是私情之合而已何以致亨而利涉哉', viet: 'Thông được chí của thiên hạ mới là cùng nhau rộng lớn. Không thế thì chỉ là họp nhau vì tình riêng, sao mà hanh thông và lợi vượt sông được.' },
      ],
    },
    hao: [
      { v: 'Cửa là chỗ vừa bước ra khỏi nhà mình. Lúc mới bắt đầu cùng với người, hào này chưa có ai là chỗ riêng, phía trên lại không có hào nào ứng để ràng buộc. Ở nhiều quẻ, không có ứng là thiếu chỗ dựa; ở đây lại là lý do khỏi lỗi. Tiểu tượng hỏi: ra khỏi cửa mà cùng người thì còn ai chê lỗi được?', can: [
        { han: '同人之初未有私主以剛在下上无係應可以无咎', viet: 'Lúc đầu cùng với người, chưa có ai làm chủ riêng; cứng ở dưới, trên không có ứng ràng buộc, nên có thể không lỗi.' },
        { han: '出門同人，又誰咎也', viet: 'Ra khỏi cửa mà cùng người thì còn ai chê lỗi được?' }] },
      { v: 'Chính hào này làm nên tên quẻ: Thoán truyện khen nó mềm mà được ngôi, được chỗ giữa, ứng với Càn. Vậy mà lời hào lại chê là đáng tiếc. Xét cả quẻ thì sự ứng ấy khiến trên dưới cùng nhau; xét riêng hào thì nó chỉ ứng với một người ở trên, nên vướng tình riêng, không cùng được với tất cả. Chu Hi giải chữ “họ” trong lời hào là phe của mình.', can: [
        { han: '柔得位得中，而應乎乾，曰同人', viet: 'Hào mềm được ngôi, được chỗ giữa, mà ứng với Càn, nên gọi là Đồng Nhân.' },
        { han: '六二雖中且正然有應於上不能大同而係於私吝之道也', viet: 'Hào hai tuy ở giữa lại chính, nhưng có ứng ở trên, không cùng được rộng mà vướng vào chỗ riêng, đó là đường đáng tiếc.' }] },
      { v: 'Giấu quân trong bụi, trèo lên gò cao mà ngó, suốt ba năm vẫn không dám ra: tất cả là hình của một ý muốn trái lẽ. Hào này cứng, không ở giữa, trên không có ai ứng, nên muốn giành hào hai, mà hào hai không phải của nó. Nó sợ hào năm đánh. Tiểu tượng nói đối thủ là kẻ cứng, và việc này không làm được. Lời hào không ghi chữ xấu; nguồn cũng không nói rõ vì sao.', can: [
        { han: '剛而不中上无正應欲同於二而非其正懼九五之見攻', viet: 'Cứng mà không ở giữa, trên không có ai ứng, muốn cùng với hào hai mà không đúng lẽ, lại sợ hào năm đánh.' },
        { han: '伏戎于莽，敵剛也', viet: 'Phục binh trong bụi rậm là vì phải địch với kẻ cứng.' },
        { han: '言不能行', viet: 'Ý nói không làm được.' }] },
      { v: 'Đã lên được tường thành tức là không thiếu sức. Hào này cũng muốn giành hào hai như hào ba, nhưng nó cứng mà ở ngôi mềm, nên tự quay lại xét mình và thôi không đánh. Chu Hi nói rõ: dừng ở đây là vì theo nghĩa thì không nên, không phải vì đánh không nổi. Biết lấy điều nghĩa mà quyết, lúc khốn thì quay về với phép tắc, đó là sửa lỗi, nên được tốt.', can: [
        { han: '以剛居柔故有自反而不克攻之象', viet: 'Cứng mà ở ngôi mềm nên có hình tự quay lại xét mình mà không đánh.' },
        { han: '乗其墉矣則非其力之不足也特以義之弗克而不攻耳', viet: 'Đã lên tường thành thì không phải là thiếu sức, chỉ vì theo nghĩa không nên mà không đánh.' },
        { han: '占者如是則是能改過而得吉也', viet: 'Người bói được như thế là biết sửa lỗi mà được tốt.' }] },
      { v: 'Khóc trước là vì hai người đồng lòng bị hào ba và hào bốn chen vào giữa. Cười sau là vì lẽ phải đã chung thì không vật gì chia được. Nhưng đồng lòng thôi chưa đủ để gặp nhau: hào hai mềm yếu, hai hào chen giữa lại cứng mạnh, nên phải dùng sức lớn mới thắng nổi. Hệ từ lấy hào này để nói hai người đồng lòng thì sắc tới mức chặt đứt được kim loại.', can: [
        { han: '五剛中正二以柔中正相應於下同心者也而為三四所隔不得其同', viet: 'Hào năm cứng mà trung chính, hào hai mềm mà trung chính ứng ở dưới, là hai người đồng lòng, nhưng bị hào ba và hào bốn ngăn nên không cùng nhau được.' },
        { han: '義理所同物不得而間之', viet: 'Chỗ nghĩa lý đã chung thì không vật gì chen vào được.' },
        { han: '然六二柔弱而三四剛強故必用大師以勝之然後得相遇也', viet: 'Nhưng hào hai mềm yếu mà hào ba, hào bốn cứng mạnh, nên phải dùng quân lớn thắng họ rồi mới gặp nhau được.' },
        { han: '二人同心，其利斷金', viet: 'Hai người đồng lòng thì sắc tới mức chặt đứt được kim loại.' }] },
      { v: 'Ngoài thành và đồng nội nghe giống nhau, nhưng Chu Hi phân biệt: ngoài thành còn nằm trong đồng nội, chưa phải chỗ rộng xa, chỉ là nơi vắng không có ai để cùng. Vì thế hào này không được lời hanh thông như lời quẻ. Nó ở ngoài cùng, không có ai ứng, không ai cùng với mình, nhưng Chu Hi nói cũng có thể không hối. Tiểu tượng nói thêm một nỗi: chí chưa được thỏa.', can: [
        { han: '居外无應物莫與同然亦可以无悔', viet: 'Ở ngoài, không có ứng, không ai cùng với mình, nhưng cũng có thể không hối.' },
        { han: '郊在野之内未至於曠逺但荒僻无與同耳', viet: 'Ngoài thành còn ở trong đồng nội, chưa tới chỗ rộng xa, chỉ là nơi hoang vắng, không có ai để cùng.' },
        { han: '同人于郊，志未得也', viet: 'Cùng người nơi ngoài thành là chí chưa được thỏa.' }] },
    ],
    nghia: {
      cotLoi: ['Đồng Nhân là cùng với người.', 'Nơi đồng nội là nói rộng và xa, không có lòng riêng, nên có đường hanh thông.', 'Điều cùng nhau phải hợp với đạo quân tử thì mới là lợi.', 'Không thế thì chỉ là họp nhau vì tình riêng, sao mà hanh thông và lợi vượt sông được.'],
      tuong: ['Trời ở trên mà lửa bốc lên, tính của hai thứ giống nhau.', 'Xếp loại, phân biệt các vật là xét chỗ khác để tới chỗ cùng.'],
      thoi: ['Vật không thể bế tắc mãi.', 'Đồng Nhân là thân.', 'Trong thì văn vẻ sáng sủa mà ngoài thì cứng mạnh, hào hai trung chính mà có ứng.', 'Thông được chí của thiên hạ mới là cùng nhau rộng lớn.'],
      hao: ['Chỉ có một hào âm mà năm hào dương cùng hướng về.', 'Có ứng ở trên, không cùng được rộng mà vướng vào chỗ riêng.', 'Bị hào ba và hào bốn ngăn nên không cùng nhau được.', 'Sợ hào năm đánh.', 'Vì theo nghĩa không nên mà không đánh.', 'Phải dùng quân lớn thắng họ rồi mới gặp nhau được.', 'Lúc đầu cùng với người, chưa có ai làm chủ riêng.', 'Ở ngoài, không có ứng, không ai cùng với mình, nhưng cũng có thể không hối.'],
    },
    goiY: 'Nghĩ tới một người mình đang muốn cùng làm việc. Thử viết ra một điều hai bên giống nhau và một điều khác nhau. Nếu chưa viết được điều khác, có lẽ mình chưa hiểu người ấy đủ để nói là cùng.',
  },
  14: { // Đại Hữu
    viSao: {
      v: 'Lời quẻ rất ngắn và không kèm lời răn nào. Cái có lớn ở đây là do một hào mềm ngồi ngôi cao, giữ mức giữa, năm hào cứng đều ứng theo. Bên trong mạnh, bên ngoài sáng, lại ứng với trời mà làm đúng thời, nên có đường hanh thông. Tuy lời quẻ không ghi điều kiện, Chu Hi vẫn nói rõ khi giảng lời đoán: người bói có đức ấy thì mới rất tốt và hanh thông. Vậy lời lành thuộc về cách giữ, không thuộc về số nhiều.',
      can: [
        { han: '六五一隂居尊得中而五陽應之故為大有', viet: 'Hào năm là một hào âm ở ngôi tôn, được chỗ giữa, năm hào dương đều ứng, nên là Đại Hữu.' },
        { han: '其德剛健而文明，應乎天而時行，是以元亨', viet: 'Đức của quẻ cứng mạnh mà văn vẻ sáng sủa, ứng với trời mà làm đúng thời, cho nên rất hanh thông.' },
        { han: '占者有其德則大善而亨也', viet: 'Người bói có đức ấy thì rất tốt và hanh thông.' },
      ],
    },
    hao: [
      { v: 'Lời hào nói không lỗi tới hai lần, và hai lần khác nhau. Lần đầu nói về hiện tại: việc mới mở, ở dưới cùng, trên không có ứng ràng buộc, nên chưa dính tới điều hại nào, thì lấy đâu ra lỗi. Lần sau nói về cách giữ: phải ở trong lúc có nhiều như đang lúc gian khó thì mới tiếp tục không lỗi. Chưa phạm lỗi là nhờ chỗ đứng, giữ được lâu là nhờ lòng mình.', can: [
        { han: '然以陽居下上无係應而在事初未涉乎害者也何咎之有', viet: 'Nhưng dương ở dưới, trên không có ứng ràng buộc, lại ở lúc đầu việc, chưa dính tới điều hại, thì có lỗi gì.' },
        { han: '亦必艱以處之則无咎', viet: 'Cũng phải ở với lòng gian khó thì mới không lỗi.' },
        { han: '大有初九，无交害也', viet: 'Hào đầu của quẻ Đại Hữu là không dính đến điều hại.' }] },
      { v: 'Xe lớn thì chở được nhiều mà không gãy. Hào này cứng mà ở giữa, có hào năm ở trên tin và ứng, nên gánh nổi việc nặng. Tiểu tượng chỉ vào cách xếp: chất ở giữa xe thì không đổ hỏng. Chu Hi ghi một điều cho người bói: phải có đức ấy thì mới ứng lời này. Có xe lớn mới nói tới chở nhiều và đi xa.', can: [
        { han: '剛中在下得應乎上為大車以載之象', viet: 'Cứng mà ở giữa, ở dưới mà được người trên ứng, là hình xe lớn để chở.' },
        { han: '大車以載，積中不敗也', viet: 'Xe lớn để chở là chất ở giữa nên không hỏng.' },
        { han: '占者必有此德乃應其占也', viet: 'Người bói ắt phải có đức ấy thì mới ứng lời đoán.' }] },
      { v: 'Đứng trên cùng quẻ dưới là chỗ của bậc công hầu. Hào này cứng và đúng ngôi, trên có vị vua để lòng trống mà quý người hiền, nên nó đem cái mình có dâng lên trên. Lời hào chia đôi theo người. Tiểu nhân không có đức cứng và chính thì dù bói được hào này cũng không gánh nổi. Tiểu tượng còn nói mạnh hơn: tiểu nhân thì thành hại.', can: [
        { han: '九三居下之上公侯之象剛而得正上有六五之君虛中下賢', viet: 'Hào ba ở trên cùng quẻ dưới là hình bậc công hầu; cứng mà được chính, trên có vua là hào năm để lòng trống, hạ mình với người hiền.' },
        { han: '小人无剛正之徳則雖得此爻不能當也', viet: 'Tiểu nhân không có đức cứng và chính thì dù được hào này cũng không gánh nổi.' },
        { han: '公用亨于天子，小人害也', viet: 'Bậc công chầu dâng lễ lên thiên tử; tiểu nhân thì thành hại.' }] },
      { v: 'Trong lời hào có một chữ mà Chu Hi ghi là chưa rõ cả âm lẫn nghĩa. Ông dẫn Trình Tử, hiểu là dáng thịnh, và cho rằng theo lẽ thì có thể đúng. Hiểu như thế thì lời hào hợp với chỗ đứng: kẻ cứng ở sát vị vua mềm dễ bị ngờ là lấn át. Nhờ ở ngôi mềm, nó không đẩy cái thịnh của mình tới cùng nên không lỗi. Tiểu tượng khen là biết phân biệt sáng rõ.', can: [
        { han: '彭字音義未詳程傳曰盛貌理或當然', viet: 'Chữ bành chưa rõ âm và nghĩa; Trình truyện nói là dáng thịnh, theo lẽ thì có thể đúng.' },
        { han: '六五柔中之君九四以剛近之有僭逼之嫌', viet: 'Hào năm là vua mềm mà ở giữa, hào bốn cứng mà ở sát, có điều đáng ngờ là lấn ép.' },
        { han: '然以其處柔也故有不極其盛之象而得无咎', viet: 'Nhưng vì ở ngôi mềm nên có hình không đẩy cái thịnh tới cùng, và được không lỗi.' }] },
      { v: 'Lòng tin ở đây đi hai chiều: người trên để lòng trống mà đón hào hai, trên dưới liền theo về. Chu Hi nói lòng tin của một người đủ khơi dậy chí của mọi người. Còn chữ uy thêm vào vì hào này mềm. Đạo làm vua quý cứng, mềm quá thì việc bỏ bê, người ta coi thường mà không nể sợ. Vì vậy lời tốt là lời răn: có tin rồi vẫn cần thêm uy.', can: [
        { han: '虛己以應九二之賢而上下歸之', viet: 'Để lòng trống mà ứng với người hiền là hào hai, nên trên dưới đều theo về.' },
        { han: '一人之信足以𤼵上下之志也', viet: 'Lòng tin của một người đủ khơi dậy chí của trên dưới.' },
        { han: '然君道貴剛太柔則廢當以威濟之則吉', viet: 'Nhưng đạo làm vua quý ở cứng, mềm quá thì hỏng, nên lấy uy giúp vào thì tốt.' },
        { han: '太柔則人将易之而无畏備之心', viet: 'Mềm quá thì người ta sẽ coi thường mà không có lòng nể sợ, giữ gìn.' }] },
      { v: 'Ở nhiều quẻ, hào trên cùng là chỗ quá mức; ở đây lại được lời tốt trọn vẹn. Lý do là nó cứng, ở trên cao mà vẫn chịu theo hào năm ở dưới: đầy mà không tràn. Hệ từ giảng chữ giúp thành hai phần, trời giúp người biết thuận, người giúp người có lòng tin. Hào này còn thêm lòng chuộng người hiền. Được trời giúp vì thế có nguyên do ở cách sống của mình.', can: [
        { han: '以剛居上而能下從六五是能履信思順而尚賢也', viet: 'Cứng ở trên cùng mà chịu theo hào năm ở dưới, thế là biết giữ lòng tin, nghĩ tới điều thuận và chuộng người hiền.' },
        { han: '滿而不溢', viet: 'Đầy mà không tràn.' },
        { han: '天之所助者，順也。人之所助者，信也', viet: 'Trời giúp người biết thuận. Người giúp người có lòng tin.' }] },
    ],
    nghia: {
      cotLoi: ['Đại Hữu là cái có được lớn.', 'Hào năm là một hào âm ở ngôi tôn, được chỗ giữa, năm hào dương đều ứng, nên là Đại Hữu.', 'Đại Hữu là đông.', 'Càn thì mạnh, Ly thì sáng, ở ngôi tôn mà ứng với trời, nên có đường hanh thông; người bói có đức ấy thì rất tốt và hanh thông.'],
      tuong: ['Lửa ở trên trời, chiếu được rộng, là hình của Đại Hữu.', 'Cái có đã lớn mà không có cách coi sóc thì mầm hại nảy ra ở trong đó.', 'Mệnh trời chỉ có thiện mà không có ác, nên ngăn ác, nêu thiện là để thuận trời; quay lại xét ở mình cũng chỉ như thế mà thôi.'],
      thoi: ['Cùng được với người thì muôn vật ắt theo về.', 'Đại Hữu là đông.', 'Đầy mà không tràn.', 'Ở lúc đầu việc, chưa dính tới điều hại.', 'Cũng phải ở với lòng gian khó thì mới không lỗi.'],
      hao: ['Để lòng trống mà ứng với người hiền là hào hai, nên trên dưới đều theo về.', 'Mềm quá thì hỏng, nên lấy uy giúp vào thì tốt.', 'Cũng phải ở với lòng gian khó.', 'Cứng mà ở giữa, ở dưới mà được người trên ứng, là hình xe lớn để chở.', 'Nói là chầu và dâng lễ.', 'Có điều đáng ngờ là lấn ép.', 'Hình không đẩy cái thịnh tới cùng.', 'Cứng ở trên cùng mà chịu theo hào năm ở dưới, thế là biết giữ lòng tin, nghĩ tới điều thuận và chuộng người hiền.'],
    },
    goiY: 'Trong những điều mình đang có, điều nào có được là nhờ người khác tin mình? Thử nhớ tên một người trong số ấy và hỏi: từ khi có nhiều hơn, mình đối với họ còn như trước không?',
  },
  15: { // Khiêm
    viSao: {
      v: 'Khiêm mà hanh thông không phải vì được ai thương, mà vì hợp với lẽ chung. Thoán truyện kể bốn lần cùng một chuyện: trời, đất, quỷ thần và lòng người đều bớt ở chỗ đầy mà thêm cho chỗ khiêm. Kết quả trọn của quân tử, theo Chu Hi, là co lại trước rồi duỗi ra sau. Lời ấy đúng cho cả hai ngôi: người ở cao mà khiêm thì đức càng sáng, người ở thấp mà khiêm thì không ai hơn được. Cái gốc là có thật mà không nhận là mình có.',
      can: [
        { han: '謙者有而不居之義', viet: 'Khiêm có nghĩa là có mà không nhận là mình có.' },
        { han: '天道虧盈而益謙，地道變盈而流謙，鬼神害盈而福謙，人道惡盈而好謙', viet: 'Đạo trời bớt chỗ đầy, thêm cho chỗ khiêm; đạo đất làm đổ chỗ đầy, dồn về chỗ khiêm; quỷ thần hại kẻ đầy, ban phúc cho kẻ khiêm; đạo người ghét kẻ đầy, ưa kẻ khiêm.' },
        { han: '有終謂先屈而後伸也', viet: 'Có kết quả trọn là nói trước co lại mà sau duỗi ra.' },
        { han: '人能謙則其居尊者其徳愈光其居卑者人亦莫能過此君子所以有終也', viet: 'Người biết khiêm thì ở ngôi tôn đức càng sáng, ở chỗ thấp người ta cũng không vượt qua được; vì thế quân tử có kết quả trọn.' },
      ],
    },
    hao: [
      { v: 'Khiêm rồi lại khiêm là khiêm tột bậc: tính đã mềm mà chỗ đứng lại ở dưới cùng. Lấy điều ấy mà đi qua chỗ khó, đi đâu cũng qua được. Tiểu tượng nói về chỗ bên trong: lấy sự thấp mình mà tự chăn giữ mình, như người chăn trông bầy vật. Vượt sông ở đây tốt là nhờ khiêm, nguồn không nhắc gì tới sức mạnh.', can: [
        { han: '以柔處下謙之至也君子之行也', viet: 'Mềm mà ở dưới là khiêm tột bậc, đó là cách làm của quân tử.' },
        { han: '以此涉難何往不濟', viet: 'Lấy điều ấy mà qua chỗ khó thì đi đâu mà không qua được.' },
        { han: '謙謙君子，卑以自牧也', viet: 'Khiêm rồi lại khiêm, người quân tử lấy sự thấp mình mà tự chăn giữ mình.' }] },
      { v: 'Có tiếng là người khiêm thì dễ thành khoe khiêm. Hào này không rơi vào chỗ ấy vì nó mềm thuận, ở giữa và đúng ngôi, cho nên tiếng vang ra là tiếng của điều có thật. Tiểu tượng chỉ rõ nguồn của tiếng ấy: trong lòng đã có được điều đó. Chu Hi gọi hào này là vừa chính vừa tốt.', can: [
        { han: '柔順中正以謙有聞正而且吉者也', viet: 'Mềm thuận, trung chính, nhờ khiêm mà có tiếng, là vừa chính vừa tốt.' },
        { han: '鳴謙貞吉，中心得也', viet: 'Khiêm vang ra ngoài, giữ chính thì tốt, vì trong lòng đã có được điều ấy.' }] },
      { v: 'Hào cứng duy nhất của quẻ, đúng ngôi, đứng trên cùng quẻ dưới, trên dưới đều quy về. Lời quẻ nói quân tử có kết quả, và lời ấy hiện lại nguyên ở đây. Người không có công mà khiêm thì dễ; có công lao mà vẫn khiêm mới là điều khó hơn cả. Hệ từ tả người ấy: khó nhọc mà không khoe, có công mà không kể là ơn, đó là dày dặn tột bậc.', can: [
        { han: '卦唯一陽居下之上剛而得正上下所歸', viet: 'Cả quẻ chỉ có một hào dương, ở trên cùng quẻ dưới, cứng mà được chính, trên dưới đều quy về.' },
        { han: '有功勞而能謙尤人所難故有終而吉', viet: 'Có công lao mà biết khiêm là điều người ta càng khó làm, nên có kết quả và tốt.' },
        { han: '勞而不伐，有功而不德，厚之至也', viet: 'Khó nhọc mà không khoe, có công mà không kể là ơn, đó là dày dặn tột bậc.' }] },
      { v: 'Mềm, đúng ngôi, ở trên mà biết hạ mình, như thế đã không gì không lợi rồi. Sao còn thêm lời dặn phát huy sự khiêm? Vì hào này ngồi ngay trên hào ba, người có công nhất quẻ. Chu Hi hiểu lời dặn là để tỏ ra mình không dám tự yên. Tiểu tượng đỡ trước một lời chê: khiêm thêm như vậy không trái phép tắc, tức là không phải làm quá.', can: [
        { han: '柔而得正上而能下其占无不利矣', viet: 'Mềm mà được chính, ở trên mà biết hạ mình, lời đoán là không gì không lợi.' },
        { han: '然居九三之上故戒以更當𤼵揮其謙以示不敢自安之意也', viet: 'Nhưng ở trên hào ba, nên răn phải phát huy thêm sự khiêm để tỏ ý không dám tự yên.' },
        { han: '言不為過', viet: 'Ý nói không phải là quá.' }] },
      { v: 'Người ta theo hào này không phải vì của cải, mà vì ở ngôi cao vẫn khiêm. Người theo đã đông, vậy mà lời hào lại nói tới đánh dẹp. Chu Hi giải: nếu còn có kẻ chưa phục thì đánh là lợi, làm việc khác cũng không gì không lợi. Tiểu tượng giới hạn rõ đối tượng: đánh kẻ không chịu phục. Khiêm ở đây không có nghĩa là bỏ việc của người đứng đầu.', can: [
        { han: '以柔居尊在上而能謙者也故為不富而能以其鄰之象蓋從之者衆矣', viet: 'Mềm mà ở ngôi tôn, là người ở trên mà biết khiêm, nên có hình không giàu mà kéo được láng giềng, vì người theo đã đông.' },
        { han: '猶有未服者則利以征之而於他事亦无不利', viet: 'Nếu còn kẻ chưa phục thì lợi về việc đánh, mà với việc khác cũng không gì không lợi.' },
        { han: '利用侵伐，征不服也', viet: 'Lợi dùng để đánh là đánh kẻ không chịu phục.' }] },
      { v: 'Cũng là khiêm vang ra ngoài như hào hai, nhưng ở đây vang vì khiêm đã tới cùng. Được người ta theo nên có thể dùng quân; song tính mềm lại không có ngôi, nên chỉ đủ sửa trị ấp của mình. Tiểu tượng nói chí chưa được thỏa, Chu Hi nêu nguyên do là tài sức không đủ. Lời hào nói lợi mà không nói tốt: có việc làm được, nhưng trong một phạm vi nhỏ.', can: [
        { han: '謙極有聞人之所與故可用行師', viet: 'Khiêm tới cùng mà có tiếng, được người ta theo, nên có thể dùng quân.' },
        { han: '然以其質柔而无位故可以征己之邑國而已', viet: 'Nhưng vì chất mềm mà không có ngôi nên chỉ có thể đánh ấp nước của mình mà thôi.' },
        { han: '隂柔无位才力不足故其志未得而至於行師', viet: 'Âm mềm, không có ngôi, tài sức không đủ, nên chí chưa thỏa mà phải tới việc dùng quân.' }] },
    ],
    nghia: {
      cotLoi: ['Khiêm có nghĩa là có mà không nhận là mình có; dừng ở bên trong mà thuận ở bên ngoài, đó là ý của khiêm.', 'Có kết quả trọn là nói trước co lại mà sau duỗi ra.', 'Khiêm là cán của đức.', 'Khiêm là hạ mình mà tôn người, lại là chỗ người giữ lễ phải nắm lấy, không được để mất.'],
      tuong: ['Núi rất cao, đất rất thấp, mà núi chịu khuất, dừng ở dưới đất.', 'Lấy cái thấp mà chứa cái cao, đó là hình của khiêm.', 'Bớt chỗ nhiều, thêm chỗ ít là để cân cho hợp mỗi vật mà ban cho đều; bớt cao, đắp thấp để tới chỗ bằng, cũng là ý của khiêm.'],
      thoi: ['Có được lớn thì không nên để đầy.', 'Đạo trời bớt chỗ đầy mà thêm cho chỗ khiêm.', 'Đạo người ghét kẻ đầy mà ưa kẻ khiêm.', 'Người biết khiêm thì ở ngôi tôn đức càng sáng, ở chỗ thấp người ta cũng không vượt qua được.'],
      hao: ['Mềm mà ở dưới là khiêm tột bậc.', 'Lấy điều ấy mà qua chỗ khó thì đi đâu mà không qua được.', 'Nhờ khiêm mà có tiếng, là vừa chính vừa tốt.', 'Cả quẻ chỉ có một hào dương.', 'Có công lao mà biết khiêm là điều người ta càng khó làm.', 'Ở trên hào ba.', 'Ý không dám tự yên.', 'Nếu còn kẻ chưa phục thì lợi về việc đánh.', 'Tài sức không đủ.', 'Vừa đủ để trị ấp riêng của mình.'],
    },
    goiY: 'Khi được khen, thử để ý câu đầu tiên mình nói ra. Câu ấy là lời thật, hay là một cách để được khen thêm lần nữa? Có khi chỉ cần cảm ơn, rồi kể tên người đã cùng làm.',
  },
  16: { // Dự
    viSao: {
      v: 'Lời quẻ không nói tốt hay xấu, chỉ nói hợp với hai việc lớn: lập người đứng đầu và ra quân. Hai việc ấy đều cần lòng người, mà quẻ này đang có. Hào bốn là hào cứng duy nhất, trên dưới đều ứng, chí nó làm được. Dưới thuận, trên động, tức là thuận theo rồi mới động. Thoán truyện đem so với trời đất: thuận mà động nên bốn mùa không sai. Cái vui của lời quẻ là vui chung, Chu Hi dặn phân biệt với các hào, nơi phần lớn là vui riêng.',
      can: [
        { han: '豫和樂也人心和樂以應其上也', viet: 'Dự là hòa vui, lòng người hòa vui mà ứng theo người trên.' },
        { han: '九四一陽上下應之其志得行又以坤遇震為順以動', viet: 'Hào bốn là một hào dương, trên dưới đều ứng, chí làm được; lại là Khôn gặp Chấn, thành thuận mà động.' },
        { han: '天地以順動，故日月不過，而四時不忒', viet: 'Trời đất thuận mà động, nên mặt trời mặt trăng không sai đường, bốn mùa không lỗi hẹn.' },
        { han: '卦辭為衆樂之義爻辭除九四與卦同外皆為自樂所以有吉凶之異', viet: 'Lời quẻ có nghĩa là mọi người cùng vui; lời hào thì trừ hào bốn giống với quẻ, còn lại đều là vui riêng, vì thế có tốt có xấu khác nhau.' },
      ],
    },
    hao: [
      { v: 'Vui mà kêu lên thành tiếng là vui tới mức không chứa nổi. Hào này mềm, ở dưới, nhưng được hào bốn mạnh đỡ đầu, nên gặp thời liền đắc ý mà khoe. Cái xấu không phải ở chỗ được giúp, mà ở chỗ không kham nổi niềm vui ấy. Tiểu tượng nói chí đã cùng, và Chu Hi giảng cùng là đầy tới cực độ: mới ở hào đầu mà đã hết chỗ chứa.', can: [
        { han: '隂柔小人上有强援得時主事故不勝其豫而以自鳴凶之道也', viet: 'Âm mềm là tiểu nhân, trên có người mạnh đỡ, gặp thời nắm việc, nên không kham nổi niềm vui mà tự khoe ra, đó là đường xấu.' },
        { han: '初六鳴豫，志窮凶也', viet: 'Khoe niềm vui ở hào đầu là chí đã cùng nên xấu.' },
        { han: '窮謂滿極', viet: 'Cùng là nói đầy tới cực độ.' }] },
      { v: 'Vui dễ làm người ta chìm đắm, mà chìm rồi thì quay ra lo. Trên dưới đều đang chìm, riêng hào này ở giữa và đúng ngôi nên giữ được mình. Đá tả một lòng yên tĩnh, chắc chắn. Lòng yên thì nghĩ mới sáng, nên thấy được dấu hiệu rất nhỏ mà không phải đợi hết ngày. Hệ từ gọi đó là biết cơ: thấy cơ thì làm ngay, không chần chừ.', can: [
        { han: '豫雖主樂然易以溺人溺則反而憂矣', viet: 'Dự tuy chủ về vui nhưng dễ làm người ta chìm đắm, chìm đắm thì quay ra lo.' },
        { han: '其徳安靜而堅確故其思慮明審不俟終日而見凡事之幾微也', viet: 'Đức nó yên tĩnh mà chắc chắn nên suy nghĩ sáng rõ, không đợi hết ngày mà thấy được chỗ rất nhỏ của mọi việc.' },
        { han: '君子見幾而作，不俟終日', viet: 'Quân tử thấy cơ thì làm ngay, không đợi hết ngày.' }] },
      { v: 'Mắt ngước lên là hình của người vui theo mặt kẻ khác. Hào này ở ngay dưới hào bốn, chủ của quẻ, mà bản thân không ở giữa, không đúng ngôi, nên ngóng lên rồi chìm theo. Hai chữ hối trong lời hào khác nhau: hối trước là hối sớm để sửa, Chu Hi bảo phải mau. Hối sau là điều phải chịu khi đã để chậm. Lối ra vẫn còn, chỉ là không chờ mình lâu.', can: [
        { han: '盱上視也隂不中正而近於四四為卦主', viet: 'Hu là ngước nhìn lên; hào âm không trung chính mà ở gần hào bốn, hào bốn là chủ quẻ.' },
        { han: '故六三上視於四而下溺於豫宜有悔者也', viet: 'Nên hào ba ngước nhìn hào bốn mà chìm trong vui, đáng phải có hối.' },
        { han: '其占為事當速悔若悔之遲則必有悔也', viet: 'Lời đoán là việc nên mau hối; nếu hối chậm thì ắt có điều phải hối.' }] },
      { v: 'Vì có hào này nên quẻ mới thành quẻ vui, cho nên lời hào nói cái được rất lớn. Đây cũng là hào duy nhất mà niềm vui là vui chung, đúng nghĩa với lời quẻ. Lời dặn “chớ ngờ” là dặn chính hào này: hết lòng thành, không nghi ngờ thì bạn cùng loại mới họp lại. Chữ tả bạn bè tụ họp được Chu Hi giải hai nghĩa, vừa là tụ lại, vừa là mau.', can: [
        { han: '九四卦之所由以為豫者也', viet: 'Hào bốn là chỗ do đó mà quẻ thành Dự.' },
        { han: '然又當至誠不疑則朋類合而從之矣', viet: 'Nhưng lại phải hết lòng thành, không ngờ, thì bạn cùng loại mới họp mà theo.' },
        { han: '簪聚也又速也', viet: 'Trâm là tụ lại, cũng là mau.' },
        { han: '由豫，大有得；志大行也', viet: 'Mọi người nhờ mình mà vui, được nhiều, là chí được làm rộng khắp.' }] },
      { v: 'Một người mềm yếu ngồi ngôi cao, chìm trong vui, lại cưỡi lên hào bốn cứng mạnh. Lòng người đã theo hào bốn, không theo mình, nên thế rất nguy. Đó là điều lời hào ví với bệnh dai dẳng. Lâu mà không chết là nhờ còn giữ được chỗ giữa; Tiểu tượng nói đức giữa chưa mất. Lời hào không ghi tốt xấu; Chu Hi bảo cứ nhìn hình ảnh thì lời đoán đã nằm trong đó.', can: [
        { han: '當豫之時以柔居尊沈溺於豫又乗九四之剛衆不附而處勢危', viet: 'Lúc vui, mềm mà ở ngôi tôn, chìm đắm trong vui, lại cưỡi lên cái cứng của hào bốn, mọi người không theo mà ở thế nguy.' },
        { han: '然以其得中故又為恒不死之象', viet: 'Nhưng vì được chỗ giữa nên lại có hình lâu mà không chết.' },
        { han: '恆不死，中未亡也', viet: 'Lâu mà không chết là vì đức giữa chưa mất.' },
        { han: '即象而觀占在其中矣', viet: 'Cứ nhìn hình ảnh thì lời đoán đã ở trong đó.' }] },
      { v: 'Vui tới cùng thì mê, như người đi trong chỗ tối. Vậy mà hào này vẫn còn được chữ không lỗi, vì nó thuộc quẻ trên là sấm, vốn là động, nên việc đã thành rồi vẫn đổi được. Chỗ không lỗi là ở sự đổi ấy, không phải ở sự vui. Chu Hi nói lời hào cố ý mở rộng cửa cho người ta quay về điều thiện. Tiểu tượng thì nhắc mặt kia: cứ mê như thế, lâu dài sao được?', can: [
        { han: '以隂柔居豫極為昏冥於豫之象', viet: 'Âm mềm ở chỗ cùng của vui, là hình mê tối trong vui.' },
        { han: '以其動體故又為其事雖成而能有渝之象', viet: 'Vì thuộc quẻ động nên lại có hình việc tuy đã thành mà còn đổi được.' },
        { han: '戒占者如是則能補過而无咎所以廣遷善之門也', viet: 'Răn người bói như thế thì sửa được lỗi mà không lỗi, đó là để mở rộng cánh cửa về điều thiện.' },
        { han: '冥豫在上，何可長也', viet: 'Mê muội trong vui ở trên cùng, lâu dài sao được?' }] },
    ],
    nghia: {
      cotLoi: ['Dự là hòa vui, lòng người hòa vui mà ứng theo người trên.', 'Là thuận mà động, nên quẻ là Dự, và lời đoán là lợi về việc lập vua, dùng quân.', 'Lời quẻ có nghĩa là mọi người cùng vui; lời hào thì trừ hào bốn giống với quẻ, còn lại đều là vui riêng, vì thế có tốt có xấu khác nhau.'],
      tuong: ['Sấm ra khỏi đất vang dậy là hòa tới tột bậc; tiên vương làm nhạc, vừa bắt chước cái tiếng, vừa lấy cái nghĩa.', 'Tiên vương theo đó làm nhạc, tôn đức, dâng long trọng lên Thượng đế, phối với tổ tiên.'],
      thoi: ['Có được lớn mà biết khiêm thì ắt vui.', 'Trời đất thuận mà động, nên mặt trời mặt trăng không sai đường, bốn mùa không lỗi hẹn.', 'Khiêm thì nhẹ, còn Dự thì trễ nải.', 'Dự tuy chủ về vui nhưng dễ làm người ta chìm đắm, chìm đắm thì quay ra lo.', 'Cơ là chỗ động còn rất nhỏ.'],
      hao: ['Hào bốn là chỗ do đó mà quẻ thành Dự.', 'Hết lòng thành, không ngờ, thì bạn cùng loại mới họp mà theo.', 'Trên có người mạnh đỡ, gặp thời nắm việc, nên không kham nổi niềm vui mà tự khoe ra.', 'Ngước nhìn hào bốn mà chìm trong vui.', 'Cưỡi lên cái cứng của hào bốn, mọi người không theo mà ở thế nguy.', 'Việc tuy đã thành mà còn đổi được.', 'Riêng nó biết lấy trung chính mà tự giữ, vững như đá.', 'Không đợi hết ngày mà thấy được chỗ rất nhỏ của mọi việc.'],
    },
    goiY: 'Trong một cuộc vui sắp tới, thử để ý một lúc: mình đang vui cùng mọi người, hay vui vì được mọi người nhìn thấy? Chỉ cần nhận ra thôi, rồi hỏi thêm: sau cuộc vui, điều gì còn lại đáng nhớ?',
  },
};
