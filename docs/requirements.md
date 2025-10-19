# Online Comp PWA – Requirements

## Tech Stack & App Strategy
- **Frontend Framework:** Expo (cross-platform mobile/web)
- **Backend / Database:** Supabase (real-time database & backend services)
- **Notifications:** Firebase Cloud Messaging (FCP) for real-time exam alerts
- **App Type:** Progressive Web App (PWA)
- **Future Plan:** Consider publishing on Google Play Store
- **Future Integrations:**
  - Face Recognition for exam verification
  - Payment Gateway for exam fee collection

## Functional Requirements
- Notifications of Exam

## Non-functional Requirements
- Exam Time: Face identification *(pending)*
- Payment Gateway integration *(pending)*

## Confirmed Decisions
- Module Development Priority: Admin → Staff → Coordinator → Student → Teacher
- Role-specific dashboards and FAQ access
- Practice papers for Students

## Pending / To Be Implemented Later
- Face Recognition (Exam verification)
- Payment Gateway (Exam fees)

## Module Prioritization
1. Admin
2. Staff
3. Coordinator
4. Student
5. Teacher

## User Roles & Modules

| Role        | Modules/Features                                                                 |
|-------------|---------------------------------------------------------------------------------|
| Admin       | Login, User Management, Student, Exam, Result                                    |
| Staff       | Login, Dashboard, Student, Exam, Result, FAQ                                     |
| Coordinator | Login, Dashboard, Student, Exam, Result, FAQ                                     |
| Student     | Login, Profile, Registration, Dashboard, Result, Exam, Practice Papers, FAQ      |
| Teacher     | Login, Dashboard, Profile, Exam, Result                                          |

## Development status (MVP placeholders)
- Admin module: skipped / placeholder
- Staff module: skipped / placeholder
- Coordinator module: skipped / placeholder
- Student module: skipped / placeholder
- Teacher module: skipped / placeholder

Notifications
- Registration shown in app (device only).
- Sending is a placeholder (no server integration).

TODO
- Implement module UIs and navigation/routes.
- Define Supabase schemas and policies for users, students, exams, results.
- Implement server-side notification sending (FCM or Expo push) — consider Supabase Edge Functions or a small Node service.
- Integrate Face Recognition and Payment Gateway in later phases.
