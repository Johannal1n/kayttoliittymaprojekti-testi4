import { useEffect, useState } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { fi } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import type { View } from 'react-big-calendar';
import Header from './Header';

type Absence = {
  id: string;
  employeeId: string; // ← lisää tämä
  employeeName: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: string;
  esihenkiloId: string | null;
};

const locales = { fi };
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});



const TeamCalendar = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

const handleBack = () => {
  if (user.rooli === 'esihenkilo') {
    window.location.href = '/manager';
  } else {
    window.location.href = '/home';
  }
};

  const [events, setEvents] = useState<any[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<View>('month');

  useEffect(() => {
    const fetchAbsences = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/absences');
        const data: Absence[] = await response.json();

        const teamAbsences = data.filter(
          (a) => String(a.esihenkiloId) === String(user.id) || String(a.employeeId) === String(user.id)
        );

        const mapped = teamAbsences.map((a) => ({
          id: a.id,
          title: `${a.employeeName} – ${a.reason}`,
          start: new Date(a.startDate),
          end: new Date(a.endDate),
          allDay: true,
          reason: a.reason,
        }));

        setEvents(mapped);
      } catch (error) {
        console.error('Virhe poissaolojen haussa:', error);
      }
    };

    fetchAbsences();
  }, [user.id]);

  const eventStyleGetter = (event: any) => {
    let backgroundColor = '#ccc';
    if (event.reason === 'loma') backgroundColor = '#4caf50';
    else if (event.reason === 'saldovapaa') backgroundColor = '#2196f3';
    else if (event.reason === 'sairaus') backgroundColor = '#f44336';
    else backgroundColor = '#9e9e9e';

    return {
      style: {
        backgroundColor,
        color: 'white',
        borderRadius: '4px',
        padding: '2px',
      },
    };
  };

  const handleNext = () => {
    const next = new Date(currentDate);
    if (view === 'week') next.setDate(next.getDate() + 7);
    else next.setMonth(next.getMonth() + 1);
    setCurrentDate(next);
  };

  const handlePrev = () => {
    const prev = new Date(currentDate);
    if (view === 'week') prev.setDate(prev.getDate() - 7);
    else prev.setMonth(prev.getMonth() - 1);
    setCurrentDate(prev);
  };

  return (


    <div className="p-4">
      <button
        onClick={handleBack}
        className="mb-4 bg-gray-600 text-white px-4 py-2 rounded"
      >
        Takaisin etusivulle
      </button>

    <div className="flex justify-end mb-6">
      <button
        onClick={() => {
          localStorage.removeItem("user")
          window.location.href = "/"
        }}
        className="mb-6 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
      >
        Kirjaudu ulos
      </button>
    </div>

      <h2 className="text-xl font-bold mb-4">Tiimin poissaolokalenteri</h2>

      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => setView('month')} className="bg-blue-500 text-white px-3 py-1 rounded">Kuukausinäkymä</button>
        <button onClick={() => setView('week')} className="bg-blue-500 text-white px-3 py-1 rounded">Viikkonäkymä</button> 
        <button onClick={handlePrev} className="bg-gray-300 px-3 py-1 rounded">Edellinen</button>
        <button onClick={() => setCurrentDate(new Date())} className="bg-gray-300 px-3 py-1 rounded">Nykyinen</button>
        <button onClick={handleNext} className="bg-gray-300 px-3 py-1 rounded">Seuraava</button>
      </div>

      {/* Lisätty otsikko näyttämään nykyinen kuukausi tai viikko */}
      <h3 className="text-lg font-medium mb-2">
        {format(currentDate, view === 'month' ? 'LLLL yyyy' : 'dd.MM.yyyy', { locale: fi }).toUpperCase()}
      </h3>



      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 600 }}
        eventPropGetter={eventStyleGetter}
        view={view}
        views={['week', 'month']}
        date={currentDate}
        onNavigate={(date) => setCurrentDate(date)}
        onView={(newView) => setView(newView)}
       
      />

      <div className="mt-4">
        <h3 className="font-semibold mb-2">Värikoodien selitykset:</h3>
        <ul className="space-y-1">
          <li><span className="inline-block w-4 h-4 bg-green-600 mr-2 rounded-sm"></span> Loma</li>
          <li><span className="inline-block w-4 h-4 bg-blue-600 mr-2 rounded-sm"></span> Saldovapaa</li>

          <li><span className="inline-block w-4 h-4 bg-gray-400 mr-2 rounded-sm"></span> Muu poissaolo</li>
        </ul>
      </div>
    </div>
  );
};

export default TeamCalendar;
