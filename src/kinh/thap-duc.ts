// Thập Dực và lời luận cho từng quẻ. Nguyên văn ở ./thap-duc-han.ts (sinh tự động); tiếng Việt ở đây do ứng dụng soạn.
// NGUỒN: có Chu Hi 《周易本義》 thì theo Chu Hi; Chu Hi không nói thì theo Thập Dực. Không dùng chú giải nào khác.
// Quy tắc viết và cách kiểm: docs/thap-duc/QUY-TAC.md. Đủ 64 quẻ; scripts/export-android.ts xuất phần luận sang hai ứng dụng (thap-duc.json).
import { DUC_HAN, type DucHan } from './thap-duc-han';
import { DUC_03_16 } from './thap-duc-03-16';
import { DUC_17_32 } from './thap-duc-17-32';
import { DUC_33_46 } from './thap-duc-33-46';
import { DUC_49_64 } from './thap-duc-49-64';

/** Một đoạn luận. `can`: câu chữ Hán làm căn cứ, phải có thật trong lời Kinh, Thập Dực hoặc chú Chu Hi của quẻ ấy; hiện ra ở mục “Căn cứ”, nghĩa tiếng Việt ở `nghia` trong ./luan-sau.ts. */
export interface DoanLuan { v: string; can: string[] }
/** cotLoi: quẻ nói điều gì · tuong: hình tượng hai quái · thoi: vào lúc nào, trước sau ra sao · hao: sáu hào đi qua quẻ thế nào */
export interface Luan { cotLoi: DoanLuan; tuong: DoanLuan; thoi: DoanLuan; hao: DoanLuan }
/** Bản dịch: từng trường ứng với trường cùng tên của DucHan. */
export interface DucViet { thoan: string; tieu: string[]; dung?: string; tuQuai: string; tapQuai: string; heTu?: string[]; vanNgon?: string[]; luan: Luan }

