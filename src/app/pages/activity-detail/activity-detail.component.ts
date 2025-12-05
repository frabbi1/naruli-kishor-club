import { Component, OnInit, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Activity } from '../../models/activity.model';
import { ImageViewerComponent } from '../../ui-core';
import { ActivityType, CSS_CLASSES, ROUTE_PATHS, DateUtils, StyleUtils } from '../../core';

@Component({
  selector: 'app-activity-detail',
  imports: [NgClass, ImageViewerComponent],
  templateUrl: './activity-detail.component.html',
  styleUrls: []
})
export class ActivityDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private dataService = inject(DataService);
  
  activity: Activity | null = null;
  imageViewerOpen = false;
  viewerImages: string[] = [];
  viewerIndex = 0;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.dataService.getActivityById(id).subscribe(activity => {
        if (activity) {
          this.activity = activity;
        } else {
          this.router.navigate([`/${ROUTE_PATHS.ACTIVITIES}`]);
        }
      });
    }
  }

  getSortedSections() {
    if (!this.activity?.sections) return [];
    return [...this.activity.sections].sort((a, b) => a.order - b.order);
  }

  formatDate = DateUtils.formatDate;
  
  getActivityTypeClass(type: string): string {
    return StyleUtils.getActivityTypeClass(type, 'dark');
  }

  openImageViewer(images: string[], index: number): void {
    this.viewerImages = images;
    this.viewerIndex = index;
    this.imageViewerOpen = true;
  }

  closeImageViewer(): void {
    this.imageViewerOpen = false;
  }

  goBack(): void {
    this.router.navigate([`/${ROUTE_PATHS.ACTIVITIES}`]);
  }
}

