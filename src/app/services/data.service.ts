import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClubInfo } from '../models/club-info.model';
import { Member } from '../models/member.model';
import { Activity } from '../models/activity.model';
import { Testimonial } from '../models/testimonial.model';
import { PageContent } from '../models/page-content.model';
import { API_CONSTANTS, STORAGE_KEYS } from '../core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private readonly dataPath = API_CONSTANTS.DATA_PATH;

  constructor(private http: HttpClient) { }

  getClubInfo(): Observable<ClubInfo> {
    return this.http.get<ClubInfo>(`${this.dataPath}/${API_CONSTANTS.ENDPOINTS.CLUB_INFO}`);
  }

  getMembers(): Observable<Member[]> {
    return this.http.get<Member[]>(`${this.dataPath}/${API_CONSTANTS.ENDPOINTS.MEMBERS}`);
  }

  getActivities(): Observable<Activity[]> {
    return this.http.get<Activity[]>(`${this.dataPath}/${API_CONSTANTS.ENDPOINTS.ACTIVITIES}`);
  }

  getActivityById(id: string): Observable<Activity | undefined> {
    return new Observable(observer => {
      this.getActivities().subscribe(activities => {
        const activity = activities.find(a => a.id === id);
        observer.next(activity);
        observer.complete();
      });
    });
  }

  getTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(`${this.dataPath}/${API_CONSTANTS.ENDPOINTS.TESTIMONIALS}`);
  }

  getPageContent(): Observable<PageContent> {
    return this.http.get<PageContent>(`${this.dataPath}/${API_CONSTANTS.ENDPOINTS.PAGE_CONTENT}`);
  }

  getNavigationData(): Observable<any> {
    return this.http.get<any>(`${this.dataPath}/navigation.json`);
  }

  // For join requests, we'll use localStorage for demonstration
  // In a real app, this would send data to a backend API
  submitJoinRequest(request: any): Observable<any> {
    return new Observable(observer => {
      const requests = this.getStoredJoinRequests();
      request.submittedDate = new Date().toISOString();
      requests.push(request);
      localStorage.setItem(STORAGE_KEYS.JOIN_REQUESTS, JSON.stringify(requests));
      observer.next({ success: true, message: 'Request submitted successfully' });
      observer.complete();
    });
  }

  private getStoredJoinRequests(): any[] {
    const stored = localStorage.getItem(STORAGE_KEYS.JOIN_REQUESTS);
    return stored ? JSON.parse(stored) : [];
  }
}

