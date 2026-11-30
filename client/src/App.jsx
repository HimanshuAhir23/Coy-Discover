import { Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import HomeView from './pages/HomeView';
import DiscoverView from './pages/DiscoverView';
import MatchesView from './pages/MatchesView';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Navigate to="/discover" replace />} />
        <Route path="/home" element={<HomeView />} />
        <Route path="/discover" element={<DiscoverView />} />
        <Route path="/matches" element={<MatchesView />} />
      </Route>
    </Routes>
  );
}
