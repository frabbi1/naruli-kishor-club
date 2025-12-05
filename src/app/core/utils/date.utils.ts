import { DATE_CONSTANTS } from '../constants';

export class DateUtils {
  /**
   * Format date to localized string
   * @param dateString - ISO date string
   * @returns Formatted date string
   */
  static formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString(DATE_CONSTANTS.LOCALE, DATE_CONSTANTS.FORMAT_OPTIONS);
  }

  /**
   * Get current year
   * @returns Current year
   */
  static getCurrentYear(): number {
    return new Date().getFullYear();
  }

  /**
   * Check if date is in the past
   * @param dateString - ISO date string
   * @returns True if date is in the past
   */
  static isPast(dateString: string): boolean {
    return new Date(dateString) < new Date();
  }

  /**
   * Check if date is in the future
   * @param dateString - ISO date string
   * @returns True if date is in the future
   */
  static isFuture(dateString: string): boolean {
    return new Date(dateString) > new Date();
  }
}

