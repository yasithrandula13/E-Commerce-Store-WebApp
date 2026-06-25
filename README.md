# 🛒 E-Commerce-Store-WebApp

[![React](https://img.shields.io/badge/Frontend-React%2018-61DAFB?logo=react&logoColor=white&style=flat-square)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Build%20Tool-Vite-646CFF?logo=vite&logoColor=white&style=flat-square)](https://vitejs.dev/)
[![Ant Design](https://img.shields.io/badge/UI%20Library-Ant%20Design%20v6-1890FF?logo=antdesign&logoColor=white&style=flat-square)](https://ant.design/)
[![Spring Boot](https://img.shields.io/badge/Backend--Planned-Spring%20Boot-6DB33F?logo=springboot&logoColor=white&style=flat-square)](https://spring.io/projects/spring-boot)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

> A premium, enterprise-grade e-commerce application featuring a highly interactive React-based frontend designed using Ant Design tokens. Built for seamless user journeys, robust administrative control, and planned integration with a secure Java Spring Boot REST API.

---

## 🌟 Key Features

The **E-Commerce-Store-WebApp** is built with modern design guidelines, offering a fast, responsive, and visually stunning user experience.

### 🛡️ 1. Authentication & Security
*   **Secure Session Management:** Persistent user sessions across page reloads using HTML5 `LocalStorage` state hydration.
*   **Role-Based Access Control (RBAC):** Guarded routes restricting sensitive pages (e.g., the **Admin Dashboard**) only to authorized accounts.
*   **Stateless Token Flow (Planned):** Secure login, sign-up, and JWT validation integrated into the navigation state.

### 📦 2. Dynamic Product Catalog
*   **Smart Multi-Filter System:** Real-time client-side search alongside instant categorization (Electronics, Fashion, Lifestyle).
*   **Search Caching:** Smart search bar with a drop-down menu caching up to 5 of the user's most recent search terms.
*   **Sales Velocity Trackers:** Detailed product badges indicating minimum order quantities (MOQ), units sold, and active discounts.
*   **Low Stock Alerts:** Automated inventory check displaying a blinking visual warning tag (`⚠️ Low Stock`) when product availability falls below critical levels.

### 🛒 3. Interactive Cart & Smooth Checkout
*   **Real-time Cart Management:** Add items, adjust quantities, and remove products with instant subtotal updates and local storage persistence.
*   **UX Micro-delays:** Added micro-feedback animations on checkout and cart actions for premium user responsiveness.
*   **Checkout Wizard:** Step-by-step form layout collecting shipping details, displaying order summaries, and completing mock payments.

### 📊 4. Interactive Admin Console
*   **Business Intelligence (BI) Metrics:** Visual summaries tracking Total Revenue (LKR / Rs.), Order Counts, Live Inventory Levels, and Registered Users.
*   **Product Publisher:** Secure upload form with a custom drag-and-drop file uploader (`Upload.Dragger`), categorization, and pricing configurations.
*   **Real-time Order Status Handler:** Update user orders through distinct phases: *Received*, *Processing*, *Pending*, *Shipped*, *Delivered*, and *Cancelled*.
*   **User Account Moderator:** View all registered accounts with dedicated actions for deleting customer profiles (protecting admin accounts).

### 🖨️ 5. Automated PDF Invoice Generator
*   **Native Printing Engine:** Generates highly structured, elegant invoices formatted dynamically using clean HTML/CSS.
*   **One-Click Print:** Prompts the browser's native print-to-PDF window immediately with auto-calculated subtotals, invoice references, payment methods, and issue dates.

---

## 🛠️ Technology Stack

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend** | **React** | `^18.3.1` | Component-based UI rendering |
| | **Vite** | `^5.3.1` | Next-generation frontend tooling and bundler |
| | **Ant Design (antd)** | `^6.4.3` | Custom-themed UI design system & components |
| | **React Router DOM** | `^6.22.3` | Declarative routing & layout management |
| | **React Toastify** | `^11.1.0` | Elegant, non-blocking toast notifications |
| | **Context API** | Native | Centralized global state management (auth, cart) |
| **Backend (Planned)** | **Java & Spring Boot** | `^3.x` | RESTful API backend architecture |
| | **Spring Security & JWT** | `^6.x` | Stateless API security & authentication filters |
| **Database (Planned)** | **MySQL / PostgreSQL** | `^8.x` / `^16.x` | Persistent relational database |

---

## 📂 Project Directory Structure

Here is a look at the layout of the repository, separating the developed frontend application and the upcoming backend API service:

```text
E-Commerce-Store-WebApp/
├── frontend/                     # React Single Page Application (SPA)
│   ├── dist/                     # Optimized production bundle outputs
│   ├── public/                   # Static assets (favicons, logos)
│   ├── src/
│   │   ├── components/           # Reusable global layout items
│   │   │   ├── Navbar.jsx        # Navigation header with dark mode switch
│   │   │   └── Footer.jsx        # Informational footer
│   │   ├── context/
│   │   │   └── AppContext.jsx    # React Context managing User, Cart, & Search states
│   │   ├── pages/                # Routed views representing app sections
│   │   │   ├── Home.jsx          # Catalog list, search bar, & promotional banners
│   │   │   ├── ProductDetail.jsx # Deep-dive into reviews & product features
│   │   │   ├── Cart.jsx          # Quantity controls & line items review
│   │   │   ├── Checkout.jsx      # Wizard collects shipping & payment methods
│   │   │   ├── MyOrders.jsx      # Historical invoices & status logs
│   │   │   ├── AdminDashboard.jsx# Product publication, order statuses, & statistics
│   │   │   ├── Login.jsx         # Sign-in authentication portal
│   │   │   └── Register.jsx      # Sign-up account registry
│   │   ├── App.jsx               # App container, routes config, and Ant Design theme
│   │   └── main.jsx              # React app entry point
│   ├── package.json              # Project dependencies & build scripts
│   └── vite.config.js            # Vite compiler configurations
│
├── backend/                      # Java Spring Boot API (Upcoming Integration)
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/ecommerce/
│   │   │   │       ├── config/   # Spring Security & JWT Configuration
│   │   │   │       ├── controller/# REST API Endpoints (Products, Orders, Users)
│   │   │   │       ├── model/    # JPA Entities (Hibernate schema maps)
│   │   │   │       ├── repository/# Spring Data JPA Data Access Objects
│   │   │   │       └── service/  # Transactional Business Logic
│   │   │   └── resources/
│   │   │       └── application.yml # Database and Server Profiles
│   │   └── test/                 # JUnit & Mockito tests
│   └── pom.xml                   # Maven dependencies (Spring Boot, Security, JPA)
│
└── README.md                     # Documentation
```

---

## 🚀 Getting Started & Installation

Follow these steps to clone the repository and run the React frontend in your local environment.

### 📋 Prerequisites
Ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/en) (v18.x or higher recommended)
*   [npm](https://www.npmjs.com/) (v9.x or higher)
*   [Git](https://git-scm.com/)

---

### 💻 Step-by-Step Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/your-username/E-Commerce-Store-WebApp.git
cd E-Commerce-Store-WebApp
```

#### 2. Install Frontend Dependencies
Navigate to the `frontend` folder and install the node packages:
```bash
cd frontend
npm install
```

#### 3. Run the Development Server
Launch the local Vite development server:
```bash
npm run dev
```
Once started, the application will run locally. Open your browser and navigate to:
```text
http://localhost:5173
```

---

## 🔮 Future Roadmap

The application is structured to easily integrate with the planned backend architecture. Upcoming phases include:

*   **Java Spring Boot Migration:** Replacing mock client data fetches with a secure Java Spring Boot REST API.
*   **Database Integration:** Setting up relational database schemas in **MySQL** or **PostgreSQL** to store products, user profiles, and order transactions.
*   **JWT Stateless Authentication:** Implementing security configurations using Spring Security and JSON Web Tokens for stateless access validation.
*   **Cloud Storage Integrations:** Integrating file providers (e.g., AWS S3) to host product images uploaded directly through the admin control panel.