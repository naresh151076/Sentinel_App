export interface CurrentUser {
  name: string;
  initials: string;
  location: string;
  role: string;
  email: string;
  /** Roles this person can act as (switchable from the account menu). */
  roles: string[];
}
