import React from 'react'
import './App.css'
import NavBar from './components/NavBar'
import SideNav from './components/SideNav'
import {Routes,Route} from 'react-router-dom'
import Trash from './pages/Trash'
import Inbox from './pages/Inbox'
import Detail from './pages/Detail'
const App = () => {
  return (
    <>
 

  <div className="app-shell d-flex">
    
    <main className="mail-list col-lg-12 p-0">
     

      <div id="inboxList">
    <NavBar/>
        <div className="mail-item" data-sender="Google Team" data-subject="Welcome to your new mailbox" data-time="10:12 AM"
             data-body="Hi there,<br><br>Welcome to your new mailbox. This is a sample message to show the preview pane. Feel free to customize and build on top of this template.<br><br>— Team">
               <SideNav/>

               <Routes>
                <Route path='/' element={<Inbox/>}></Route>
                <Route path='/inbox/:id' element={<Detail/>}></Route>
                <Route path='/trash' element={<Trash/>}></Route>
               </Routes>
          
          
        </div>
      </div>
    </main>

   
  </div>

  <button className="fab-compose d-lg-none" data-bs-toggle="modal" data-bs-target="#composeModal" title="Compose">
    <i className="bi bi-pencil-square" style={{fontSize:"20px"}}></i>
  </button>

 
    </>
  )
}

export default App