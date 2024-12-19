import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from "react-router-dom";
import { Route , Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import SignInPage from "./pages/SigninPage";
import SignUpPage from "./pages/SignUpPage";
import ContactUsPage from "./pages/ContactUsPage";
import AboutUsPage from "./pages/AboutUsPage";
import ProfileMenuPage from './pages/ProfileMenuPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import UpdateInfo from './pages/handleUpdateInfo';

import '@fortawesome/fontawesome-svg-core/styles.css';


function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage/>}></Route>
          <Route path="/signup" element={<SignUpPage/>}></Route>
          <Route path="/signin" element={<SignInPage/>}></Route>
          <Route path="/contactus" element={<ContactUsPage/>}></Route>
          <Route path="/aboutus" element={<AboutUsPage/>}></Route>
          <Route path='/profilemenupage' element={<ProfileMenuPage/>}></Route>
          <Route path='/admindashboardpage' element={<AdminDashboardPage/>}></Route> 
          <Route path='/editprofile' element={<UpdateInfo/>}></Route> 

        </Routes>
      </BrowserRouter>
  );
}

export default App;
