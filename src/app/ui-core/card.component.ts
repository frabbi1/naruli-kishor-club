import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrls: []
})
export class CardComponent {
  @Input() hoverable: boolean = false;
  @Input() noPadding: boolean = false;
  @Input() shadow: 'none' | 'sm' | 'md' | 'lg' = 'md';

  getCardClasses(): string {
    const classes: string[] = [];

    // Padding
    if (!this.noPadding) {
      classes.push('p-6');
    }

    // Shadow
    switch (this.shadow) {
      case 'none':
        break;
      case 'sm':
        classes.push('shadow-sm');
        break;
      case 'md':
        classes.push('shadow-md');
        break;
      case 'lg':
        classes.push('shadow-lg');
        break;
    }

    // Hoverable
    if (this.hoverable) {
      classes.push('hover:shadow-xl hover:-translate-y-1 cursor-pointer');
    }

    return classes.join(' ');
  }
}

