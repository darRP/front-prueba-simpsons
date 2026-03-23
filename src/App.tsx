import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { CharactersPage } from './pages/CharactersPage';
import { CharacterDetailPage } from './pages/CharacterDetailPage';
import { LocationsPage } from './pages/LocationsPage';
import { LocationDetailPage } from './pages/LocationDetailPage';
import { EpisodesPage } from './pages/EpisodesPage';
import { EpisodeDetailPage } from './pages/EpisodeDetailPage';
import './App.css';

function App() {
  return (
    <div className="app">
      <header>
        <h1>Simpsons Explorer</h1>
        <nav>
          <NavLink
            to={{ pathname: '/characters', search: '?page=1' }}
            className={({ isActive }) => (isActive ? 'active' : '')}
            end
          >
            Personajes
          </NavLink>
          <NavLink
            to={{ pathname: '/locations', search: '?page=1' }}
            className={({ isActive }) => (isActive ? 'active' : '')}
            end
          >
            Locaciones
          </NavLink>
          <NavLink
            to={{ pathname: '/episodes', search: '?page=1' }}
            className={({ isActive }) => (isActive ? 'active' : '')}
            end
          >
            Episodios
          </NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/characters?page=1" replace />} />
          <Route path="/characters" element={<CharactersPage />} />
          <Route path="/characters/:id" element={<CharacterDetailPage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/locations/:id" element={<LocationDetailPage />} />
          <Route path="/episodes" element={<EpisodesPage />} />
          <Route path="/episodes/:id" element={<EpisodeDetailPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
