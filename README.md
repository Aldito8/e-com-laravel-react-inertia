# 🛍️ E-Commerce App (Laravel + React + Inertia.js)

[![Work in Progress](https://img.shields.io/badge/status-in%20progress-orange.svg)](#)  
[![Laravel](https://img.shields.io/badge/Laravel-10-red.svg)](https://laravel.com)  
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev)  
[![Inertia.js](https://img.shields.io/badge/Inertia.js-📦-00C7B7.svg)](https://inertiajs.com)  
[![TypeScript](https://img.shields.io/badge/TypeScript-4.x-3178C6.svg)](https://www.typescriptlang.org)


## 🧩 Overview

This is a full-stack E-Commerce web application built with Laravel, React, and Inertia.js.
The goal of this project is to create a modern, dynamic, and seamless shopping experience powered by a robust backend and reactive frontend — all within a single-page application (SPA) architecture.

The project is still in progress, focusing on building the core modules such as authentication, product management, and shopping cart functionality.

## 🚀 Tech Stack

### Backend:

🧰 Laravel
 — PHP framework for backend logic and routing

🧠 Inertia.js (Laravel Adapter)
 — bridges Laravel and React without building a separate API

🗄️ Sqlite (Relational Database)

🔐 Laravel Sanctum 
— for authentication and session management

### Frontend:

⚛️ React
 — UI library for building interactive components

🧩 Inertia.js (React Adapter)
 — handles client-side routing

🎨 Tailwind CSS, ShadCN UI
 — fast, utility-first styling

⚡ Vite
 — modern build tool for frontend assets

### ⚙️ Installation & Setup

Clone the repository
```bash
git clone https://github.com/Aldito8/e-com-laravel-react-inertia.git
cd e-com-laravel-react-inertia
```

Installing Project
```bash
composer install
npm install
```

Create environment file
```bash
cp .env.example .env
php artisan key:generate
```

Run the development servers
```bash
conposer run dev
```

Visit your app
```bash
http://localhost:8000
```
