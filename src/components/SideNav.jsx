import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

const SideNav = () => {
  let allMail=useSelector(state=>state.MailSlice);

  let countUnreadMail=0;
  let countTrashMail=0;

  allMail.forEach(item=>{
    if(item.readStatus==false){
        countUnreadMail++;
    }
    if(item.isTrash==true){
        countTrashMail++;
    }
  })

  return (
    <>
    <aside id="sidebar" className="sidebar col-3 col-lg-2">
      {/* <button className="compose-btn mb-3" data-bs-toggle="modal" data-bs-target="#composeModal">
        <i className="bi bi-pencil-square me-2"></i> Compose
      </button> */}

      <div className="nav-item-custom justify-content-between"><NavLink to='' className="text-decoration-none"><i className="bi bi-inbox"></i> Inbox</NavLink><span className="badge bg-secondary">{countUnreadMail}</span></div>
      <div className="nav-item-custom justify-content-between"><NavLink to='/trash' className="text-decoration-none"><i className="bi bi-star"></i> Trash</NavLink><span className="badge bg-secondary">{countTrashMail}</span></div>
      {/* <div className="nav-item-custom"><i className="bi bi-clock"></i> Snoozed</div>
      <div className="nav-item-custom"><i className="bi bi-send"></i> Sent</div>
      <div className="nav-item-custom"><i className="bi bi-archive"></i> Archive</div> */}

      <hr/>
      <div className="small text-muted">Labels</div>
      <div className="nav-item-custom mt-2"><i className="bi bi-tag"></i> Projects</div>
      <div className="nav-item-custom"><i className="bi bi-tag-fill"></i> Social</div>
    </aside>
    </>
  )
}

export default SideNav