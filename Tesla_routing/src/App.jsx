
import { Routes, Route } from "react-router-dom";

import MainLayout from "./pages/Mainlayout/Mainlayout";

import Homepage from "./pages/Homepage/Homepage";
import Vehicles from "./pages/Vehicles/Vehicles";
import Energy from "./pages/Energy/Energy";
import Charging from "./pages/Charging/Charging";
import Robotaxi from "./pages/Robotaxi/Robotaxi";
import Semi from "./pages/Semi/Semi";
import Discover from "./pages/Discover/Discover";
import User from "./components/User/User";
function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>

        <Route path="/" element={<Homepage />} />
        <Route path="/home" element={<Homepage />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/energy" element={<Energy />} />
        <Route path="/charging" element={<Charging />} />
        <Route path="/robotaxi" element={<Robotaxi />} />
        <Route path="/semi" element={<Semi />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/user/:id" element={<User/>}/>

      </Route>
    </Routes>
  );
}

export default App;
