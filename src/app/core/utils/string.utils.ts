import { DISPLAY_CONSTANTS } from '../constants';

export class StringUtils {
  /**
   * Get initials from a full name
   * @param name - Full name
   * @returns Initials (max 2 characters)
   */
  static getInitials(name: string): string {
    if (!name) return '';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .substring(0, DISPLAY_CONSTANTS.MEMBER_INITIALS_MAX_LENGTH)
      .toUpperCase();
  }

  /**
   * Truncate text to a specific length
   * @param text - Text to truncate
   * @param maxLength - Maximum length
   * @returns Truncated text
   */
  static truncate(text: string, maxLength: number): string {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  }
}

