import { CSS_CLASSES } from '../constants';
import { ActivityType } from '../enums';

export class StyleUtils {
  /**
   * Get CSS class for activity type
   * @param type - Activity type
   * @param variant - 'light' or 'dark'
   * @returns CSS class string
   */
  static getActivityTypeClass(type: string, variant: 'light' | 'dark' = 'dark'): string {
    if (variant === 'light') {
      const typeMap: Record<string, string> = {
        [ActivityType.CURRENT]: CSS_CLASSES.ACTIVITY_TYPE.CURRENT_LIGHT,
        [ActivityType.PAST]: CSS_CLASSES.ACTIVITY_TYPE.PAST_LIGHT,
        [ActivityType.FUTURE]: CSS_CLASSES.ACTIVITY_TYPE.FUTURE_LIGHT
      };
      return typeMap[type] || CSS_CLASSES.ACTIVITY_TYPE.PAST_LIGHT;
    }
    
    const typeMap: Record<string, string> = {
      [ActivityType.CURRENT]: CSS_CLASSES.ACTIVITY_TYPE.CURRENT,
      [ActivityType.PAST]: CSS_CLASSES.ACTIVITY_TYPE.PAST,
      [ActivityType.FUTURE]: CSS_CLASSES.ACTIVITY_TYPE.FUTURE
    };
    return typeMap[type] || CSS_CLASSES.ACTIVITY_TYPE.PAST;
  }

  /**
   * Get CSS class for feature by ID
   * @param id - Feature ID
   * @returns CSS class string
   */
  static getFeatureColorClass(id: string): string {
    const colorMap: Record<string, string> = {
      '1': CSS_CLASSES.FEATURE_COLORS.FIRST,
      '2': CSS_CLASSES.FEATURE_COLORS.SECOND,
      '3': CSS_CLASSES.FEATURE_COLORS.THIRD
    };
    return colorMap[id] || CSS_CLASSES.FEATURE_COLORS.FIRST;
  }
}

