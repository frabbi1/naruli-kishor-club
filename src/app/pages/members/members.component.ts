import { Component, OnInit, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { Member } from '../../models/member.model';
import { MembersPageContent } from '../../models/page-content.model';
import { CardComponent } from '../../ui-core';
import { DISPLAY_CONSTANTS, StringUtils } from '../../core';

@Component({
  selector: 'app-members',
  imports: [CardComponent],
  templateUrl: './members.component.html',
  styleUrls: []
})
export class MembersComponent implements OnInit {
  private dataService = inject(DataService);
  
  members: Member[] = [];
  pageContent: MembersPageContent | null = null;

  ngOnInit(): void {
    this.dataService.getMembers().subscribe(members => {
      this.members = members.sort((a, b) => (a.order || 999) - (b.order || 999));
    });

    this.dataService.getPageContent().subscribe(content => {
      this.pageContent = content.members || null;
    });
  }

  getInitials = StringUtils.getInitials;
}

