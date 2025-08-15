import './App.css'
import Header from './Components/Header';
import Footer from './Components/Footer';
import { Route, Routes } from 'react-router-dom';
import LandingPage from './Pages/LandingPage'
import History from './Pages/History'
import PageNotFound from './Pages/PageNotFound'
import ResumeGenerator from './Pages/ResumeGenerator'
import UserForm from './Pages/UserForm'
 
function App() {
  

  return (
    <>
       <Header/>
         <Routes>
            <Route path='/' element={<LandingPage/>} />
            <Route path='/history' element={<History/>} />
            <Route path='/resume' element={<ResumeGenerator/>} />
            <Route path='/userForm' element={<UserForm/>} />
            <Route path='/*' element={<PageNotFound/>} />
         </Routes>
      <Footer/>
    </>
  )
}

export default App