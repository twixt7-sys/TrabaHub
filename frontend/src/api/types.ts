export type TokenResponse = { access_token: string; token_type: string };

export type Profile = {
  id: number;
  full_name: string;
  birthdate: string;
  gender: string | null;
  email: string;
  phone_number: string | null;
  home_address: string | null;
};

export type JobListItem = {
  id: number;
  job_title: string;
  employer_name: string;
  salary_range: string | null;
  vacancies: number;
  location: string;
  employment_type: string;
  industry: string;
  created_at?: string | null;
};

export type JobDetail = JobListItem & {
  job_description: string;
  qualifications: string;
  requirements: string;
  application_instructions: string;
  contact_email: string | null;
  contact_phone: string | null;
  contact_location: string | null;
};

export type JobListResponse = {
  items: JobListItem[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
};

export type LookupItem = { id: number; name: string };

export type Announcement = {
  id: number;
  title: string;
  date_published: string;
  event_date: string | null;
  location: string | null;
  caption: string;
  category_id: number;
  category_name: string;
  created_at?: string | null;
};

export type AnnouncementListResponse = { items: Announcement[]; total: number };
