import { Component, Input, forwardRef } from '@angular/core';
import { NgClass } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

export interface SelectOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-select',
  imports: [NgClass, FormsModule],
  templateUrl: './select.component.html',
  styleUrls: [],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true
    }
  ]
})
export class SelectComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() placeholder: string = 'Select an option';
  @Input() id: string = `select-${Math.random().toString(36).substr(2, 9)}`;
  @Input() disabled: boolean = false;
  @Input() required: boolean = false;
  @Input() error: string = '';
  @Input() hint: string = '';
  @Input() options: SelectOption[] = [];

  value: string = '';
  onChangeCallback: any = () => {};
  onTouched: any = () => {};

  writeValue(value: any): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChangeCallback = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onChange(event: any): void {
    this.value = event.target.value;
    this.onChangeCallback(this.value);
  }

  getSelectClasses(): string {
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

