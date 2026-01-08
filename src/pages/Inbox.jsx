import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import {useNavigate} from 'react-router-dom'
import { changeReadStatus,moveToTrash } from '../redux/MailSlice'
import '/public/style.css'

const Inbox = () => {

  let allMail=useSelector(state=>state.MailSlice); 
  let navigate=useNavigate();
  let disp=useDispatch();
  let goToDetail=(mail)=>{
    // console.log(mail);
    disp(changeReadStatus(mail.id));
    navigate("/inbox/"+mail.id);
  }

  let trash=(mail)=>{
    disp(moveToTrash(mail.id));
  }

  return (
    <>
    <main className='mail-list col-lg-10 col-md-10 p-0'>
      {
        allMail.map(item=>item.isTrash==false ? <div style={{display:"flex", marginBottom:"5px", paddingTop:"15px", paddingBottom:"15px"}} className={item.readStatus==false ? 'email-unread' : 'email-read'}>
            <div onClick={()=>goToDetail(item)} style={{ width:"95%", paddingLeft:"15px"}}>
              <div className="mail-sender">Google Team</div>
                <div className="d-flex gap-2 align-items-center">
                  <div className="mail-subject">{item.subject}</div>
                </div>
                <div className="mail-snippet">{item.message}</div>
              
            </div>

            <div className="mail-time" style={{width:"5%", textAlign:"center"}}>
                <div onClick={()=>trash(item)}>
                  <i class="fa fa-trash fa-2x" aria-hidden="true"></i>
                </div>
              </div>
          </div>
          :
          ''
               )
      }
    </main>
    </>
  )
}

export default Inbox