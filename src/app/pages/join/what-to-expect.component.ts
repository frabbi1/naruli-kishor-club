import { Component, Input } from '@angular/core';
import { ExpectationStep } from '../../models/page-content.model';

@Component({
  selector: 'app-what-to-expect',
  imports: [],
  templateUrl: './what-to-expect.component.html',
  styleUrls: []
})
export class WhatToExpectComponent {
  @Input() title: string = '';
  @Input() titleBengali: string = '';
  @Input() steps: ExpectationStep[] = [];
}

