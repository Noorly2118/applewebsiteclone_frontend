import React from 'react'
import Index from './component/index.jsx'
import Section1 from './component/section1.jsx'
import Section2 from './component/Section2.jsx'
import Slide from './component/Slide.jsx'
import Slide2 from './component/Slide2.jsx'
import Footer from './component/Footer.jsx'
//import 'bootstrap/dist/css/bootstrap.min.css'
//import Videos from './component/Videos.jsx'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import StorePage from './component/Pages/StorePage.jsx'
import IpadPage from './component/Pages/IpadPage.jsx'
import MacPage from './component/Pages/MacPage.jsx'
import NotFoundpage from './component/NotFoundpage.jsx'
import Videos from './component/videos.jsx'


function App() {
  
  return (
   <>
  
   
{/* <Router>
      <Routes>
        <Route path ="/" element={<>
       <Section1 />
    <Section2 />
    <Slide />
    <Slide2 />
  </>} />
        <Route path="/videos" element={<>
        <Index />
        <Videos />
          <Footer />
        </>} /> 
      </Routes>
    </Router>
     */}
     <Index />  
     <Routes>
      <Route index element={<>
       <Section1 />
    <Section2 />
    <Slide />
    <Slide2 />
  </>} />
  <Route path="/store" element={<StorePage/>}></Route>
  <Route path="/Mac" element={<MacPage/>}></Route>
  <Route path="/ipad" element={<IpadPage/>}></Route>
  <Route path="*" element={<NotFoundpage/>}></Route>
  <Route path="/videos" element={<Videos/>}></Route>
  </Routes>
  <Footer />
</>
  )

}

export default App
