import React from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import EmployeesPage from './pages/EmployeesPage'
import AddEmployeePage from './pages/AddEmployeePage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <header>
          <h1>Employee Directory Management System</h1>
          <nav>
            <Link to="/employees">Employees</Link>
            <Link to="/add">Add Employee</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/add" element={<AddEmployeePage />} />
            <Route path="/" element={<Navigate to="/employees" replace />} />
          </Routes>
        </main>

        <footer>Employee Directory for DevOps CI/CD assignment.</footer>
      </div>
    </BrowserRouter>
  )
}
