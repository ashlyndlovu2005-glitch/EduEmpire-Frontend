import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Levels from "./pages/Levels"
import ChoosePlatform from "./pages/ChoosePlatform"
import PrimaryChooseRole from "./pages/prymaryChooseRole"
import PrimaryAdmin from "./pages/prymaryAdmin"
import PrimaryTeacher from "./pages/PrimaryTeacher"
import PrimaryStudent from "./pages/PrimaryStudent"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/primary/student" element={<PrimaryStudent />} />

        <Route path="/primary/teacher" element={<PrimaryTeacher />} />
        <Route path="/levels" element={<Levels />} />
        <Route path="/choose" element={<ChoosePlatform />} />
        <Route path="/primary" element={<PrimaryChooseRole />} />
        <Route path="/primary/admin" element={<PrimaryAdmin />} />


      </Routes>
    </BrowserRouter>
  )
}
