import { Component, Input, forwardRef } from '@angular/core';
import { NgClass } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-textarea',
  imports: [NgClass, FormsModule],
  templateUrl: './textarea.component.html',
  styleUrls: [],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextareaComponent),
      multi: true
    }
  ]
})
export class TextareaComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() id: string = `textarea-${Math.random().toString(36).substr(2, 9)}`;
  @Input() disabled: boolean = false;
  @Input() required: boolean = false;
  @Input() error: string = '';
  @Input() hint: string = '';
  @Input() rows: number = 4;

  value: string = '';
  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(value: any): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(event: any): void {
    this.value = event.target.value;
    this.onChange(this.value);
  }

  getTextareaClasses(): string {
    const classes: string[] = [];

    if (this.error) {
      classes.push('border-red-500 focus:ring-red-500 focus:border-red-500');
    } else {
      classes.push('border-gray-300 focus:ring-primary focus:border-primary');
    }

    if (this.disabled) {
      classes.push('bg-gray-100 cursor-not-allowed');
    } else {
      classes.push('bg-white');
    }

    return classes.join(' ');
  }
}

