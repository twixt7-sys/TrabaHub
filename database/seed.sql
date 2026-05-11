USE trabahub_db;

INSERT IGNORE INTO industries (id, industry_name) VALUES
(1, 'Information Technology'),
(2, 'Healthcare'),
(3, 'Retail & Services'),
(4, 'Manufacturing'),
(5, 'Government & Public Sector');

INSERT IGNORE INTO employment_types (id, employment_type) VALUES
(1, 'Full-time'),
(2, 'Part-time'),
(3, 'Contract'),
(4, 'Internship');

INSERT IGNORE INTO announcement_categories (id, category_name) VALUES
(1, 'Job Fairs'),
(2, 'Special Recruitment Activity'),
(3, 'PESO Initiatives'),
(4, 'Labor Advisories');

INSERT IGNORE INTO jobs (id, job_title, employer_name, salary_range, vacancies, location, industry_id, employment_type_id, job_description, qualifications, requirements, application_instructions, contact_email, contact_phone, contact_location) VALUES
(1, 'Junior Web Developer', 'City IT Services', 'PHP 22,000 – 28,000', 2, 'Quezon City', 1, 1,
'Support internal web applications and assist with API integrations under senior guidance.',
'BS Information Technology or related field; basic knowledge of HTML, CSS, JavaScript.',
'1 year experience preferred; willing to work on-site.',
'Email your resume and portfolio link to the contact below. Subject line: WEBDEV-2026.',
'careers@cityit.example', '+63 2 8123 4567', 'QC Hall Annex, Diliman'),

(2, 'Community Health Worker', 'Barangay Health Station', 'Based on LGU scale', 5, 'Manila', 2, 1,
'Conduct community health visits and assist in vaccination drives.',
'Health-related course or NC II equivalent; good communication skills.',
'Resident of Manila preferred; valid NBI clearance.',
'Submit application letter and barangay clearance at the PESO office during office hours.',
'peso.manila@example.gov.ph', NULL, 'Manila City Hall, PESO'),

(3, 'Retail Associate', 'Bayan Mart Cooperative', 'Minimum wage + allowances', 10, 'Cavite', 3, 2,
'Customer service, stocking, and cashier duties on rotating shifts.',
'High school graduate; prior retail experience is a plus.',
'Flexible schedule including weekends.',
'Walk-in applicants accepted Mon–Fri 9AM–4PM at the store manager desk.',
NULL, '+63 46 7000 1111', 'Dasmariñas, Cavite'),

(4, 'Production Operator', 'Luzon Manufacturing Inc.', 'PHP 18,000 – 21,000', 8, 'Laguna', 4, 1,
'Assembly line operations following safety protocols.',
'At least high school graduate; physically fit.',
'12-hour shifting schedule; safety shoes required.',
'Apply through agency partner or email HR with ID and TOR.',
'hr@luzonmfg.example', NULL, 'Calamba, Laguna'),

(5, 'Administrative Aide', 'Municipal Government', 'SG 1–2 equivalent', 3, 'Rizal', 5, 1,
'Clerical support for local employment programs and filing.',
'Completion of two years college; computer literate.',
'Civil service eligibility preferred.',
'Follow Civil Service form submission via PESO bulletin instructions.',
'peso.rizal@example.gov.ph', '+63 2 8666 0000', 'Antipolo, Rizal');

INSERT IGNORE INTO announcements (id, category_id, title, date_published, event_date, location, caption) VALUES
(1, 1, 'Mega Job Fair 2026', '2026-04-01', '2026-05-20', 'SM Megamall Megatrade Hall',
'Over 80 employers from NCR. Bring multiple copies of resume and valid ID. Pre-registration encouraged at PESO.'),

(2, 2, 'Special Recruitment — BPO Wave', '2026-04-10', '2026-05-05', 'Virtual via Zoom',
'Targeted hiring for customer support roles. Orientation on interview etiquette will be provided.'),

(3, 3, 'PESO Livelihood Skills Day', '2026-04-15', '2026-05-12', 'Barangay Covered Court',
'Free short courses on digital literacy and entrepreneurship for registered job seekers.'),

(4, 4, 'Advisory: Holiday Pay Rules', '2026-04-20', NULL, NULL,
'Reminder on correct computation of holiday pay and rest day premiums per DOLE guidelines.'),

(5, 1, 'Provincial Job Fair — South Luzon', '2026-05-01', '2026-06-01', 'Batangas City Sports Center',
'Open to all residents of Region IV-A. Government and private sector booths available.');
