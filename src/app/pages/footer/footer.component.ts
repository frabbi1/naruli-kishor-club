import { Component, OnInit, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';
import { ClubInfo } from '../../models/club-info.model';
import { DateUtils } from '../../core';

@Component({
  selector: 'app-footer',
  imports: [RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: []
})
export class FooterComponent implements OnInit {
  private dataService = inject(DataService);
  
  clubInfo: ClubInfo | null = null;
  currentYear = DateUtils.getCurrentYear();

  ngOnInit(): void {
    this.dataService.getClubInfo().subscribe(info => {
      this.clubInfo = info;
    });
  }
}

