import type { ChapterId } from './chapter';

/**
 * Danh sách chương: nguồn DUY NHẤT của mã, chữ Hán và tên ngắn.
 * Tệp này chỉ là dữ liệu (không kéo theo Three.js hay mã chương) để thanh điều hướng
 * dựng ngay được, còn mã từng chương thì tải lười khi mở.
 */
export interface ChapterInfo { id: ChapterId; han: string; title: string; /** vạch ngăn nhóm đặt TRƯỚC chương này */ group?: boolean; /** tên nhóm bắt đầu từ chương này, dùng trong mục lục trên điện thoại */ section?: string }

export const CHAPTER_LIST: readonly ChapterInfo[] = [
  // Tạm thời đưa Lịch lên đầu (cũng là chương mở mặc định). Muốn trả về chỗ cũ: chuyển dòng này xuống trước 'tuvi',
  // bỏ `group` ở 'taiji'.
  { id: 'almanac', han: '曆', title: 'Lịch', section: 'Tra cứu' },
  { id: 'taiji', han: '太極', title: 'Thái cực', group: true, section: 'Kinh Dịch' },
  { id: 'genesis', han: '生成', title: 'Sinh thành' },
  { id: 'bagua', han: '八卦', title: 'Bát quái' },
  { id: 'wuxing', han: '五行', title: 'Ngũ hành' },
  { id: 'hexagrams', han: '六十四卦', title: '64 quẻ' },
  { id: 'transformations', han: '變化', title: 'Biến đổi' },
  { id: 'divination', han: '占', title: 'Lập & giải quẻ' },
  { id: 'mindset', han: '心法', title: 'Tâm pháp' },
  { id: 'ganzhi', han: '干支', title: 'Can Chi', group: true, section: 'Lịch pháp' },
  { id: 'relations', han: '關係', title: 'Quan hệ' },
  { id: 'officers', han: '建除', title: 'Kiến Trừ' },
  { id: 'solar-terms', han: '節氣', title: 'Tiết khí' },
  { id: 'tuvi', han: '紫微', title: 'Tử Vi', group: true, section: 'Lá số' },
];

export const chapterInfo = (id: ChapterId): ChapterInfo => CHAPTER_LIST.find((c) => c.id === id)!;
