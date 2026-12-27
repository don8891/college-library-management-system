import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Students from "./pages/Students";
import Issues from "./pages/Issues";

function App() {
    return (
        <BrowserRouter>
        <div className ="app">
          <Sidebar/>
          <div className ="main-content">
            <Navbar/>

            <div className ="page-content">
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/books" element={<Books />} />
                <Route path="/students" element={<Students />} />
                <Route path="/issues" element={<Issues />} />
            </Routes>
            </div>
          </div>
        </div>
        </BrowserRouter>
    );
}

export default App;