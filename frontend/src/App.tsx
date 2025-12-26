import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Game, Main } from './pages';
import { DataProvider } from './context/DataProvider';
import "./App.global.scss";

function App() {
  return (
    <DataProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/:id" element={<Game />} />
        </Routes>
      </Router>
    </DataProvider>
  )
}

export default App
