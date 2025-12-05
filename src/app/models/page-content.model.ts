export interface PageContent {
  members?: MembersPageContent;
  activities?: ActivitiesPageContent;
  activityDetail?: ActivityDetailPageContent;
  join?: JoinPageContent;
}

export interface MembersPageContent {
  title: string;
  titleBengali: string;
  subtitle: string;
  subtitleBengali: string;
  memberSinceLabel: string;
  memberSinceLabelBengali: string;
  noMembersMessage: string;
  noMembersMessageBengali: string;
  noMembersDescription: string;
  noMembersDescriptionBengali: string;
}

export interface ActivitiesPageContent {
  title: string;
  titleBengali: string;
  subtitle: string;
  subtitleBengali: string;
  filterAll: string;
  filterAllBengali: string;
  filterCurrent: string;
  filterCurrentBengali: string;
  filterFuture: string;
  filterFutureBengali: string;
  filterPast: string;
  filterPastBengali: string;
  viewDetailsButton: string;
  viewDetailsButtonBengali: string;
  noActivitiesMessage: string;
  noActivitiesMessageBengali: string;
  noActivitiesDescription: string;
  noActivitiesDescriptionBengali: string;
}

export interface ActivityDetailPageContent {
  backButton: string;
  backButtonBengali: string;
  aboutTitle: string;
  aboutTitleBengali: string;
  photoGalleryTitle: string;
  photoGalleryTitleBengali: string;
  loadingMessage: string;
  loadingMessageBengali: string;
}

export interface JoinPageContent {
  title: string;
  titleBengali: string;
  subtitle: string;
  subtitleBengali: string;
  formTitle: string;
  formTitleBengali: string;
  formDescription: string;
  formDescriptionBengali: string;
  submitButton: string;
  submitButtonBengali: string;
  submittingButton: string;
  submittingButtonBengali: string;
  successTitle: string;
  successTitleBengali: string;
  successMessage: string;
  successMessageBengali: string;
  successDescription: string;
  successDescriptionBengali: string;
  submitAnotherButton: string;
  submitAnotherButtonBengali: string;
  whatToExpectTitle: string;
  whatToExpectTitleBengali: string;
  expectationSteps: ExpectationStep[];
}

export interface ExpectationStep {
  title: string;
  titleBengali: string;
  description: string;
  descriptionBengali: string;
}

