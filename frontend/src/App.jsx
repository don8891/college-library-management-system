import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Students from "./pages/Students";
import Issues from "./pages/Issues";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/books" element={<Books />} />
                <Route path="/students" element={<Students />} />
                <Route path="/issues" element={<Issues />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;