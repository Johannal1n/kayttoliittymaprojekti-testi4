"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Header from "./Header"


interface Absence {
  id: string
  employeeName: string
  employeeId: string
  startDate: string
  endDate: string
  reason: string
  status: string
}

const EmployeeHome = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user") || "{}")
  const [absences, setAbsences] = useState<Absence[]>([])

  useEffect(() => {
    const fetchAbsences = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/absences")
        const data: Absence[] = await res.json()
        const ownAbsences = data.filter((a) => String(a.employeeId) === String(user.id))
        setAbsences(ownAbsences)
      } catch (err) {
        console.error("Virhe poissaolojen haussa:", err)
      }
    }
    fetchAbsences()
  }, [user.id])

  return (
    <div
      className="min-h-screen bg-gray-50 relative"
      style={{
        backgroundImage: "url(/background.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-white/70"></div>
      <div className="relative z-10">
        <div className="p-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Tervetuloa, {user.etunimi}!</h2>
            <div className="flex gap-2">
              <button
                onClick={() => navigate("/form")}
                className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors"
              >
                Lähetä poissaolohakemus
              </button>
              <button
                onClick={() => navigate("/calendar")}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Näytä kalenteri
              </button>
            </div>
          </div>

          <h3 className="text-xl font-semibold mb-4">Omat poissaolot</h3>
          {absences.length === 0 ? (
            <p className="text-gray-600">Ei poissaoloja.</p>
          ) : (
            <ul className="space-y-4">
              {absences.map((a) => (
                <li key={a.id} className="border p-4 rounded bg-white/90 shadow backdrop-blur-sm">
                  <div className="font-medium">{a.reason}</div>
                  <div className="text-sm text-gray-700">
                    {a.startDate} – {a.endDate}
                  </div>
                  <div className="text-sm">
                    Tila: <strong>{a.status}</strong>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default EmployeeHome
