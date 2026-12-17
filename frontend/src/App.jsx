
import {BrowserRouter,Routes,Route} from 'react-router-dom';

import './App.css'
import  Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';
import Students from './pages/Students';

function App() {
  return(
    
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Login/>}/>
    <Route path='/register' element={<Register/>}/>
    <Route path='/dashboard' element={<Dashboard/>}/>
    <Route path='/add-student' element={<AddStudent/>}/>
    <Route path="/edit-student/:id" element={<EditStudent/>}/>
    <Route path="/students" element={<Students/>}/>
   </Routes>

   </BrowserRouter>
    
  
   
  )
}

export default App
