# Mine Safety Test Automation Framework

Comprehensive automated testing framework for Mine Safety application with TypeScript support for both UI and API tests.

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Test Reports](#test-reports)
- [Development Guidelines](#development-guidelines)
- [Contributing](#contributing)

## 🎯 Overview

This framework provides end-to-end testing for the Mine Safety application, covering:

**UI Tests (Playwright + TypeScript):**
- Authentication & Authorization
- User Management
- Security Testing (SQL Injection, XSS)
- Session Management

**API Tests (Mocha + Chai + TypeScript):**
- Organisation Management
- User APIs
- Site Management
- Form Templates & Submissions

**Tech Stack:**
- **TypeScript** 5.9.3 - Type-safe test development
- **Playwright** 1.57.0 - UI test automation
- **Mocha** 11.7.5 + **Chai** 6.2.1 - API test framework
- **Axios** - HTTP client for API tests
- **Faker.js** - Test data generation
- **ESLint** - Code linting
- **ts-node** - TypeScript execution

## 📁 Project Structure
```
mine-safety-tests/
├── ui-tests/                  # UI Tests (TypeScript + Playwright)
│   ├── e2e/                   # End-to-end UI tests
│   │   └── auth/
│   │       └── login.spec.ts
│   ├── pages/                 # Page Object Models
│   │   └── auth/
│   │       └── LoginPage.ts
│   ├── fixtures/              # UI test data
│   │   └── auth/
│   │       └── testData.ts
│   └── utils/                 # UI test utilities
│       ├── testHelpers.ts
│       └── logger.ts
├── api-tests/                 # API Tests (TypeScript + Mocha)
│   ├── e2e/                   # API test specs
│   │   └── organisation/
│   │       └── create-organisation.spec.ts
│   ├── pages/                 # API service layer
│   │   └── organisationService.ts
│   ├── fixtures/              # API test data
│   │   └── organisation.json
│   └── utils/                 # API test utilities
│       ├── apiClient.ts
│       ├── assertions.ts
│       ├── authHelper.ts
│       ├── config.ts
│       ├── dataGenerator.ts
│       └── logger.ts
├── reports/                   # Test reports (auto-generated)
├── logs/                      # Test execution logs
├── playwright.config.ts       # Playwright configuration
├── tsconfig.json             # TypeScript configuration
├── eslint.config.js          # ESLint configuration
├── .env                      # Environment variables (not in git)
└── package.json              # Dependencies
```

## ✅ Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- **Git**
- **TypeScript** knowledge (basic)

## 🚀 Installation

1. **Clone the repository:**
```bash
git clone https://github.com/brillersys/mine-safety-test-automation.git
cd mine-safety-test-automation
```

2. **Install dependencies:**
```bash
npm install
```

3. **Install Playwright browsers:**
```bash
npx playwright install
```

## ⚙️ Configuration

1. **Create `.env` file** in the project root:
```env
# UI Application URL
BASE_URL=https://brillersys.net/minesafety

# API Configuration
API_BASE_URL=http://localhost:8445
API_TIMEOUT=30000

# Test Credentials - ROOT ADMIN
ROOT_ADMIN_EMAIL=your-email@gmail.com
ROOT_ADMIN_PASSWORD=your-password

# Test Credentials - SUPER ADMIN
SUPER_ADMIN_EMAIL=super-admin@gmail.com
SUPER_ADMIN_PASSWORD=super-password

# API Test Credentials
TEST_USERNAME=test@example.com
TEST_PASSWORD=Test@1234

# Debug Settings
DEBUG=false
HEADLESS=false
```

2. **Never commit `.env`** - It's already in `.gitignore`

## 🧪 Running Tests

### UI Tests (Playwright)
```bash
# Run all UI tests
npm run test:ui

# Run with browser visible
npm run test:ui:headed

# Run with debugging
npm run test:ui:debug

# Run specific browser
npm run test:ui:chromium
npm run test:ui:firefox
npm run test:ui:webkit
```

### API Tests (Mocha)
```bash
# Run all API tests
npm run test:api

# Run organisation tests
npm run test:api:org
```

### Run All Tests
```bash
npm test
```

### TypeScript Type Checking
```bash
npm run type-check
```

## 📊 Test Reports

### View Playwright HTML report:
```bash
npm run report
```

Reports are automatically generated in:
- `reports/html-report/` - Playwright HTML report
- `test-results/` - Test artifacts (screenshots, videos, traces)
- `logs/` - Test execution logs

## 💻 Development Guidelines

### Code Quality
```bash
# Lint your code
npm run lint

# Fix linting issues
npm run lint:fix

# Type check
npm run type-check
```

### Coding Standards

**UI Tests:**
- Use **Page Object Model** pattern
- TypeScript for type safety
- Store test data in `ui-tests/fixtures/`
- Use meaningful test IDs (e.g., `TC_LOGIN_001`)

**API Tests:**
- Use **Service Layer** pattern (similar to Page Objects)
- TypeScript interfaces for request/response types
- Store test data in `api-tests/fixtures/`
- Use descriptive test names

**General:**
- Avoid hardcoded waits
- Use environment variables for credentials
- Add JSDoc comments for complex functions
- Handle errors gracefully

### Git Workflow

1. **Never push directly to `main`**
2. Create feature branch:
```bash
git checkout -b feature/your-feature-name
```

3. Make changes and commit:
```bash
git add .
git commit -m "feat: your feature description"
```

4. Push to remote:
```bash
git push origin feature/your-feature-name
```

5. Create Pull Request on GitHub
6. Merge after review

### Commit Message Format
```
type: description

- Detail 1
- Detail 2
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `chore`: Maintenance
- `docs`: Documentation
- `test`: Test updates
- `refactor`: Code refactoring

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 Test Coverage

### UI Tests: 21 test cases
- ✅ Valid credentials (Root Admin, Super Admin)
- ✅ Invalid credentials & validation
- ✅ Security testing (SQL injection, XSS)
- ✅ Session management
- ✅ Remember me functionality

### API Tests: Framework Ready
- ✅ Organisation CRUD operations
- ⏸️ Ready for additional API modules

## 🔄 CI/CD Pipeline

This project uses GitHub Actions for continuous integration:
- Automated test execution on every push
- TypeScript type checking
- Playwright and Mocha tests
- Test reports uploaded as artifacts

## 🛠️ Technology Stack

| Category | Technology | Version |
|----------|-----------|---------|
| Language | TypeScript | 5.9.3 |
| UI Testing | Playwright | 1.57.0 |
| API Testing | Mocha + Chai | 11.7.5 + 6.2.1 |
| HTTP Client | Axios | 1.13.2 |
| Test Data | Faker.js | 10.1.0 |
| Runtime | Node.js | 18+ |

---

**Current Status:** ✅ TypeScript migration complete | 🧪 18 tests passing

**Branch Workflow:** Always create feature branches and use Pull Requests!