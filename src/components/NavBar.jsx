import React from 'react'

const NavBar = () => {
  return (
     <header className="topbar">
    <div className="brand">
      <button className="btn btn-sm d-lg-none" id="toggleSidebar"><i className="bi bi-list"></i></button>
      <img src="https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico" alt="logo"/>
      <div style={{fontWeight:"700"}}>Mail</div>
    </div>

    <div className="search-input mx-3">
      <i className="bi bi-search"></i>
      <input type="search" placeholder="Search mail" aria-label="Search mail"/>
      <button className="btn btn-sm" title="Advanced"><i className="bi bi-sliders"></i></button>
    </div>

    <div className="d-flex align-items-center gap-2 ms-auto">
      <button className="btn btn-sm" title="Help"><i className="bi bi-question-circle"></i></button>
      <div className="dropdown">
        <a className="btn btn-sm dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
          <span className="avatar">T</span>
        </a>
        <ul className="dropdown-menu dropdown-menu-end">
          <li><a className="dropdown-item" href="#">Account</a></li>
          <li><a className="dropdown-item" href="#">Settings</a></li>
          <li><hr className="dropdown-divider"/></li>
          <li><a className="dropdown-item" href="#">Sign out</a></li>
        </ul>
      </div>
    </div>
  </header>
  )
}

export default NavBar