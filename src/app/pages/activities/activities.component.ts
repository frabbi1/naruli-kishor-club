import { Component, OnInit, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Activity } from '../../models/activity.model';
import { CardComponent, ButtonComponent } from '../../ui-core';
import { ActivityType, PAGINATION_CONSTANTS, CSS_CLASSES, APP_CONFIG, DateUtils, StyleUtils } from '../../core';

@Component({
  selector: 'app-activities',
  imports: [NgClass, CardComponent, ButtonComponent],
  templateUrl: './activities.component.html',
  styleUrls: ['./activities.component.css']
})
export class ActivitiesComponent implements OnInit {
  private dataService = inject(DataService);
  private router = inject(Router);
  
  activities: Activity[] = [];
  filteredActivities: Activity[] = [];
  paginatedActivities: Activity[] = [];
  activeFilter: ActivityType = ActivityType.CURRENT;
  
  // Expose enums to template
  readonly ActivityType = ActivityType;
  
  // Pagination
  currentPage: number = PAGINATION_CONSTANTS.INITIAL_PAGE;
  itemsPerPage: number = PAGINATION_CONSTANTS.ITEMS_PER_PAGE;
  totalPages: number = PAGINATION_CONSTANTS.INITIAL_PAGE;

  ngOnInit(): void {
    this.dataService.getActivities().subscribe(activities => {
      this.activities = activities.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      this.applyFilter();
    });
  }

  setFilter(filter: ActivityType): void {
    this.activeFilter = filter;
    this.currentPage = PAGINATION_CONSTANTS.INITIAL_PAGE;
    this.applyFilter();
  }

  applyFilter(): void {
    if (this.activeFilter === ActivityType.ALL) {
      this.filteredActivities = this.activities;
    } else {
      this.filteredActivities = this.activities.filter(a => a.type === this.activeFilter);
    }
    this.calculatePagination();
  }

  calculatePagination(): void {
    this.totalPages = Math.ceil(this.filteredActivities.length / this.itemsPerPage);
    this.updatePaginatedActivities();
  }

  updatePaginatedActivities(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedActivities = this.filteredActivities.slice(startIndex, endIndex);
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.updatePaginatedActivities();
    this.scrollToTop();
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedActivities();
      this.scrollToTop();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedActivities();
      this.scrollToTop();
    }
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisiblePages = PAGINATION_CONSTANTS.MAX_VISIBLE_PAGES;
    
    if (this.totalPages <= maxVisiblePages) {
      // Show all pages if total is less than max
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show pages around current page
      let startPage = Math.max(1, this.currentPage - 2);
      let endPage = Math.min(this.totalPages, this.currentPage + 2);
      
      // Adjust if at the beginning or end
      const edgeThreshold = Math.floor(maxVisiblePages / 2);
      if (this.currentPage <= edgeThreshold + 1) {
        endPage = maxVisiblePages;
      } else if (this.currentPage >= this.totalPages - edgeThreshold) {
        startPage = this.totalPages - maxVisiblePages + 1;
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }
    
    return pages;
  }

  getStartItem(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  getEndItem(): number {
    return Math.min(this.currentPage * this.itemsPerPage, this.filteredActivities.length);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: APP_CONFIG.SCROLL_BEHAVIOR });
  }

  formatDate = DateUtils.formatDate;
  
  getActivityTypeClass(type: string): string {
    return StyleUtils.getActivityTypeClass(type, 'dark');
  }

  navigateToActivity(id: string): void {
    this.router.navigate(['/activities', id]);
  }
}

