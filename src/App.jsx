import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Levels from "./pages/Levels"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/levels" element={<Levels />} />
      </Routes>
    </BrowserRouter>
  )
}
