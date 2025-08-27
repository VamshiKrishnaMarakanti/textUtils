import React from 'react'

export default function About() {

    let style ={
        color:'red',
        backgroundColor:'yellow',
        width: '100%'
    }
  return (
    <div className="dropdown-men my-3 " style={style}>
        <h1>Contact Us </h1>
  <form className="px-4 py-3">
    <div className="mb-3" style={style}>
      <label for="exampleDropdownFormEmail1" className="form-label">Email address</label>
      <input type="email" className="form-control" id="exampleDropdownFormEmail1" placeholder="email@example.com"/>
    </div>
    <div className="mb-3" style={style}>
      <label for="exampleDropdownFormPassword1" className="form-label">Message</label>
      <input type="text" className="form-control" id="exampleDropdownFormPassword1" placeholder="Enter Text Here"/>
    </div>
    <div className="mb-3" style={style}>
      <div className="form-check">
        <input type="checkbox" className="form-check-input" id="dropdownCheck"/>
        <label className="form-check-label" for="dropdownCheck">
          Remember me
        </label>
      </div>
    </div>
    <button type="submit" className="btn btn-primary" style={style}>Sign in</button>
  </form>
  <div className="dropdown-divider" style={style}></div>
  <a className="dropdown-item" href="#">New around here? Sign up</a>
  <a className="dropdown-item" href="#">Forgot password?</a>
</div>
  )
}
