import { Component, OnInit, inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { ClubInfo } from '../../models/club-info.model';
import { DISPLAY_CONSTANTS, ROUTE_PATHS, StringUtils } from '../../core';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrls: []
})
export class HeaderComponent implements OnInit {
  private dataService = inject(DataService);
  private router = inject(Router);
  
  clubInfo: ClubInfo | null = null;
  mobileMenuOpen = false;

  ngOnInit(): void {
    this.dataService.getClubInfo().subscribe(info => {
      this.clubInfo = info;
    });
  }

  getInitials(): string {
    if (!this.clubInfo) return 'NK';
    return StringUtils.getInitials(this.clubInfo.name);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  navigateHome(): void {
    this.router.navigate([`/${ROUTE_PATHS.HOME}`]);
    this.closeMobileMenu();
  }
}

