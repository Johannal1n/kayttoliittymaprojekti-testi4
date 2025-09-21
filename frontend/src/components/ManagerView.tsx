import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type Absence = {
  id: string;
  employeeName: string;
  employeeId: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: "odottaa" | "hyväksytty" | "hylätty" | "palautettu" | string;
  esihenkiloId: string | null;
};

const ManagerView = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [absences, setAbsences] = useState<Absence[]>([]);

  if (user.rooli !== "esihenkilo") {
    return (
      <div className="max-w-md mx-auto p-4">
        <p className="text-red-600 font-bold">
          Sinulla ei ole oikeuksia nähdä tätä näkymää.
        </p>
      </div>
    );
  }

  useEffect(() => {
    const fetchAbsences = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/absences");
        const data: Absence[] = await res.json();
        const filtered = data.filter(
          (a) => String(a.esihenkiloId) === String(user.id)
        );
        setAbsences(filtered);
      } catch (err) {
        console.error("Virhe poissaolojen haussa:", err);
      }
    };
    fetchAbsences();
  }, [user.id]);

  const columns = {
    odottaa: absences.filter((a) => a.status === "odottaa"),
    hyväksytty: absences.filter((a) => a.status === "hyväksytty"),
    hylätty: absences.filter((a) => a.status === "hylätty"),
    palautettu: absences.filter((a) => a.status === "palautettu"),
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Esihenkilön etusivu</h2>

        <div className="flex gap-2">
          <button
            onClick={() => {
              localStorage.removeItem("user");
              window.location.href = "/";
            }}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Kirjaudu ulos
          </button>

          <button
            onClick={() => navigate("/calendar")}
            className="bg-green-600 text-white px-3 py-1 rounded"
          >
            Siirry kalenterinäkymään
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Odottavat */}
        <section className="border rounded p-4 bg-white shadow">
          <h3 className="font-semibold mb-2">Odottavat</h3>
          <div className="space-y-2">
            {columns.odottaa.length === 0 ? (
              <div className="text-sm text-gray-500">Ei odottavia hakemuksia</div>
            ) : (
              columns.odottaa.map((a) => (
                <article
                  key={a.id}
                  className="p-2 border rounded bg-gray-50 text-sm shadow-sm"
                >
                  <div className="font-medium">{a.employeeName}</div>
                  <div className="text-gray-600">
                    {a.reason} — {a.startDate} – {a.endDate}
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* Hyväksytyt */}
        <section className="border rounded p-4 bg-white shadow">
          <h3 className="font-semibold mb-2">Hyväksytyt</h3>
          <div className="space-y-2">
            {columns.hyväksytty.length === 0 ? (
              <div className="text-sm text-gray-500">Ei hyväksyttyjä</div>
            ) : (
              columns.hyväksytty.map((a) => (
                <article
                  key={a.id}
                  className="p-2 border rounded bg-green-50 text-sm shadow-sm"
                >
                  <div className="font-medium">{a.employeeName}</div>
                  <div className="text-gray-600">
                    {a.reason} — {a.startDate} – {a.endDate}
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* Hylätyt */}
        <section className="border rounded p-4 bg-white shadow">
          <h3 className="font-semibold mb-2">Hylätyt</h3>
          <div className="space-y-2">
            {columns.hylätty.length === 0 ? (
              <div className="text-sm text-gray-500">Ei hylättyjä</div>
            ) : (
              columns.hylätty.map((a) => (
                <article
                  key={a.id}
                  className="p-2 border rounded bg-red-50 text-sm shadow-sm"
                >
                  <div className="font-medium">{a.employeeName}</div>
                  <div className="text-gray-600">
                    {a.reason} — {a.startDate} – {a.endDate}
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* Palautetut */}
        <section className="border rounded p-4 bg-white shadow">
          <h3 className="font-semibold mb-2">Palautetut</h3>
          <div className="space-y-2">
            {columns.palautettu.length === 0 ? (
              <div className="text-sm text-gray-500">Ei palautettuja</div>
            ) : (
              columns.palautettu.map((a) => (
                <article
                  key={a.id}
                  className="p-2 border rounded bg-yellow-50 text-sm shadow-sm"
                >
                  <div className="font-medium">{a.employeeName}</div>
                  <div className="text-gray-600">
                    {a.reason} — {a.startDate} – {a.endDate}
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ManagerView;
