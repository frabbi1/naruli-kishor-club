import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-image-viewer',
  imports: [],
  templateUrl: './image-viewer.component.html',
  styleUrls: ['./image-viewer.component.css']
})
export class ImageViewerComponent {
  @Input() isOpen: boolean = false;
  @Input() images: string[] = [];
  @Input() currentIndex: number = 0;
  @Output() closed = new EventEmitter<void>();
  @Output() indexChanged = new EventEmitter<number>();

  getCurrentImage(): string {
    if (this.images && this.images.length > 0) {
      return this.images[this.currentIndex] || '';
    }
    return '';
  }

  close(): void {
    this.isOpen = false;
    this.closed.emit();
  }

  next(event: Event): void {
    event.stopPropagation();
    if (this.images && this.images.length > 0) {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.indexChanged.emit(this.currentIndex);
    }
  }

  previous(event: Event): void {
    event.stopPropagation();
    if (this.images && this.images.length > 0) {
      this.currentIndex = this.currentIndex === 0 ? this.images.length - 1 : this.currentIndex - 1;
      this.indexChanged.emit(this.currentIndex);
    }
  }
}

