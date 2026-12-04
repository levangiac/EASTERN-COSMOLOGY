import * as THREE from 'three';
import type { Stage } from '../core/stage';
import type { Vec3 } from '../core/util';
import type { Lines } from '../logic';
import { el } from '../ui';
import { chapterInfo } from './list';

export type ChapterId = 'taiji' | 'genesis' | 'bagua' | 'wuxing' | 'hexagrams' | 'transformations' | 'divination' | 'mindset' | 'ganzhi' | 'relations' | 'officers' | 'solar-terms' | 'almanac' | 'tuvi';

/** Ngày đang xem (ngày dân sự giờ Việt Nam), dùng chung cho các chương lịch pháp. */
export interface DateSel { y: number; m: number; d: number; h: number }

export interface ChapterMeta {
  id: ChapterId;
  han: string;
  title: string;
  heading: string;
  cam: { pos: Vec3; target?: Vec3 };
}

// Trạng thái dùng chung giữa các chương.
export interface App {
  date: DateSel;
  /** Đặt true rồi goto('divination'): chương Lập quẻ tự gieo 6 lần bằng 3 đồng xu (kết quả ngẫu nhiên, ngày chỉ ghi vào câu hỏi). */
  castRequest: boolean;
  lines: Lines;
  moving: number[];
  goto(id: ChapterId): void;
  /** Chọn một quẻ để xem ở chương Biến đổi (có thể kèm hào động). */
  openHex(lines: Lines, moving?: number[]): void;
}

export abstract class Chapter {
  root = new THREE.Group();
  panel: HTMLElement;
  age = 0;
  active = false;

  meta: ChapterMeta;

  /** han/title lấy từ CHAPTER_LIST (một nguồn duy nhất), chương chỉ khai báo id, heading, cam. */
  constructor(public stage: Stage, public app: App, m: Omit<ChapterMeta, 'han' | 'title'>) {
    const info = chapterInfo(m.id);
    const meta: ChapterMeta = { ...m, han: info.han, title: info.title };
    this.meta = meta;
    this.root.visible = false;
    this.panel = el('section', 'panel-body');
    this.panel.hidden = true;
    this.panel.innerHTML = `<h2><span class="han">${meta.han}</span>${meta.heading}</h2>`;
  }

  enter(): void {
    this.active = true;
    this.age = 0;
    this.root.visible = true;
    this.panel.hidden = false;
    this.panel.scrollTop = 0;
    this.stage.flyTo(this.meta.cam.pos, this.meta.cam.target ?? [0, 0, 0], 1.6);
    this.onEnter();
  }
  exit(): void {
    this.active = false;
    this.root.visible = false;
    this.panel.hidden = true;
    this.onExit();
  }
  /** Tham số ?x=y trên URL (dùng để mở thẳng một trạng thái). */
  query(_q: URLSearchParams): void {}
  protected onEnter(): void {}
  protected onExit(): void {}
  abstract update(dt: number, t: number): void;
  click(): void {}
}
