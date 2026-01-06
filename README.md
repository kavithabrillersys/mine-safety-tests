# Mine Safety Test Automation Framework

Comprehensive end-to-end test automation framework for Mine Safety application using TypeScript and Playwright.

## 📋 Table of Contents

* [Overview](#overview)
* [Project Structure](#project-structure)
* [Prerequisites](#prerequisites)
* [Installation](#installation)
* [Configuration](#configuration)
* [Running Tests](#running-tests)
* [Test Reports](#test-reports)
* [Features](#features)
* [Development Guidelines](#development-guidelines)
* [Contributing](#contributing)

## 🎯 Overview

This framework provides comprehensive E2E testing for the Mine Safety application with:

**UI Tests (Playwright + TypeScript):**

* ✅ Root Admin authentication and organization management
* ✅ Super Admin authentication, employee management, and site management
* ✅ Forms management with PDF generation (MSHA Form 5000)
* ✅ API cleanup integration for test data isolation
* ✅ Security testing (SQL injection, XSS prevention)

**Tech Stack:**

* **TypeScript** 5.9.3 - Type-safe test development
* **Playwright** 1.57.0 - UI test automation
* **pdf-parse** 2.4.5 - PDF content validation
* **Node.js** 18+ - Runtime environment

## 📁 Project Structure

```
mine-safety-tests/
│
├── .github/
│   └── workflows/
│       └── playwright.yml           # CI/CD workflow (Chromium only)
│
├── ui-tests/
│   ├── rootadmin/                   # Root Admin Tests
│   │   ├── e2e/
│   │   │   └── auth/
│   │   │       ├── login.spec.ts
│   │   │       └── Organizations.spec.ts
│   │   └── pages/
│   │       └── auth/
│   │           ├── LoginPage.ts
│   │           └── OrganizationsPage.ts
│   │
│   ├── superadmin/                  # Super Admin Tests
│   │   ├── e2e/
│   │   │   └── auth/
│   │   │       ├── login.spec.ts
│   │   │       ├── Employees.spec.ts
│   │   │       └── sites.spec.ts
│   │   └── pages/
│   │       └── auth/
│   │           ├── LoginPage.ts
│   │           ├── EmployeesPage.ts
│   │           └── SitesPage.ts
│   │
│   ├── forms/                       # Forms Tests
│   │   ├── e2e/
│   │   │   └── auth/
│   │   │       └── msha5000.spec.ts
│   │   ├── pages/
│   │   │   └── auth/
│   │   │       └── msha5000Page.ts
│   │   └── downloads/               # Downloaded PDFs (gitignored)
│   │       └── MSHA_5000_*.pdf
│   │
│   ├── fixtures/                    # Test data
│   │   └── auth/
│   │       └── testData.ts
│   │
│   └── utils/                       # Shared utilities
│       ├── apiHelpers.ts            # API helper for cleanup
│       ├── testHelpers.ts           # Test utilities
│       └── logger.ts                # Logger utility
│
├── reports/                         # Test reports (auto-generated)
│   ├── test-results.json
│   └── html-report/
│       └── index.html
│
├── test-results/                    # Playwright artifacts
│   └── .last-run.json
│
├── screenshots/                     # Test failure screenshots
│   └── tc_login_*/
│
├── logs/                           # Execution logs (gitignored)
│   └── test-YYYY-MM-DD.log
│
├── node_modules/                   # Dependencies (not in git)
│
├── .env                            # Environment variables (not in git)
├── .gitignore                      # Git ignore rules
├── package.json                    # Project dependencies
├── package-lock.json               # Locked dependencies
├── playwright.config.ts            # Playwright configuration
├── tsconfig.json                   # TypeScript configuration
├── eslint.config.js                # ESLint configuration
└── README.md                       # This file
```

## ✅ Prerequisites

* **Node.js** >= 18.x
* **npm** >= 9.x
* **Git**
* **Basic TypeScript knowledge**

## 🚀 Installation

### 1. Clone the repository

```bash
git clone <https://github.com/kavithabrillersys/mine-safety-tests.git>
cd mine-safety-tests
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install chromium
```

## ⚙️ Configuration

### Create a `.env` file in the project root:

```env
# Application URL
BASE_URL=https://your-application-url

# Root Admin Credentials
ROOT_ADMIN_EMAIL=your-root-admin-email
ROOT_ADMIN_PASSWORD=your-root-admin-password

# Super Admin Credentials
SUPER_ADMIN_EMAIL=your-super-admin-email
SUPER_ADMIN_PASSWORD=your-super-admin-password

# Test Configuration
DEFAULT_TIMEOUT=30000
HEADLESS=false

# Browser Configuration
VIEWPORT_WIDTH=1280
VIEWPORT_HEIGHT=720

# Test Environment
TEST_ENV=your-environment
```

> **Important:** Never commit the `.env` file. It is already included in `.gitignore`.

## 🧪 Running Tests

### Run by Project

```bash
# Root Admin Tests
npx playwright test --project=rootadmin

# Super Admin Tests
npx playwright test --project=superadmin

# Forms Tests
npx playwright test --project=forms

# Run ALL tests
npx playwright test
```

### Run Specific Tests

```bash
# Run employee management tests
npx playwright test Employees.spec.ts

# Run MSHA form tests
npx playwright test msha5000.spec.ts

# Run organization tests
npx playwright test Organizations.spec.ts

# Run with headed browser
npx playwright test --headed

# Run with debug mode
npx playwright test --debug

# Run specific test by name
npx playwright test -g "Add a new Employee"
```

### Run by Browser

```bash
# Chromium
npx playwright test --project=chromium

# Firefox
npx playwright test --project=firefox

# WebKit
npx playwright test --project=webkit
```

## 📊 Test Reports

### View HTML Report

```bash
npx playwright show-report
```

### Reports Location

* `reports/html-report/` - Playwright HTML report
* `reports/test-results.json` - JSON test results
* `test-results/` - Screenshots, videos, traces
* `logs/` - Execution logs
* `ui-tests/forms/downloads/` - Downloaded PDFs

## 🔑 Key Features

### 1. Employee Management with API Cleanup

```typescript
// Automatic cleanup after tests
const employeeAPI = new EmployeeAPI(request);
await employeeAPI.getAuthToken(page);
await employeeAPI.deleteEmployees(['test-user@example.com']);
```

### 2. PDF Generation & Validation

```typescript
await form.fillSerialNumber('SN-12345');
await form.fillFullName('John Doe');
await form.clickGenerate();
```

### 3. Role-Based Test Organization

* **Root Admin**: Organization management
* **Super Admin**: Employees, sites, forms
* **Forms**: PDF generation and validation

## 💻 Development Guidelines

### Code Quality

```bash
npm run type-check
npm run lint
npm run lint:fix
```

### Coding Standards

* Page Object Model (POM)
* Descriptive test IDs
* Use `test.step()` for reporting
* Cleanup test data in hooks

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Follow coding standards
4. Ensure tests pass locally
5. Create a Pull Request

## 🔄 CI/CD Pipeline

* Runs on push and pull requests
* Chromium-only execution for speed
* HTML report and artifact uploads

## 🛠️ Technology Stack

| Component      | Technology     | Version |
| -------------- | -------------- | ------- |
| Language       | TypeScript     | 5.9.3   |
| Test Framework | Playwright     | 1.57.0  |
| PDF Parser     | pdf-parse      | 2.4.5   |
| Runtime        | Node.js        | 18+     |
| CI/CD          | GitHub Actions | Latest  |

## 📄 License

This project is proprietary and confidential.

---

**Status:** ✅ Production Ready | 🧪 25+ Tests | 🚀 CI/CD Enabled
