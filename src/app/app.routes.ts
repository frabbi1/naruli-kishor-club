import { Routes } from '@angular/router';
import { ROUTE_PATHS } from './core';

export const routes: Routes = [
  {
    path: ROUTE_PATHS.HOME,
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: ROUTE_PATHS.MEMBERS,
    loadComponent: () => import('./pages/members/members.component').then(m => m.MembersComponent)
  },
  {
    path: ROUTE_PATHS.ACTIVITIES,
    loadComponent: () => import('./pages/activities/activities.component').then(m => m.ActivitiesComponent)
  },
  {
    path: ROUTE_PATHS.ACTIVITY_DETAIL,
    loadComponent: () => import('./pages/activity-detail/activity-detail.component').then(m => m.ActivityDetailComponent),
  },
  {
    path: ROUTE_PATHS.JOIN,
    loadComponent: () => import('./pages/join/join.component').then(m => m.JoinComponent)
  },
  {
    path: ROUTE_PATHS.WILDCARD,
    redirectTo: ROUTE_PATHS.HOME
  }
];
