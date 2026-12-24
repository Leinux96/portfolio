# Leonardo Chiaramonti

**Senior Product Engineer · Mobile-first fullstack (React Native / Expo) + Cloud-native backend**

📧 [leochiaramonti@gmail.com](mailto:leochiaramonti@gmail.com) · [github.com/Leinux96](https://github.com/Leinux96) · [leonardochiaramonti.is-a.dev](https://leonardochiaramonti.is-a.dev) · Italy (remote)

---

## Profile

Fullstack engineer with **7+ years of professional experience**, from 2018 to today. Deep specialization in **React Native + Expo** and the whole **modern frontend** ecosystem (React 19, TanStack, Next.js, Module Federation), with solid **Java / Spring Boot backend** skills and **cloud-native infrastructure** on **AWS / EKS / Terraform**.

I work across the whole stack: from the mobile UI component to the IRSA ServiceAccount that signs the requests to S3, by way of the CI/CD pipeline that deploys it. I like taking legacy products and modernizing them end-to-end without breaking anything in production (see the Conad backoffice rewrite below), setting up serious observability (OpenTelemetry, SigNoz, K8s dashboards) and designing backend APIs built to scale (read/write splitting, graceful shutdown, distributed schedulers).

Pragmatic, allergic to "fancy" code that doesn't solve a real problem, used to working in distributed teams, with rigorous code reviews and protected merges on `main`.

Beyond code, I cover product and process roles when the team needs it: a stint as **company-wide Product Owner** (coordinating a team of 10+ people — assigning work and setting priorities — while still developing on the shared projects), and today **Scrum Master**. For one year I ran **BS-Conad completely on my own** — product and development — serving **650 stores** and **~€300k/year in revenue**.

---

## Experience

### 🟧 Biorsaf — Senior Fullstack Engineer

**May 2025 — present** · Italy (remote)

Biorsaf builds vertical SaaS platforms for **HACCP, food safety, internal audits and IoT compliance** for large retail-chain clients (Conad Nord Ovest, Carrefour, enterprise food brands). The ecosystem includes several mobile apps (B2B field), web backoffices, Java microservices, Module Federation microfrontends and a multi-account infrastructure platform on AWS.

**Cross-product fullstack role** on the group's key products, plus a stint as **Product Owner** (coordinating a team of 10+ people) and my current role as **Scrum Master**:

#### Conad Nord Ovest (BS-CONAD)

- **Run completely on my own for one year** — product and development decisions, roadmap, priorities and releases for **650 stores**; a product that on its own is worth **~€300k/year in revenue**.
- **Rewrote the web backoffice from scratch**, from CRA + React 16 + MUI v4 + JS to a modern stack: **TanStack Start + React 19 + TanStack Router/Query/Table/Form + Zod v4 + shadcn/ui + Tailwind v4 + Vite 7**. SPA architecture, file-based routing, Suspense + loader queries, Zustand for auth, axios with interceptors, search params as the single source of truth for pagination/sorting/filters, generic server-side `<DataTable>`, Conad-branded design system.
- **Mobile app in Expo + React Native** (Expo SDK 51, RN 0.74, React Navigation, react-native-paper, react-native-pdf, react-hook-form, react-query, Zustand, expo-camera, expo-notifications, expo-secure-store) with both local and cloud EAS builds, dual dev/prod targets, APK + App Store / Play Store distribution.
- **Spring Boot 2.3 / Java 8 backend** (monolith with ~150 services, JPA/Hibernate, Flyway). Main contributions:
  - **Full migration from local storage to S3** with **IRSA** authentication (IAM Roles for Service Accounts) — zero static credentials.
  - **Introduced OpenTelemetry** (javaagent in Docker, traces to SigNoz).
  - **PDF generation pipeline** (PDFBox + OpenHTMLToPDF + JSoup + Thymeleaf) with asynchronous save states, a recovery scheduler for stuck jobs, polling on the FE side.
  - **Read/write splitting** of the database with HikariCP, transparent replica routing, leak detection.
  - **Graceful shutdown**, health probes (liveness/readiness), container-aware JVM tuning.
  - **IoT features**: device management, auto-assignment to the responsible department, client-side grants, mocks for development.
  - **Push notifications** via expo-server-sdk from the Java backend.

#### BS-SAFE App (HACCP field app for inspectors)

- **Expo SDK 53 + React 19 + RN 0.79** app with a modern stack: **expo-router v5, NativeWind 4, react-native-mmkv, react-native-reanimated 4, react-native-keyboard-controller, react-hook-form + Zod, react-query, Sentry, i18next, FullCalendar, Maestro for E2E**.
- Refactored the mobile calendar logic (month/year picker, swap buttons), attachment management, BottomSheet flows, GridList instead of FlatList for performance, tests with jest-expo + Testing Library.
- Multi-environment builds (development / staging / production) with EAS, web deploy via Docker for the companion backoffice.

#### BS-FOOD (enterprise food safety app, an evolving legacy product)

- "Scheda" (record sheet) feature extensions (new types, validation logic, navigation), Expo + RN maintenance, cross-version UI fixes.

#### Microfrontend Federation (BS-SAFE-MODULES-MF)

- **Nx 22 + React 19 + Module Federation + React Bridge** architecture to expose microfrontends (`payments`, `remoteStore`) also consumed by legacy hosts on **React 16** (BS-Food). Stack: **shared Zustand vanilla store, SWR + Axios, MUI + Tailwind, Jest + RTL**. Deployed on S3 + CloudFront with versioned `remoteEntry.js` files.

#### Carrefour Audit (fullstack PoC)

- Internal audit platform with a ticket workflow (`OPEN → SUBMITTED → VALIDATED → CLOSED`), corrective tasks with due dates, attachments, automatic notifications, L1/L2/L3 roles.
- Stack: **Vite + React + TS + Tailwind + TanStack Query** (FE), **Next.js API Routes + Prisma + SQLite/Postgres + Zod** (BE) in a pnpm monorepo.

#### IoT Cold-chain (BS-IOT-COMPLIANCE)

- **Conceived and built the company's IoT solution end-to-end** for monitoring the temperature of fridges and cold rooms: **scouting and selection of the probe and the hardware supplier**, device management flow in the Java backend (registration, auto-assignment to the department, client-side grants, mocks for dev), compliance logic (thresholds, alerts, non-conformities in the HACCP flows), `iot-compliance` release on EKS — all the way to the **physical on-site installation of the probes** in the stores.

#### Copilot AI (BS-COPILOT)

- **Spring Boot 3.4 + Java 17** microservice + **Next.js 15 + AI SDK + assistant-ui + OpenAI** frontend for an assistant integrated into the products.

#### BS-AUDIT (legacy)

- Maintenance of the Spring Boot 2.3 / Java 8 backend and the CRA + MUI v4 frontend.

#### Infrastructure (DevOps / Platform)

- **Multi-account AWS Terraform** (`bs-infra-core`): AWS Organizations, `management / audit / dev / staging / prod` accounts, centralized CloudTrail, IAM SSO, VPC / RDS / Redis / ECR / Bastion / EKS modules, typed CodePipeline pipelines (Java, MFE, SPA, Python, DB migration, deploy), monitoring (rds-monitoring, eks-node-monitoring, eks-eol-notifier).
- **EKS deployment** (`bs-eks-deployment`): reusable `eks-release-template` Terraform module for all Kubernetes releases, Helm, External Secrets Operator, AWS Load Balancer Controller, SigNoz dashboards, per-env ConfigMap/Secret. Owner of all the cluster's releases (auth, auditlog, conad-be, conad-fe, food, food-fe, haccpagent, payments, iot-compliance, copilot, MFE, web apps).
- **Multi-stage Docker** for all Java services (build with Maven 3.8 + OpenJDK 8/17, runtime on `eclipse-temurin-jre`, built-in OTEL agent, non-root user, `UseContainerSupport` + `MaxRAMPercentage` JVM tuning).
- **CI/CD with Bitbucket Pipelines** + automatic EAS submit for the mobile apps.

#### Other side projects / internal R&D

- **Biodread Digitizer** (personal / internal PoC): **NestJS + BullMQ + Prisma + Redis** backend that digitizes arbitrary PDFs by extracting structured parameters via **Claude Opus** (Anthropic), with a **multimodal vision** fallback when the machine-readable text is insufficient, retry/backoff, mock mode for zero-cost development.

---

### 🔵 Rexolcom — Software Engineer (later Senior)

**2018 — May 2025** · Italy

7 years as an engineer on enterprise products, mainly in **food safety / HACCP / compliance**, on the same products I then continued to evolve at Biorsaf (BS-FOOD, BS-AUDIT, BS-CONAD, BS-SAFE app). Progressive growth from targeted FE/mobile contributions to ownership of complete fullstack features and technical mentoring.

**Daily stack:** React 16 + MUI v4 + react-table v6 + react-router 5, Expo SDK ≤51 + React Native ≤0.74, Spring Boot 2.3 + Java 8 + Hibernate, PostgreSQL, AWS S3, Bitbucket.

**Highlights:**

- Development and maintenance of **React Native field apps** distributed to enterprise clients (HACCP consultants, food business operators, supermarket chains), with offline-tolerant flows, document management (PDFs, photos, signatures), camera, push notifications, deep linking.
- CRA backoffice for managing commercial establishments, customized HACCP manuals, compliance checks, log generators, subscription management, PayPal integration.
- Server-side PDF generation (custom HACCP manuals per client, non-conformity logs, inspection reports) with Thymeleaf templates + PDFBox.
- Integrations with IoT devices for fridge/temperature monitoring.
- Migration of parts of the storage from the local filesystem to AWS S3.
- Code review, mentoring of junior developers, definition of FE/BE standards.

---

## Technical skills

### Mobile

- **React Native + Expo** (SDK 51 → 53, RN 0.74 → 0.79) — deep specialization
- expo-router v5, React Navigation v6/v7
- NativeWind 4 / Tailwind, react-native-paper, MUI mobile patterns
- react-native-mmkv, AsyncStorage, expo-secure-store
- react-native-reanimated 4, gesture-handler, BottomSheet (gorhom), keyboard-controller
- expo-camera, expo-image-picker, expo-notifications, expo-file-system, expo-sharing
- react-native-pdf, react-native-webview
- EAS Build (local + cloud), EAS Submit, multi-variant (dev/staging/prod), APK/IPA builds
- Sentry, i18next, react-i18next
- Testing: jest-expo, Testing Library RN, Maestro for E2E

### Frontend Web

- **React 19** + modern Hooks (`use`, `useActionState`, `useOptimistic`)
- **TanStack ecosystem**: Router, Query v5, Table v8, Form, Start
- **Next.js 15** (App Router, Turbopack, AI SDK)
- **Module Federation** (Nx 22 + React Bridge)
- **TypeScript strict** (no `any`, no casts, `satisfies` over `as`)
- shadcn/ui + Radix primitives, Tailwind v4 (CSS-first), MUI v4/v5, NativeWind
- **Zod v4** for schemas/validation, **react-hook-form** / TanStack Form
- **Zustand** (client/persist/vanilla), SWR, axios with interceptors
- Vite 7, Webpack (Module Federation), legacy CRA
- Testing: Vitest, Playwright, Jest + RTL
- Design systems, brand theming, accessibility (Radix + ARIA), dark mode
- Generic server-side data tables with pagination/sort/filter via search params

### Backend

- **Spring Boot 2.3 / 3.4**, **Java 8 / 17**
- JPA/Hibernate, Spring Data REST, Flyway, ShedLock (distributed schedulers)
- Spring Security, OAuth2 Resource Server, JWT (jjwt)
- AWS SDK v2 (S3, STS, SSO) with **IRSA**
- PDF generation: PDFBox, OpenHTMLToPDF, JSoup, Thymeleaf
- Push: expo-server-sdk, PayPal Checkout SDK
- Springdoc OpenAPI, Spring Retry, WebFlux
- Testcontainers (Postgres) for integration tests
- HikariCP read/write splitting, graceful shutdown, container-aware JVM tuning
- Maven multi-module monorepo (parent + shared libs)
- **Node.js / NestJS** + BullMQ + Prisma + Redis (async workers, job queues)
- LLM integration: Anthropic Claude (text + vision), OpenAI via AI SDK

### Cloud / DevOps

- **AWS**: EKS, S3, IAM (IRSA, SSO), VPC, RDS Postgres, ElastiCache Redis, ECR, CloudTrail, AWS Organizations multi-account, CodePipeline, CloudFront, ACM, Route 53
- **Kubernetes**: Deployment, Service, Ingress, ServiceAccount, ConfigMap, Secret, HPA, probes, External Secrets Operator, AWS Load Balancer Controller, Helm
- **Terraform** (>=1.5): reusable modules, S3 remote state, multi-account stacks, chicken-and-egg backend bootstrap
- **Docker** multi-stage, distroless/jre images, OTEL agent injection
- **Observability**: OpenTelemetry (Java autoinstrumentation), SigNoz, custom dashboards
- **CI/CD**: Bitbucket Pipelines, EAS, typed build pipelines per language (Java/Python/SPA/MFE)

### Databases

- PostgreSQL (production, replica, transaction routing)
- SQLite (dev), Prisma, JPA queries, native SQL, indexes, dump/restore

### Tooling / Workflow

- Git (trunk-based + feature branches + PR review), Bitbucket
- Cursor / Claude Code, MCP (Atlassian, Context7, Stripe, Figma)
- Monorepo: pnpm workspaces, Nx 22, Maven multi-module
- Conventional commits, Husky, lint-staged, Prettier, ESLint flat config, TypeScript strict

---

## Languages

- **Italian** — native speaker
- **English** — Excellent (codebase, docs, reviews and tooling all in English)

---

## Soft skills

- End-to-end ownership: from Figma to the pod in production
- Product & delivery: company-wide PO (coordinated a team of 10+), current Scrum Master, a 650-store product run completely on my own
- Beyond software: IoT solution conceived end-to-end, from choosing the probe and supplier to the physical on-site installation
- Able to modernize legacy products without interrupting the business (the Conad backoffice rewrite is the most recent case)
- At ease both in a Spring monolith and in microservices + microfrontends
- Constructive code review, allergic to unjustified "magic code"

---

## Availability

- **Work:** remote preferred, hybrid OK, full-time
- **Travel:** negotiable for specific projects
- **Roles of interest:** Senior Fullstack, Mobile Lead (RN/Expo), Frontend Architect, Platform / Cloud Engineer, Tech Lead / Product Engineer

---

_Latest version at [leonardochiaramonti.is-a.dev](https://leonardochiaramonti.is-a.dev)._
