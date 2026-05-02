import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './views/Home';
import Chapter from './views/Chapter';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="app-container">
        <nav className="glass-nav">
          <div className="nav-content">
            <Link to="/" className="nav-logo">
              The Ghost of Fort Kochi
            </Link>
          </div>
        </nav>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chapter/:id" element={<Chapter />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
