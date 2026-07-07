# GitHub Repository Explorer

A modern, highly optimized GitHub Repository Explorer built with **React**, **TypeScript**, **Vite**, and **Redux Toolkit (RTK)**. This application delivers a fluid user journey from initial account detection to full metadata grid analysis, backed by isolated End-to-End integration testing with **Cypress**.

---

## 🚀 How to Run Locally

### 1. Install Dependencies

Clone the private repository and pull the packages:

npm install

### 2. Start Development Server

npm run dev

The app runs locally at http://localhost:5173.

### 3. Run Automated Tests

Make sure your development server is running (npm run dev) before starting tests:

- Interactive UI Testing:

npm run cypress:open

- Headless Pipeline Execution:

npm run cypress:run

### Others:

#### Functionality:

- Landing Search -> Paginated Repository Grid -> Repository Detail View.

#### State Management:

- Centralized Server-State Management: Leverages Redux Toolkit to synchronize state.
- Async process with `createAsyncThunk`

#### User Interface & Responsive Design:

#### Error Handling & UX Safety

#### Automated Testing

- Cypress E2E framework
