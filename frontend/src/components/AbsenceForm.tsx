"use client"

import type React from "react"
import { useState } from "react"
import Header from "./Header"


const AbsenceForm = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}")

  const [formData, setFormData] = useState({
    employeeName: `${user.etunimi} ${user.sukunimi}`,
    employeeId: user.id,
    reason: "",
    startDate: "",
    endDate: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch("http://localhost:3001/api/absences", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error("Virhe lomakkeen lähetyksessä")

      const data = await response.json()
      console.log("Vastaus backendiltä:", data)
      alert("Poissaolohakemus lähetetty!")
    } catch (error) {
      console.error("Virhe:", error)
      alert("Lähetys epäonnistui")
    }
  }

  return (
    <div
      className="min-h-screen bg-gray-50 relative"
      style={{
        backgroundImage: "url(/frontend\public\background.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-white/70"></div>
      <div className="relative z-10">
        <Header />
        <div className="max-w-md mx-auto p-6">
          <button
            onClick={() => {
              localStorage.removeItem("user")
              window.location.href = "/"
            }}
            className="mb-6 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            Kirjaudu ulos
          </button>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 border rounded-lg p-6 bg-white/90 shadow-lg backdrop-blur-sm"
          >
            <h2 className="text-xl font-bold text-center">Poissaolohakemus</h2>

            <input
              type="text"
              name="employeeName"
              value={formData.employeeName}
              className="w-full border border-gray-300 p-3 rounded-md bg-gray-100"
              disabled
            />

            <input
              type="text"
              name="employeeId"
              value={formData.employeeId}
              className="w-full border border-gray-300 p-3 rounded-md bg-gray-100"
              disabled
            />

            <select
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            >
              <option value="">Valitse syy</option>
              <option value="loma">Loma</option>
              <option value="saldovapaa">Saldovapaa</option>
              <option value="muu">Muu</option>
            </select>

            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />

            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />

            <button
              type="submit"
              className="w-full bg-purple-600 text-white px-4 py-3 rounded-md hover:bg-purple-700 transition-colors font-medium"
            >
              Lähetä
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AbsenceForm
