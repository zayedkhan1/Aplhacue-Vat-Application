import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Login from "./pages/Login"
import Register from "./pages/Register"
import AuthProvider from "./Authintication/AuthProvider"
import Profile from "./UserProfile/Profile"
import AIAnalysis from "./pages/AIAnalysis"
import Appoinments from "./UserProfile/Appoinments"
import VatReport from "./pages/VatReport"
import Shop from "./pages/Shop"
import NearbyVat from "./pages/NearbyVat"


function App() {

  return (
    <>
    <AuthProvider>
<Navbar></Navbar>

    <Routes>
     <Route path="/" element={<Home></Home>}> </Route>
     <Route path='/login' element={<Login></Login>}></Route>
     <Route path='/register' element={<Register></Register>}></Route>
     <Route path='/profile' element={<Profile></Profile>}></Route>
     <Route path='/ai-analysis' element={<AIAnalysis></AIAnalysis>}></Route>
     <Route path='/appoinment' element={<Appoinments></Appoinments>}></Route>
     <Route path='/appoinment' element={<Appoinments></Appoinments>}></Route>
     <Route path='/vat-report' element={<VatReport></VatReport>}></Route>
     <Route path='/shop' element={<Shop></Shop>}></Route>
     <Route path='/nearby-vat' element={<NearbyVat></NearbyVat>}></Route>

    </Routes>


  <Footer></Footer>

    </AuthProvider>
   

    </>
  )
}

export default App
