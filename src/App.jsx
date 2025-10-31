import { Routes,Route } from 'react-router-dom'
import './App.css'
import Colochange from './pages/Colochange'
import Header from './h&f/Header'




function App() {
 

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Colochange/>}/>
      </Routes>
     
    </>
  )
}

export default App
