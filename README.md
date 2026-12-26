# Saurabh Tiwari — Freelance Java Full Stack Developer Portfolio

A production-ready freelance developer portfolio and client inquiry platform built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Firebase (Firestore + Google Authentication)** — plus a complete **MySQL schema** and **Spring Boot reference blueprint** for standalone JVM deployments.

## Pages & Features

- **Home (`/`)**: Conversion-focused hero split, live availability status, services overview, flagship Employee Management System spotlight with layered architecture diagram, selected projects, 7-step delivery process preview, honest client testimonials section, and inquiry CTA.
- **About (`/about`)**: Verified education (B.Tech CSE, 4th Year, CGPA 7.2), development journey, problem-solving approach, replaceable portrait placeholder, and configurable PDF resume button.
- **Services (`/services`)**: All 7 services with typical deliverables and direct `"Discuss Your Project"` buttons that pre-select the matching service on the contact form.
- **Projects (`/projects` & `/projects/:slug`)**: Filterable showcase distinguishing *Under Development* vs. *Completed* projects, interactive live previews for Calculator, To-Do, and Temperature Converter, and configurable GitHub / live demo links.
- **Skills (`/skills`)**: Categorized technical skills across Frontend, Backend, Database, Tools, and Additional Knowledge without fabricated percentage bars.
- **Process (`/process`)**: Seven-step development workflow and core engineering principles.
- **Contact (`/contact`)**: Validated freelance project inquiry form with honeypot spam protection, rate cooldown, direct email button, and WhatsApp link.
- **Admin Portal (`/admin`)**: Owner-only dashboard secured by verified Google Sign-In (`tiwarisaurabhk909@gmail.com`) and hardened Firestore Security Rules to manage inquiries, projects, services, testimonials, availability status, resume PDF link, and basic site analytics.
- **Privacy Policy (`/privacy-policy`)** & **Custom 404**.

## Live Database & Security

- This hosted web app persists all inquiries, projects, services, testimonials, site settings, and anonymized analytics in **Firebase Firestore** (the environment reached the Cloud SQL developer instance quota).
- Security rules in `firestore.rules` enforce:
  - Default-deny on all unspecified paths.
  - Public `create` only on `inquiries` (with strict validation, `status == 'New'`, and `adminNotes == ''`). Read/update/delete require verified admin auth.
  - Strict key allowlists, string length limits, bounded arrays, and server timestamp validation (`request.time`).
- Review and customize `firestore.rules` before broad public deployment.

## Spring Boot + MySQL Reference Deployment Blueprint

To deploy with a standalone Java Spring Boot backend and MySQL database:

1. Initialize MySQL using `database/schema.sql`.
2. Configure environment variables from `.env.example` (never commit real secrets).
3. Build and run the Java reference module inside `backend-spring/` (`mvn spring-boot:run`) after adding your JPA entities, repositories, JWT filter, and SMTP credentials.
4. Host the frontend (`dist/`) on Vercel or Netlify and the Java API on Render or another JVM host.
5. Note on API routes for the Spring Boot blueprint:
   - `POST /api/inquiries` (public, validated)
   - `GET /api/projects`, `GET /api/services`, `GET /api/settings`, `GET /api/testimonials` (public)
   - `GET/PATCH/DELETE /api/admin/inquiries/**` (OWNER JWT required)
   - `POST/PUT/DELETE /api/admin/projects/**`, `/services/**`, `/testimonials/**` (OWNER JWT required)

## Local Frontend Commands

```bash
npm install
npm run dev
npm run build
npm run lint
```
