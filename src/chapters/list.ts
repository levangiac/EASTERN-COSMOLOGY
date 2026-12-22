import type { ChapterId } from './chapter';

/**
 * Danh sách chương: nguồn DUY NHẤT của mã, chữ Hán và tên ngắn.
 * Tệp này chỉ là dữ liệu (không kéo theo Three.js hay mã chương) để thanh điều hướng
 * dựng ngay được, còn mã từng chương thì tải lười khi mở.
 */
export interface ChapterInfo { id: ChapterId; title: string; /** vạch ngăn nhóm đặt TRƯỚC chương này */ group?: boolean; /** tên nhóm bắt đầu từ chương này, dùng trong mục lục trên điện thoại */ section?: string }

export const CHAPTER_LIST: readonly ChapterInfo[] = [
  // Tạm thời đưa Lịch lên đầu (cũng là chương mở mặc định). Muốn trả về chỗ cũ: chuyển dòng này xuống trước 'tuvi',
  // bỏ `group` ở 'taiji'.
  { id: 'almanac', title: 'Lịch', section: 'Tra cứu' },
  { id: 'taiji', title: 'Thái cực', group: true, section: 'Kinh Dịch' },
  { id: 'genesis', title: 'Sinh thành' },
  { id: 'bagua', title: 'Bát quái' },
  { id: 'wuxing', title: 'Ngũ hành' },
  { id: 'hexagrams', title: '64 quẻ' },
  { id: 'transformations', title: 'Biến đổi' },
  { id: 'divination', title: 'Lập & giải quẻ' },
  { id: 'mindset', title: 'Tâm pháp' },
  { id: 'ganzhi', title: 'Can Chi', group: true, section: 'Lịch pháp' },
  { id: 'relations', title: 'Quan hệ' },
  { id: 'officers', title: 'Kiến Trừ' },
  { id: 'solar-terms', title: 'Tiết khí' },
  { id: 'tuvi', title: 'Tử Vi', group: true, section: 'Lá số' },
];

export const chapterInfo = (id: ChapterId): ChapterInfo => CHAPTER_LIST.find((c) => c.id === id)!;
