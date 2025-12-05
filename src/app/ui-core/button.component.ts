import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: []
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'accent' | 'outline' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled: boolean = false;
  @Input() fullWidth: boolean = false;

  getButtonClasses(): string {
    const classes: string[] = [];

    // Variant styles
    switch (this.variant) {
      case 'primary':
        classes.push('bg-primary text-white hover:bg-primary-dark shadow-lg hover:shadow-xl');
        break;
      case 'secondary':
        classes.push('bg-secondary text-white hover:bg-secondary-dark shadow-lg hover:shadow-xl');
        break;
      case 'accent':
        classes.push('bg-accent text-white hover:bg-accent-dark shadow-lg hover:shadow-xl');
        break;
      case 'outline':
        classes.push('border-2 border-primary text-primary hover:bg-primary hover:text-white');
        break;
    }

    // Size styles
    switch (this.size) {
      case 'sm':
        classes.push('text-sm px-4 py-2');
        break;
      case 'md':
        classes.push('text-base px-6 py-3');
        break;
      case 'lg':
        classes.push('text-lg px-8 py-4');
        break;
    }

    // Full width
    if (this.fullWidth) {
      classes.push('w-full');
    }

    return classes.join(' ');
  }
}

