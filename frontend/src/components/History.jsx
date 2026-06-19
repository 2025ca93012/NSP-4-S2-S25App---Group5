import React from 'react'

export default function EmployeeTable({ items = [] }) {
  if (!items.length) return <p>No employees.</p>

  return (
    <table className="emp-table">
      <thead>
        <tr>
          <th>Employee ID</th>
          <th>Name</th>
          <th>Department</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {items.map((e) => (
          <tr key={e.id}>
            <td>{e.id}</td>
            <td>{e.name}</td>
            <td>{e.department}</td>
            <td>{e.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
