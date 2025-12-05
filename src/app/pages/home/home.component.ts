import { Component, OnInit, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';
import { ClubInfo } from '../../models/club-info.model';
import { Testimonial } from '../../models/testimonial.model';
import { Activity } from '../../models/activity.model';
import { ButtonComponent, CardComponent } from '../../ui-core';
import { ActivityType, DISPLAY_CONSTANTS, CSS_CLASSES, ROUTE_PATHS, StringUtils, DateUtils, StyleUtils } from '../../core';

@Component({
  selector: 'app-home',
  imports: [NgClass, RouterModule, ButtonComponent, CardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  private dataService = inject(DataService);
  
  clubInfo: ClubInfo | null = null;
  testimonials: Testimonial[] = [];
  recentActivities: Activity[] = [];

  ngOnInit(): void {
    this.dataService.getClubInfo().subscribe(info => {
      this.clubInfo = info;
    });

    this.dataService.getTestimonials().subscribe(testimonials => {
      this.testimonials = testimonials.sort((a, b) => (a.order || 0) - (b.order || 0));
    });

    this.dataService.getActivities().subscribe(activities => {
      this.recentActivities = activities
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, DISPLAY_CONSTANTS.RECENT_ACTIVITIES_COUNT);
    });
  }

  getInitials = StringUtils.getInitials;
  formatDate = DateUtils.formatDate;
  
  getActivityTypeClass(type: string): string {
    return StyleUtils.getActivityTypeClass(type, 'light');
  }

  navigateToJoin(): void {
    window.location.href = `/${ROUTE_PATHS.JOIN}`;
  }

  navigateToActivities(): void {
    window.location.href = `/${ROUTE_PATHS.ACTIVITIES}`;
  }

  navigateToActivity(id: string): void {
    window.location.href = `/${ROUTE_PATHS.ACTIVITIES}/${id}`;
  }

  getFeatureColorClass = StyleUtils.getFeatureColorClass;
}

