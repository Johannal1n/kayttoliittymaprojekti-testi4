import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header'; // varmista että Header-komponentin polku on oikein
import { users } from '../../../backend/data/users'; // mock-data frontendin puolella

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const user = users.find(
      (u) => u.kayttajatunnus === username && u.salasana === password
    );

    if (!user) {
      alert('Virheellinen tunnus tai salasana');
      return;
    }

    localStorage.setItem('user', JSON.stringify(user));

    // 🔁 Ohjaa roolin mukaan
    if (user.rooli === 'esihenkilo') {
      navigate('/manager');
    } else {
      navigate('/home');
    }
  };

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
        <div className="flex justify-center items-center">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 p-4 border rounded max-w-md mx-auto bg-white shadow"
          >
            <h2 className="text-xl font-bold">Kirjaudu sisään</h2>

            <input
              type="text"
              placeholder="Käyttäjätunnus"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border p-2"
              required
            />

            <input
              type="password"
              placeholder="Salasana"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-2"
              required
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Kirjaudu
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
