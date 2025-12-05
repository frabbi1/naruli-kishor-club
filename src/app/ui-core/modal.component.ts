import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-modal',
  imports: [NgClass],
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalComponent {
  @Input() isOpen: boolean = false;
  @Input() title: string = '';
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' | 'full' = 'md';
  @Input() showClose: boolean = true;
  @Input() showFooter: boolean = false;
  @Input() closeOnBackdrop: boolean = true;
  @Output() closed = new EventEmitter<void>();

  getSizeClasses(): string {
    const sizeMap = {
      sm: 'w-full md:w-96',
      md: 'w-full md:w-[600px]',
      lg: 'w-full md:w-[800px]',
      xl: 'w-full md:w-[1000px]',
      full: 'w-full h-full rounded-none'
    };
    return sizeMap[this.size];
  }

  close(): void {
    this.isOpen = false;
    this.closed.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (this.closeOnBackdrop) {
      this.close();
    }
  }
}