/** Bốn quẻ mẫu; các quẻ khác nằm ở thap-duc-<từ>-<tới>.ts. */
const MAU: Record<number, DucViet> = {
  1: { // Càn
    thoan: 'Lớn thay đức nguyên của Càn: muôn vật nhờ đó mà bắt đầu, và đức ấy bao trùm đạo trời. Mây đi, mưa xuống, muôn loài thành hình. Thấy rõ lẽ hết rồi lại bắt đầu thì biết sáu ngôi hào đều thành theo thời; theo thời mà cưỡi sáu rồng để đi cùng đạo trời. Đạo Càn biến hóa, muôn vật đều được đúng tính và mệnh của mình, giữ trọn khí thái hòa: đó là lợi và trinh. Đứng cao hơn muôn vật, muôn nước đều yên.',
    tieu: [
      '“Rồng còn ẩn, chớ dùng”: khí dương còn ở dưới.',
      '“Rồng hiện ở ruộng”: đức đã ban ra rộng khắp.',
      '“Suốt ngày hăng hái”: làm đi làm lại, luôn noi theo đạo.',
      '“Hoặc nhảy lên, hoặc còn ở vực”: tiến lên cũng không lỗi (Chu Hi: có thể tiến, nhưng không nhất thiết phải tiến).',
      '“Rồng bay trên trời”: bậc đại nhân dấy lên.',
      '“Rồng lên quá cao, có hối”: đã đầy thì không giữ lâu được.',
    ],
    dung: 'Dụng cửu: đức của trời không thể đứng làm đầu (Chu Hi: dương cứng không nên giành đứng trước muôn vật).',
    tuQuai: 'Có trời đất, rồi muôn vật mới sinh.',
    tapQuai: 'Càn thì cứng, Khôn thì mềm.',
    heTu: ['“Rồng lên quá cao, có hối.” Thầy nói: Quý mà không có ngôi, cao mà không có dân, người hiền ở dưới mà không giúp, cho nên hễ động là có hối.'],
    vanNgon: [
      'Nguyên là đứng đầu các điều thiện, hanh là nơi những điều đẹp tụ hội, lợi là sự hài hòa của điều nghĩa, trinh là thân cốt của mọi việc. Quân tử lấy nhân làm gốc thì đủ để đứng trên người; làm cho điều đẹp tụ hội thì đủ để hợp lễ; làm lợi cho vật thì đủ để hòa với nghĩa; chính và bền thì đủ để làm cốt cho việc. Quân tử làm được bốn đức ấy, nên nói: Càn, nguyên hanh lợi trinh.',
      'Hào đầu nói “Rồng còn ẩn, chớ dùng” là sao? Thầy nói: Đó là người có đức rồng mà ở ẩn. Không đổi điều mình giữ để theo đời, không cầu thành danh; lánh đời mà không buồn, chẳng được ai cho là phải cũng không buồn. Vui thì làm, lo thì tránh, vững đến mức không lay chuyển được: đó là rồng ẩn.',
      'Hào hai nói “Rồng hiện ở ruộng, lợi gặp bậc đại nhân” là sao? Thầy nói: Đó là người có đức rồng mà ở đúng chỗ chính giữa. Lời thường cũng giữ tín, việc thường cũng cẩn trọng; ngăn điều tà, giữ lòng thành; giúp đời mà không khoe công, đức rộng mà cảm hóa được người. Kinh nói như thế là nói cái đức của bậc làm vua.',
      'Hào ba nói “Quân tử suốt ngày hăng hái, tối vẫn lo răn mình; nguy nhưng không lỗi” là sao? Thầy nói: Quân tử tiến đức, sửa nghiệp. Trung tín là để tiến đức; sửa lời nói, lập lòng thành là để giữ nghiệp. Biết chỗ phải tới thì tới, nên có thể cùng bàn việc còn manh nha; biết chỗ phải trọn thì làm cho trọn, nên có thể cùng giữ điều nghĩa. Vì thế ở ngôi trên không kiêu, ở ngôi dưới không lo; cứ hăng hái, tùy thời mà răn mình, dù nguy cũng không lỗi.',
      'Hào bốn nói “Hoặc nhảy lên, hoặc còn ở vực; không lỗi” là sao? Thầy nói: Lên xuống không cố định, không phải để làm điều tà; tiến lui không nhất định, không phải để lìa bỏ mọi người. Quân tử tiến đức, sửa nghiệp là muốn cho kịp thời, nên không lỗi.',
      'Hào năm nói “Rồng bay trên trời, lợi gặp bậc đại nhân” là sao? Thầy nói: Cùng tiếng thì ứng nhau, cùng khí thì tìm nhau; nước chảy tới chỗ ướt, lửa bén tới chỗ khô; mây theo rồng, gió theo hổ; bậc thánh dấy lên thì muôn người đều trông vào. Vật gốc ở trời thì gần với trên, vật gốc ở đất thì gần với dưới: loài nào theo loài nấy.',
      'Hào trên cùng nói “Rồng lên quá cao, có hối” là sao? Thầy nói: Quý mà không có ngôi, cao mà không có dân, người hiền ở dưới mà không giúp, cho nên hễ động là có hối.',
    ],
    luan: {
      cotLoi: { v: 'Càn là sức mạnh của trời: sáu hào đều dương, thuần và mạnh tới tột bậc. Lời quẻ nói rất hanh thông, nhưng kèm một điều kiện: phải chính và bền thì mới giữ được tới cuối.', can: ['陽之純而健之至也', '必利在正固然後可以保其終也'] },
      tuong: { v: 'Trên dưới đều là trời. Trời chỉ có một, nhưng mỗi ngày đi hết một vòng, hôm sau lại đi một vòng nữa; không thật mạnh thì không làm nổi. Người học theo đó: đừng để lòng ham muốn làm hại sức mạnh của mình, thì tự mạnh lên mà không nghỉ.', can: ['天一而已', '一日一周而明日又一周', '不以人欲害其天德之剛則自彊而不息矣'] },
      thoi: { v: 'Bốn đức nối nhau như một mùa cây: nguyên là lúc mới sinh, hanh là lúc lớn và tươi tốt, lợi là lúc sắp kết hạt, trinh là lúc hạt đã chắc. Hạt chắc rồi lại gieo được và mọc lên, nên hết vòng này là đầu vòng sau.', can: ['元者物之始生亨者物之暢茂利則向於實也貞則實之成也', '可復種而生矣'] },
      hao: { v: 'Sáu hào là sáu chỗ đứng của cùng một con rồng. Hào một còn ẩn, hào hai đã hiện, hào ba ở chỗ nguy nên phải lo răn mình. Hào bốn tiến lui chưa định, hào năm ở ngôi tôn quý mà vẫn trung chính, hào sáu lên quá mức nên có hối. Khi cả sáu hào cùng biến, cứng mà biết mềm thì tốt.', can: ['重剛不中居下之上乃危地也', '進退未定之時也', '剛健中正以居尊位', '陽極於上動必有悔', '剛而能柔吉之道也'] },
    },
  },
  2: { // Khôn
    thoan: 'Tột bậc thay đức nguyên của Khôn: muôn vật nhờ đó mà sinh ra, và đức ấy thuận theo để vâng đạo trời. Khôn dày, chở muôn vật; đức của Khôn sánh với cái không bờ bến. Bao dung, rộng, sáng, lớn, muôn loài đều hanh thông. Ngựa cái cùng loài với đất, đi trên đất không biết đâu là cùng; mềm, thuận, lợi và chính. Quân tử có chỗ đi: đi trước thì lạc, mất đường; đi sau thì thuận, được lẽ thường. “Tây nam thì được bạn” là đi cùng đồng loại; “đông bắc thì mất bạn”, nhưng rốt cuộc có phúc mừng. Yên và chính mà tốt là ứng với đất không bờ bến.',
    tieu: [
      '“Giẫm phải sương”: khí âm bắt đầu đọng lại. Cứ theo đà ấy thì tới lúc băng dày. (Chu Hi theo sách Ngụy chí, bỏ hai chữ “băng dày” ở câu đầu.)',
      'Hào hai động thì thẳng mà vuông. “Không tập mà không gì không lợi”: đạo đất sáng tỏ.',
      '“Ngậm chứa vẻ đẹp, có thể giữ chính”: đợi đúng thời mới phát ra. “Có lúc theo việc vua”: trí sáng và rộng.',
      '“Thắt miệng túi: không lỗi”: cẩn thận thì không hại.',
      '“Xiêm vàng: rất tốt”: vẻ đẹp chứa ở bên trong (Chu Hi: rồi hiện ra ngoài).',
      '“Rồng đánh nhau ngoài đồng”: đường đã cùng.',
    ],
    dung: 'Dụng lục, “giữ chính lâu dài”: để có kết cục lớn (Chu Hi: đầu là âm, sau thành dương, nên gọi là lớn).',
    tuQuai: 'Có trời đất, rồi muôn vật mới sinh.',
    tapQuai: 'Càn thì cứng, Khôn thì mềm.',
    vanNgon: [
      'Khôn rất mềm mà khi động thì cứng, rất tĩnh mà đức thì vuông. Đi sau thì được, chủ về lợi, và có lẽ thường (Chu Hi dẫn Trình Tử: dưới chữ “chủ” sót chữ “lợi”); bao chứa muôn vật mà sức hóa sinh rạng rỡ. Đạo Khôn là thuận chăng: vâng theo trời mà đi đúng thời.',
      'Nhà chứa điều thiện ắt có phúc thừa, nhà chứa điều chẳng thiện ắt có họa thừa. Bề tôi giết vua, con giết cha, không phải chuyện một sớm một chiều; nó đến dần dần, chỉ vì không sớm phân biệt. Kinh nói “Giẫm phải sương, băng dày sắp đến” là nói phải cẩn thận từ lúc còn nhỏ (Chu Hi đọc chữ “thuận” ở đây là “thận”).',
      'Thẳng là nói sự chính, vuông là nói điều nghĩa. Quân tử lấy kính để giữ trong lòng cho thẳng, lấy nghĩa để làm bên ngoài cho vuông; kính và nghĩa đã lập thì đức không lẻ loi. “Thẳng, vuông, lớn; không tập mà không gì không lợi” là vì không còn ngờ điều mình làm.',
      'Âm dù có vẻ đẹp cũng ngậm lại để theo việc vua, không dám nhận là mình làm nên. Đó là đạo của đất, đạo của vợ, đạo của bề tôi. Đạo đất không nhận phần thành, mà thay trời làm cho trọn.',
      'Trời đất biến hóa thì cây cỏ tốt tươi; trời đất đóng lại thì người hiền ở ẩn. Kinh nói “Thắt miệng túi: không lỗi, không khen” là nói phải cẩn thận.',
      'Quân tử có đức trung ở trong mà thông suốt lẽ phải; ngôi tuy tôn mà vẫn giữ mình ở phần dưới. Vẻ đẹp ở bên trong, tỏa ra tay chân, hiện thành sự nghiệp: đó là đẹp tột bậc.',
      'Âm ngang sức với dương thì ắt đánh nhau. Vì e người ta tưởng không còn dương nên gọi là rồng; vì vẫn chưa lìa loài âm nên gọi là máu. Đen vàng là màu trời đất lẫn vào nhau: trời đen, đất vàng.',
    ],
    luan: {
      cotLoi: { v: 'Khôn là sức thuận của đất: mềm mà không yếu. Ngựa cái thuận theo nhưng vẫn đi khỏe, nên cái chính của Khôn là vừa thuận vừa mạnh. Gặp quẻ này thì nên đi sau, đừng giành đi trước; yên lòng giữ điều chính thì tốt.', can: ['牝馬順而健行者', '以順健為正', '大抵能安於正則吉也'] },
      tuong: { v: 'Trên dưới đều là đất. Thế đất thuận, chỗ cao chỗ thấp nối nhau không dứt; vì rất thuận và rất dày nên không gì không chở được. Đức của người cũng vậy: có dày mới đỡ được người khác và việc nặng.', can: ['高下相因之无窮', '至順極厚而无所不載也'] },
      thoi: { v: 'Càn cho muôn vật cái khí để bắt đầu, Khôn cho muôn vật cái hình để sinh ra: trời mở ra trước, đất vâng theo sau. Vì thế việc của Khôn là làm cho trọn, không phải khởi xướng. Đi đông bắc tuy mất bạn, quay lại tây nam thì rốt cuộc vẫn có phúc.', can: ['始者氣之始生者形之始', '順承天施地之道也', '反之西南則終有慶矣'] },
      hao: { v: 'Hào một thấy sương thì biết băng sắp tới, phải lo từ lúc còn nhỏ. Hào hai mềm thuận, trung chính, được trọn đạo Khôn. Hào ba giấu vẻ đẹp chờ thời, hào bốn kín đáo để khỏi lỗi, hào năm ở ngôi cao mà giữ đức trung thuận nên rất tốt. Hào sáu âm thịnh tới mức tranh với dương, hai bên cùng bị thương. Cả sáu hào cùng biến thì mềm hóa thành bền.', can: ['其端甚微而其勢必盛', '又得坤道之純者', '謹密如是則无咎', '以陰居尊中順之德充諸內而見於外', '至與陽爭兩敗俱傷', '變而為陽則能永貞矣'] },
    },
  },
  47: { // Khốn
    thoan: 'Khốn là cái cứng bị che lấp. Ở chỗ hiểm mà vẫn vui, thân khốn mà không mất chỗ của mình nên vẫn hanh thông: chỉ quân tử mới được thế chăng? “Giữ chính, bậc đại nhân thì tốt” là vì cứng mà ở giữa. “Có nói cũng không được tin” là vì chuộng lời nói thì càng cùng đường.',
    tieu: [
      '“Vào hang tối”: tối tăm, không sáng.',
      '“Khốn trong rượu thịt”: ở giữa nên có phúc mừng.',
      '“Tựa vào cây gai”: vì cưỡi lên hào cứng. “Vào nhà không thấy vợ”: điềm chẳng lành.',
      '“Đến chậm chạp”: chí hướng xuống dưới. Ngôi tuy không đáng, nhưng có người cùng với mình.',
      '“Bị cắt mũi chặt chân”: chí chưa được thỏa. “Dần dần có vui”: vì ở giữa mà thẳng. “Lợi dùng việc tế lễ”: được nhận phúc.',
      '“Khốn trong dây sắn”: vì ở chỗ chưa đáng. “Động thì hối” mà biết hối: đi thì tốt.',
    ],
    tuQuai: 'Lên mãi không thôi thì ắt khốn, nên tiếp theo là quẻ Khốn.',
    tapQuai: 'Tỉnh thì thông, còn Khốn thì gặp nhau (Chu Hi: cứng và mềm gặp nhau, mà cái cứng bị che).',
    heTu: [
      'Kinh nói “Khốn ở đá, tựa vào cây gai; vào nhà không thấy vợ: xấu.” Thầy nói: Không phải chỗ đáng khốn mà lại chịu khốn thì danh ắt nhục; không phải chỗ đáng tựa mà lại tựa vào thì thân ắt nguy. Đã nhục lại nguy, ngày chết sắp tới, còn thấy vợ sao được?',
      'Khốn là chỗ để phân biệt đức (Chu Hi: để tự nghiệm sức mình); cùng mà vẫn thông; nhờ đó mà ít oán.',
    ],
    luan: {
      cotLoi: { v: 'Khốn là cùng mà không tự vươn lên được: cái cứng bị cái mềm che lấp. Nhưng thân khốn chưa phải là đạo khốn. Ở chỗ hiểm mà lòng vẫn vui thì đạo vẫn hanh thông. Điều đó cần người giữ chính và có đức lớn; người không chính thì không gánh nổi.', can: ['困者窮而不能自振之義', '處險而說是身雖困而道則亨也', '不正之小人不能當也'] },
      tuong: { v: 'Dưới là nước, trên là đầm. Nước rỉ hết xuống dưới thì đầm cạn, nên gọi là đầm không có nước. Khảm là hãm, Đoài là vui: bên dưới vướng hiểm, bên trên vẫn giữ được niềm vui. Quân tử lúc ấy dám đem cả tính mệnh ra để làm trọn chí mình.', can: ['水下漏則澤上枯', '坎，陷也', '兌，說也', '致命猶言授命'] },
      thoi: { v: 'Quẻ Khốn đứng sau quẻ Thăng: lên mãi không dừng thì có ngày kiệt sức. Lúc khốn nên lặng lẽ giữ mình; càng nói nhiều càng bí, vì nói cũng không ai tin.', can: ['升而不已，必困', '當務晦默不可尚口益取困窮'] },
      hao: { v: 'Cả quẻ là chuyện hào cứng bị hào mềm che. Hào hai và hào năm cứng mà ở giữa nên còn lối ra, chỉ cần lòng thành và đợi cho đủ lâu. Hào ba mềm, không trung không chính nên xấu. Hào một chìm ở đáy, hào bốn tới chậm mà có kết quả vì tà không thắng được chính. Hào sáu khốn đến cùng thì sắp đổi: biết hối mà đi thì tốt.', can: ['九二為二陰所揜四五為上六所揜', '剛中而說體故能遲久而有說也', '陰柔而不中正', '邪不勝正', '物窮則變'] },
    },
  },
  48: { // Tỉnh
    thoan: 'Cho gỗ xuống nước mà đưa nước lên là giếng. Giếng nuôi người mà không bao giờ cạn. “Đổi ấp mà không đổi giếng” là vì cứng mà ở giữa. “Kéo nước gần tới nơi mà chưa hết dây” là chưa nên công. “Làm vỡ bình”, vì thế mà xấu.',
    tieu: [
      '“Giếng bùn không ăn được”: vì ở dưới thấp. “Giếng cũ không có chim đến”: bị thời bỏ.',
      '“Nước ở khe đáy giếng chỉ rót xuống cho cá nhỏ”: không có ai ứng với mình.',
      '“Giếng đã vét mà không ai uống”: người qua đường đều xót. Cầu được vua sáng: để nhận phúc.',
      '“Xây thành giếng: không lỗi”: sửa sang lại giếng.',
      '“Nước suối lạnh được uống”: vì ở ngôi trung chính.',
      '“Rất tốt” ở hào trên cùng: thành tựu lớn.',
    ],
    tuQuai: 'Khốn ở trên thì ắt quay xuống dưới, nên tiếp theo là quẻ Tỉnh.',
    tapQuai: 'Tỉnh thì thông, còn Khốn thì gặp nhau (Chu Hi: cứng và mềm gặp nhau, mà cái cứng bị che).',
    heTu: ['Tỉnh là đất của đức; ở yên một chỗ mà vẫn đưa ơn tới người (Chu Hi: không động mà giúp được vật); để phân biệt điều nghĩa.'],
    luan: {
      cotLoi: { v: 'Giếng ở yên một chỗ: làng có dời, giếng vẫn vậy, không mất cũng không thêm, ai qua lại cũng dùng được. Nhưng giếng chỉ có ích khi nước lên tới nơi. Kéo gần tới mà vỡ bình thì hỏng cả, nên việc đã quen vẫn phải kính cẩn cho tới lúc xong.', can: ['往者來者皆井其井也', '其占為事仍舊无得喪而又當敬勉不可幾成而敗也'] },
      tuong: { v: 'Dưới là gỗ, trên là nước: gỗ đi vào dưới nước mà đưa nước lên. Nhựa thấm từ gốc lên ngọn cây cũng là hình của giếng. Người trên theo đó mà nuôi dân, lại khuyên dân nuôi giúp lẫn nhau.', can: ['以巽木入乎坎水之下而上出其水', '津潤上行井之象也', '以君養民勸相者使民相養'] },
      thoi: { v: 'Quẻ Tỉnh đứng sau quẻ Khốn: bí ở trên thì quay xuống dưới, tìm lại nguồn. Khốn là đầm cạn nước, Tỉnh là nước được đưa lên dùng. Việc nuôi dân và khuyên dân nuôi giúp nhau đều lấy ý từ cái giếng nuôi người.', can: ['困乎上者，必反下', '木上有水', '皆取井養之意'] },
      hao: { v: 'Giếng lấy hào cứng làm mạch nước, lấy việc nước lên được làm công. Hào một không có mạch nên chỉ là bùn. Hào hai có mạch mà nước không lên. Hào ba nước đã sạch mà chưa ai dùng, người qua đường xót giùm. Hào bốn lo sửa thành giếng nên không lỗi. Hào năm nước trong, giúp được người. Hào sáu miệng giếng không đậy, nguồn không cạn, nên có lòng tin thì rất tốt.', can: ['井以陽剛為泉上出為功', '井不泉而泥', '功不上行', '行道之人皆以為惻也', '但能脩治而无及物之功', '功及於物', '其出有源而不窮也'] },
    },
  },
};

export const DUC_VIET: Record<number, DucViet> = { ...MAU, ...DUC_03_16, ...DUC_17_32, ...DUC_33_46, ...DUC_49_64 };

export const thapDucOf = (num: number): { han: DucHan; viet?: DucViet } => ({ han: DUC_HAN[num - 1], viet: DUC_VIET[num] });
