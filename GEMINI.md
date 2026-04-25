# Project Overview: Crypto Market Frontend

This project is a React-based frontend application designed to display real-time cryptocurrency prices. It follows a clean, layered architecture and is built using modern web technologies.

## Core Technologies
- **Framework:** React 19
- **Build Tool:** Vite
- **HTTP Client:** Axios
- **Linting:** ESLint

## Architecture
The project employs a modular, layered structure to separate concerns:
- **`src/web/clients/`**: Low-level API communication. Handles base URLs, headers (e.g., API keys), and raw request/response logic.
- **`src/services/`**: Orchestrates data flow. Uses clients to fetch data and performs any necessary business logic or data transformation before passing it to the UI.
- **`src/components/`**: UI layer. React components that manage local state and side effects using services.
- **`src/assets/`**: Static assets like images and icons.

## Getting Started

### Prerequisites
- Node.js (Latest LTS recommended)
- npm or yarn

### Commands
- **Start Development Server:** `npm run dev` (Runs on [http://localhost:5173](http://localhost:5173) by default)
- **Production Build:** `npm run build` (Outputs to `dist/`)
- **Linting:** `npm run lint`
- **Preview Build:** `npm run preview`

## Development Conventions
- **Layered Logic:** Always wrap API calls in a service layer. Do not call Axios directly from components.
- **Folder Structure:** Use descriptive folder names with `index.js` or `index.jsx` as entry points for modules (e.g., `services/CryptoMarketService/index.js`).
- **State Management:** Currently uses React `useState` and `useEffect` for local state.
- **API Communication:** The application connects to a backend at `http://localhost:8080` by default. API keys are currently passed via the `X-API-KEY` header in the client layer.
- **Styling:** Global styles are defined in `src/index.css`.
