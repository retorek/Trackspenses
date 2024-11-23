import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from "react-router-dom";
import { Route , Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage"
import LoginPage from "./pages/LoginPage"
import SigninPage from "./pages/SigninPage"
import ContactUsPage from "./pages/ContactUsPage"
import AboutUsPage from "./pages/AboutUsPage"
import ProfileMenuPage from './pages/ProfileMenuPage';

import '@fortawesome/fontawesome-svg-core/styles.css';

function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage/>}></Route>
          <Route path="/login" element={<LoginPage/>}></Route>
          <Route path="/signin" element={<SigninPage/>}></Route>
          <Route path="/contactus" element={<ContactUsPage/>}></Route>
          <Route path="/aboutus" element={<AboutUsPage/>}></Route>
          <Route path='/profilemenupage' element={<ProfileMenuPage/>}></Route>
        </Routes>
      </BrowserRouter>
  );
}

export default App;
