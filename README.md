# CloudShield – Cloud Security Posture Management Platform

CloudShield is a Cloud Security Posture Management (CSPM) platform designed to help organizations monitor their AWS infrastructure, identify security misconfigurations, assess cloud security posture, and understand potential security risks through AI-powered explanations and recommendations.

The platform provides centralized visibility into cloud resources, security findings, account connections, and security posture through an interactive dashboard.

**Live Application:** https://cloud-shield-tau.vercel.app

**Backend API:** https://cloudshield-backend-wv63.onrender.com

**GitHub Repository:** https://github.com/Vaibhvee012/CloudShield

---

## Table of Contents

1. [Overview](#overview)
2. [Problem Statement](#problem-statement)
3. [Key Features](#key-features)
4. [Technology Stack](#technology-stack)
5. [System Architecture](#system-architecture)
6. [Application Workflow](#application-workflow)
7. [AWS Integration](#aws-integration)
8. [Security Findings and Posture Management](#security-findings-and-posture-management)
9. [AI-Powered Security Insights](#ai-powered-security-insights)
10. [Database Architecture](#database-architecture)
11. [Project Structure](#project-structure)
12. [Getting Started](#getting-started)
13. [Environment Variables](#environment-variables)
14. [Running the Application](#running-the-application)
15. [API Overview](#api-overview)
16. [Deployment](#deployment)
17. [Security Considerations](#security-considerations)
18. [Screenshots](#screenshots)
19. [Testing](#testing)
20. [Future Improvements](#future-improvements)
21. [Contributing](#contributing)
22. [License](#license)
23. [Author](#author)

---

## Overview

CloudShield is a web-based Cloud Security Posture Management platform that provides centralized monitoring and visibility into AWS cloud infrastructure.

Managing cloud infrastructure involves configuring multiple services, resources, permissions, and security settings. Incorrect configurations can expose sensitive information, introduce vulnerabilities, and increase the risk of unauthorized access.

CloudShield addresses these challenges by connecting AWS accounts, discovering cloud resources, analyzing their security configurations, and presenting actionable security information through a centralized dashboard.

The platform combines traditional backend security analysis with AI-powered explanations to make security findings easier to understand and act upon.

### What is CSPM?

Cloud Security Posture Management (CSPM) refers to the continuous monitoring and assessment of cloud infrastructure to identify security misconfigurations, compliance risks, and potential vulnerabilities.

CSPM solutions help organizations:

- Identify insecure cloud configurations.
- Monitor cloud infrastructure.
- Detect potential security risks.
- Prioritize security findings.
- Improve cloud security visibility.
- Maintain a stronger security posture.

CloudShield aims to simplify these activities through a centralized and user-friendly interface.

---

## Problem Statement

Organizations increasingly rely on cloud platforms such as AWS to host applications, databases, storage systems, and business-critical infrastructure.

However, managing cloud security manually can become difficult as infrastructure grows.

Common challenges include:

- Misconfigured cloud resources.
- Publicly accessible storage.
- Insecure resource configurations.
- Limited visibility across multiple cloud accounts.
- Difficulty prioritizing security findings.
- Lack of clear explanations for security issues.
- Time-consuming security reviews.

CloudShield addresses these challenges by providing a centralized platform for discovering AWS resources, identifying security findings, understanding risks, and monitoring overall cloud security posture.

---

## Key Features

### 1. User Authentication and Authorization

- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Protected application routes.
- Authenticated API requests.
- User-specific data access.

### 2. AWS Account Integration

- Connect AWS accounts to CloudShield.
- Configure AWS account and role information.
- Use AWS security credentials through the implemented AWS authentication flow.
- Retrieve temporary credentials through AWS STS when using role assumption.
- Support multiple AWS account connections where configured.
- View connected account information.
- Disconnect an AWS account without modifying actual AWS infrastructure.

### 3. AWS Resource Discovery

- Discover supported AWS resources.
- Retrieve resource information from connected accounts.
- Store discovered resource information in PostgreSQL.
- Display cloud resources through a centralized interface.
- Monitor resource health and security-related information.

### 4. Security Posture Dashboard

- Centralized security dashboard.
- Overall security posture score.
- Security findings overview.
- Severity-based findings summary.
- Resource inventory overview.
- Security status visualization.
- Charts and graphical representations.

### 5. Security Findings

- Identify supported cloud security misconfigurations.
- Classify findings by severity.
- Display relevant resource information.
- Track security finding details.
- Provide visibility into potential cloud security risks.

### 6. AI-Powered Security Insights

- Generate explanations for supported security findings.
- Provide contextual security recommendations.
- Help users understand the potential impact of misconfigurations.
- Present technical security information in a more understandable format.

### 7. Remediation Management

- Manage supported remediation actions.
- Track remediation-related information.
- Maintain records of remediation activities.

The actual remediation capabilities depend on the operations implemented for each supported finding.

### 8. Audit Logging

- Record relevant application activities.
- Maintain audit information for supported operations.
- Provide visibility into important account and security-related actions.

### 9. Email Notifications

- Email notification integration using Resend.
- Notification preferences.
- Security-related email alerts for supported events.
- Notification management through application settings.

### 10. AWS Account Disconnection

- Disconnect an AWS account from CloudShield.
- Require user confirmation before disconnection.
- Remove the selected CloudShield connection and its associated application data according to the implemented cleanup logic.
- Preserve other connected accounts.
- Allow users to connect another AWS account afterward.

Disconnecting an account does not delete actual AWS resources, IAM users, IAM roles, or permissions.

---

## Technology Stack

CloudShield uses a modern full-stack architecture.

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Data Fetching | TanStack Query |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Backend | Node.js, Express.js, TypeScript |
| Validation | Zod |
| Authentication | JWT, bcrypt |
| Security Middleware | Helmet, CORS |
| Logging | Pino |
| Database | PostgreSQL |
| ORM | Prisma |
| Cloud Integration | AWS SDK |
| AWS Authentication | AWS STS |
| AI Integration | Google Gemini |
| Email Service | Resend |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Database Hosting | Neon PostgreSQL |

---

## System Architecture

CloudShield follows a client-server architecture with separate frontend and backend applications.

The frontend communicates with the backend through REST APIs. The backend handles authentication, business logic, database operations, AWS integration, security analysis, AI services, and notifications.

### Architecture Diagram

```mermaid
flowchart TD
    U[User] --> FE[React Frontend]
    FE --> API[Express REST API]

    API --> AUTH[Authentication and Authorization]
    API --> DB[(PostgreSQL Database)]

    API --> AWS[AWS Integration Service]
    AWS --> STS[AWS STS]
    STS --> CLOUD[AWS Account]

    CLOUD --> DISC[Resource Discovery]
    DISC --> ANALYSIS[Security Analysis]

    ANALYSIS --> FINDINGS[Security Findings]
    FINDINGS --> AI[Gemini AI Service]
    FINDINGS --> SCORE[Security Posture Score]

    AI --> RECOMMENDATIONS[Security Explanations and Recommendations]

    API --> AUDIT[Audit Logging]
    API --> EMAIL[Email Notifications]

    FINDINGS --> DB
    SCORE --> DB
    RECOMMENDATIONS --> DB

    DB --> API
    API --> FE
```

### Architecture Components

**Frontend Layer**

The React frontend provides the user interface for authentication, dashboards, AWS account management, resource inventory, findings, settings, and notifications.

**Backend Layer**

The Express backend manages application logic, authentication, API requests, AWS integration, database operations, and external service communication.

**Database Layer**

PostgreSQL stores application data, including user information, AWS connection information, discovered resources, security findings, and other supported application records.

**Cloud Integration Layer**

AWS SDK services communicate with connected AWS accounts to retrieve supported infrastructure information.

**AI Layer**

The Gemini integration helps generate explanations and recommendations for supported security findings.

---

## Application Workflow

The typical CloudShield workflow is as follows:

1. A user registers or logs into CloudShield.
2. The authenticated user accesses the security dashboard.
3. The user connects an AWS account.
4. AWS connection details and role permissions are configured.
5. CloudShield establishes the AWS connection using its implemented authentication mechanism.
6. The backend discovers supported AWS resources.
7. Resource information is synchronized with the application database.
8. Security analysis evaluates supported resource configurations.
9. Security findings are generated and classified.
10. The dashboard displays the security posture and findings.
11. AI-powered services help explain supported findings and provide recommendations.
12. Users review security information and available remediation actions.
13. Relevant application activities are recorded through audit logging.
14. Supported security events can trigger email notifications.
15. Users can disconnect an AWS account or connect another account through Settings.

---

## AWS Integration

CloudShield integrates with Amazon Web Services to retrieve information about connected cloud infrastructure.

The integration uses the AWS SDK and the configured AWS authentication mechanism.

### AWS Account Connection

Users can connect their AWS accounts by providing the required account and role information through the application.

The backend validates the connection information and establishes access to the AWS account.

### AWS STS Role Assumption

Where role assumption is configured, CloudShield uses AWS Security Token Service (STS) to obtain temporary credentials.

The general workflow is:

1. The user configures the required IAM role in AWS.
2. The backend receives the AWS connection details.
3. The backend uses its configured AWS credentials to request role assumption.
4. AWS STS validates the request and trust relationship.
5. Temporary credentials are returned.
6. CloudShield uses the temporary credentials to access supported AWS services.

Temporary credentials reduce the need to use long-term credentials for every AWS service request.

### IAM Permissions

CloudShield should be configured with the minimum permissions required for its supported discovery operations.

The AWS SecurityAudit managed policy can be used as a read-oriented starting point for security auditing, subject to the actual services and permissions required by the application.

Users should review IAM permissions before connecting an account and follow the principle of least privilege.

### AWS Account Disconnection

CloudShield provides an option to disconnect an AWS account from the Settings page.

The disconnection process:

- Requires confirmation from the user.
- Removes the selected application connection.
- Handles associated synchronized data according to the application's cleanup logic.
- Prevents the selected connection from being used for future synchronization.
- Preserves other AWS connections belonging to the same user.

**Important:** Disconnecting an account from CloudShield does not delete or modify the customer's AWS infrastructure, IAM users, IAM roles, or IAM policies.

---

## Security Findings and Posture Management

CloudShield analyzes supported AWS resource configurations to identify potential security risks.

Security findings provide users with visibility into misconfigurations and areas that may require attention.

### Finding Information

Depending on the implemented finding type, a finding can contain:

- Finding title.
- Description.
- Severity.
- Associated AWS resource.
- Security-related details.
- Finding status.
- Recommended actions.

### Severity Classification

CloudShield uses severity classifications to help users prioritize security issues.

| Severity | Description |
|---|---|
| Critical | High-priority security issue requiring immediate attention |
| High | Significant security risk that should be addressed promptly |
| Medium | Security issue that should be reviewed and resolved |
| Low | Lower-priority security concern |

The exact severity assigned depends on the implemented security checks.

### Security Posture Score

The dashboard provides an overall security posture score to help users understand the security status of their connected infrastructure.

The score is based on the security evaluation implemented in the backend.

It should be interpreted as an application-level security indicator rather than a certification of complete AWS security or compliance.

---

## AI-Powered Security Insights

CloudShield integrates Google Gemini to assist users in understanding security findings.

Traditional security checks identify conditions that may represent security risks. However, understanding why a configuration is dangerous and what should be done next can be difficult for users.

The AI integration helps bridge this gap.

### AI Capabilities

- Explain supported security findings in natural language.
- Describe potential security implications.
- Generate contextual recommendations.
- Make technical security information easier to understand.

### AI Workflow

1. The backend identifies a supported security finding.
2. Relevant finding information is prepared for the AI service.
3. The configured Gemini model processes the request.
4. The AI service generates an explanation or recommendation.
5. The backend returns the result to the frontend.

Security detection and AI-generated explanations are separate responsibilities. AI-generated recommendations should be reviewed before being applied to production infrastructure.

---

## Database Architecture

CloudShield uses PostgreSQL as its relational database and Prisma ORM for database access and schema management.

The database stores information required for authentication, AWS connections, cloud resources, security findings, remediation tracking, and other application functionality.

The exact models and relationships are defined in:

`Backend/prisma/schema.prisma`

### Database Responsibilities

- User account management.
- AWS connection management.
- Cloud resource persistence.
- Security finding persistence.
- Remediation records.
- Audit information.
- Notification preferences and related records.

### Database Design

The application uses relational data modeling to associate users with their AWS connections and connection-specific cloud security information.

The database schema should be treated as the authoritative reference for the exact model names, fields, relationships, and deletion behavior.

---

## Project Structure

The repository is organized into separate frontend and backend applications.

```text
CloudShield/
|
|-- Backend/
|   |
|   |-- prisma/
|   |   |-- schema.prisma
|   |   |-- migrations/
|   |
|   |-- src/
|   |   |-- controllers/
|   |   |-- routes/
|   |   |-- middleware/
|   |   |-- services/
|   |   |-- jobs/
|   |   |-- generated/
|   |   |-- app.ts
|   |   |-- server.ts
|   |
|   |-- package.json
|   |-- prisma.config.ts
|   |-- tsconfig.json
|   |
|-- Frontend/
|   |
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- hooks/
|   |   |-- assets/
|   |   |-- App.tsx
|   |   |-- main.tsx
|   |
|   |-- public/
|   |-- package.json
|   |-- vite.config.ts
|   |-- tailwind.config.js
|
|-- README.md
```

The structure above highlights the main application areas. Additional files and directories may exist in the repository.

---

## Getting Started

Follow these instructions to run CloudShield locally.

### Prerequisites

Install the following:

- Node.js
- npm
- Git
- PostgreSQL or a Neon PostgreSQL database
- An AWS account for AWS integration
- Google Gemini API key if AI functionality is enabled
- Resend API key if email notifications are enabled

### 1. Clone the Repository

```bash
git clone https://github.com/Vaibhvee012/CloudShield.git
```

Navigate into the project:

```bash
cd CloudShield
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Configure the backend environment variables using the project's environment example file.

### 3. Database Setup

Configure the PostgreSQL connection strings.

Generate the Prisma Client:

```bash
npx prisma generate
```

Apply database migrations using the existing migration history:

```bash
npx prisma migrate deploy
```

For local development where new migrations are being created, use the development migration workflow configured for the project.

### 4. Frontend Setup

Open another terminal from the project root:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Create and configure the frontend environment file.

### 5. Start the Application

Start the backend and frontend in separate terminals using the commands described below.

---

## Environment Variables

CloudShield uses environment variables to configure database connections, authentication, cloud integration, AI services, email delivery, and frontend-backend communication.

The following are the principal configuration variables. Verify the exact names and required status against the environment example files in the repository.

### Backend Environment

| Variable | Description |
|---|---|
| `NODE_ENV` | Application environment |
| `PORT` | Backend server port |
| `DATABASE_URL` | PostgreSQL pooled connection URL |
| `DIRECT_URL` | Direct PostgreSQL connection URL, where required |
| `JWT_SECRET` | Secret used for JWT signing and verification |
| `FRONTEND_URL` | Frontend origin allowed by CORS |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GEMINI_MODEL` | Configured Gemini model |
| `GEMINI_TIMEOUT_MS` | AI request timeout |
| `AWS_ACCESS_KEY_ID` | AWS access key used by the configured backend authentication flow |
| `AWS_SECRET_ACCESS_KEY` | Corresponding AWS secret key |
| `AWS_REGION` | Default AWS region |
| `AWS_ROLE_ARN` | Configured AWS role ARN, if required |
| `RESEND_API_KEY` | Resend API key for email delivery |
| `EMAIL_FROM` | Verified sender email address |

Additional authentication rate-limit or application-specific variables may be required by the current implementation.

### Frontend Environment

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

Example frontend configuration:

```env
VITE_API_URL=http://localhost:5000/api
```

Example production configuration:

```env
VITE_API_URL=https://cloudshield-backend-wv63.onrender.com/api
```

### Environment Security

- Never commit `.env` files to GitHub.
- Never expose AWS secret access keys in frontend code.
- Never expose Gemini or Resend API keys in frontend code.
- Use strong secrets for JWT authentication.
- Configure production environment variables through the hosting provider's environment settings.
- Use separate development and production credentials.

---

## Running the Application

### Start Backend

From the `Backend` directory, use the scripts configured in `Backend/package.json`.

The production build and start commands are:

```bash
npm run build
npm start
```

For local development, use the development script configured in the backend package.json.

The backend runs on:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### Start Frontend

From the `Frontend` directory:

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

### Build Frontend

```bash
npm run build
```

---

## API Overview

CloudShield exposes REST APIs through its Express backend.

The API base URL for local development is:

```text
http://localhost:5000/api
```

The production API base URL is:

```text
https://cloudshield-backend-wv63.onrender.com/api
```

The following categories describe the application's API responsibilities. Refer to the backend route files for the authoritative list of implemented endpoints.

| Category | Responsibility |
|---|---|
| Authentication | User registration, login, and authentication |
| Dashboard | Dashboard security information and summaries |
| AWS Connections | Connect, retrieve, and disconnect AWS accounts |
| AWS Synchronization | Trigger and monitor AWS synchronization |
| Resources | Retrieve discovered AWS resources |
| Findings | Retrieve and manage security findings |
| Remediation | Manage supported remediation operations |
| AI Services | Generate security explanations and recommendations |
| Audit Logs | Retrieve supported audit records |
| Notifications | Manage notification preferences and email-related functionality |

### AWS Connection Management

The AWS connection API supports account management.

**Disconnect an AWS account**

```http
DELETE /api/aws/connections/:connectionId
```

Authentication is required.

The endpoint disconnects the selected AWS connection belonging to the authenticated user.

The exact request and response formats should be verified in the backend route and controller implementation.

---

## Deployment

CloudShield is deployed using separate hosting services for its frontend, backend, and database.

### Frontend – Vercel

The React frontend is deployed on Vercel.

**Production URL:**

https://cloud-shield-tau.vercel.app

Configuration:

- Framework: Vite
- Root Directory: `Frontend`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

Environment variable:

```env
VITE_API_URL=https://cloudshield-backend-wv63.onrender.com/api
```

### Backend – Render

The Express backend is deployed on Render.

**Production URL:**

https://cloudshield-backend-wv63.onrender.com

Configuration:

- Root Directory: `Backend`
- Build Command: `npm install && npx prisma generate && npm run build`
- Start Command: `npm start`

Production environment variables are configured through Render's environment settings.

### Database – Neon PostgreSQL

CloudShield uses PostgreSQL hosted on Neon.

The database connection configuration is provided through the backend environment variables.

The application uses Prisma migrations to manage database schema changes.

### Production Health Check

The backend health endpoint is:

https://cloudshield-backend-wv63.onrender.com/api/health

---

## Security Considerations

CloudShield incorporates multiple security-related practices.

### Application Security

- JWT-based authentication.
- Password hashing using bcrypt.
- Protected backend routes.
- Request validation using Zod.
- HTTP security headers using Helmet.
- Configurable CORS restrictions.
- Server-side handling of sensitive credentials.
- Structured application logging.

### AWS Security

- AWS credentials are maintained on the backend.
- AWS role assumption is used where configured.
- Temporary credentials are used for role-based access.
- IAM permissions should follow least-privilege principles.
- Disconnection is limited to the CloudShield integration.
- The application should not require unnecessary write permissions for read-only discovery operations.

### Data Security

- User-specific authorization checks.
- Database-backed application records.
- Environment-based secret management.
- Audit logging for supported activities.

CloudShield is a security monitoring application and should not be interpreted as a guarantee that connected AWS infrastructure is completely secure.

---

## Screenshots

Screenshots of the application can be added to the repository to demonstrate the user interface and functionality.

Suggested screenshots:

| Screenshot | Description |
|---|---|
| Landing Page | CloudShield introduction and platform overview |
| Authentication | Login and registration pages |
| Dashboard | Security posture overview |
| AWS Connections | Connected AWS account information |
| Resource Inventory | Discovered AWS resources |
| Security Findings | Security issues and severity classification |
| AI Insights | AI-generated explanations and recommendations |
| Remediation | Supported remediation workflows |
| Audit Logs | Application activity records |
| Settings | AWS connections and notification preferences |

Suggested directory:

```text
docs/
|
|-- screenshots/
    |-- landing-page.png
    |-- dashboard.png
    |-- aws-connections.png
    |-- resources.png
    |-- findings.png
    |-- ai-insights.png
    |-- remediation.png
    |-- settings.png
```

Add screenshot links after placing the corresponding image files in the repository.

---

## Testing

CloudShield includes backend and frontend build workflows.

### Backend

From the `Backend` directory:

```bash
npm run build
```

Run the test suite using the configured test script:

```bash
npm test
```

### Frontend

From the `Frontend` directory:

```bash
npm run build
```

Testing should cover:

- Authentication.
- AWS account connection.
- AWS resource discovery.
- Security findings.
- Dashboard data.
- AI integrations.
- Account disconnection.
- User-specific access control.
- Notification functionality.

Automated test coverage depends on the tests currently implemented in the repository.

---

## Future Improvements

Potential areas for further development include:

- Support for additional cloud providers such as Azure and Google Cloud.
- Expanded cloud security checks.
- Compliance framework mapping.
- More detailed security posture analytics.
- Advanced security trend visualization.
- Scheduled security assessments.
- Improved remediation automation.
- Role-based access control.
- Advanced audit reporting.
- Security alert integrations.
- Exportable security assessment reports.
- More comprehensive automated testing.

These are potential improvements and should not be considered existing functionality unless implemented.

---

## Contributing

Contributions, suggestions, and bug reports are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test the changes locally.
5. Commit your changes.
6. Open a pull request.

Example:

```bash
git checkout -b feature/your-feature-name
git add .
git commit -m "feat: describe your changes"
git push origin feature/your-feature-name
```

---

## License

No license has been specified in this README. Refer to the repository's `LICENSE` file, if present, for the applicable licensing terms.

---

## Author

**Vaibhvee Prakash**

- GitHub: https://github.com/Vaibhvee012
- LinkedIn: https://www.linkedin.com/in/vaibhvee-prakash-901ba7289
- Portfolio: https://vaibhvee-portfolio.vercel.app/

---

## Acknowledgements

CloudShield was developed as a full-stack cloud security project to explore cloud infrastructure monitoring, AWS integration, security posture management, backend architecture, and AI-assisted security analysis.

The project combines modern web technologies, cloud services, database management, and AI integration to provide a centralized approach to understanding and monitoring AWS cloud security.

**CloudShield – Simplifying Cloud Security Visibility and Management.**