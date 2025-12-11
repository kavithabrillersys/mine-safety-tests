# Mine Safety Test Automation Framework

Automated testing framework for Mine Safety application using Playwright.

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

- Authentication & Authorization
- User Management
- Security Testing (SQL Injection, XSS)
- Session Management

**Tech Stack:**

- **Playwright** - Test automation framework
- **Node.js** - Runtime environment
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📁 Project Structure

```
mine-safety-automation/
├── ui-tests/                  # UI test files
│   ├── e2e/                   # End-to-end tests
│   │   └── auth/              # Authentication tests
│   │       └── login.spec.js
│   ├── pages/                 # Page Object Models
│   │   └── auth/
│   │       └── LoginPage.js
│   ├── fixtures/              # Test data
│   │   └── auth/
│   │       └── testData.js
│   └── utils/                 # Helper utilities
│       ├── testHelpers.js
│       └── logger.js
├── api-tests/                 # API tests (future)
├── reports/                   # Test reports (auto-generated)
├── playwright.config.js       # Playwright configuration
├── eslint.config.js          # ESLint configuration
├── .prettierrc               # Prettier configuration
├── .env                      # Environment variables (not in git)
├── .gitignore                # Git ignore rules
└── package.json              # Dependencies
```

## ✅ Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- **Git**

## 🚀 Installation

1. **Clone the repository:**

```bash
   git clone <repository-url>
   cd mine-safety-automation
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
   BASE_URL=https://brillersys.net/minesafety
   ROOT_ADMIN_EMAIL=your-email@gmail.com
   ROOT_ADMIN_PASSWORD=your-password
   SUPER_ADMIN_EMAIL=super-admin@gmail.com
   SUPER_ADMIN_PASSWORD=super-password
   DEFAULT_TIMEOUT=30000
   HEADLESS=false
```

2. **Never commit `.env`** - It's already in `.gitignore`

## 🧪 Running Tests

### Run all tests:

```bash
npm test
```

### Run specific test file:

```bash
npx playwright test ui-tests/e2e/auth/login.spec.js
```

### Run with UI mode (interactive):

```bash
npx playwright test --ui
```

### Run in headed mode (see browser):

```bash
npx playwright test --headed
```

### Run specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run with debugging:

```bash
npx playwright test --debug
```

## 📊 Test Reports

### View HTML report:

```bash
npx playwright show-report
```

Reports are automatically generated in:

- `playwright-report/` - HTML report
- `test-results/` - Test artifacts (screenshots, videos, traces)

## 💻 Development Guidelines

### Code Quality

**Lint your code:**

```bash
npm run lint
```

**Format your code:**

```bash
npm run format
```

**Fix linting issues:**

```bash
npm run lint:fix
```

### Coding Standards

- Use **Page Object Model** for all pages
- Store test data in `fixtures/`
- Use meaningful test IDs (e.g., `TC_LOGIN_001`)
- Add proper error handling
- Avoid hardcoded waits (`page.waitForTimeout`)
- Use environment variables for credentials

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
- `chore`: Maintenance tasks
- `docs`: Documentation updates
- `test`: Test updates
- `refactor`: Code refactoring

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 Test Coverage

### Login Tests (20 test cases)

- ✅ Valid credentials (Root Admin, Super Admin)
- ✅ Invalid credentials
- ✅ Empty fields validation
- ✅ Security testing (SQL injection, XSS)
- ✅ Session management
- ✅ Remember me functionality

## 🔄 CI/CD Pipeline

This project uses GitHub Actions for continuous integration:
- Automated test execution on every push
- Playwright tests run on Node.js 20
- Test reports uploaded as artifacts

---

**Branch Workflow:** Always create feature branches and use Pull Requests!
