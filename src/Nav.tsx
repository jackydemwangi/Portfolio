import { NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <div>
       
        <nav className="nav">
        <img className='logo' src='../LOGO_BG.png'></img>
           <a className="button" href="/" aria-current="page" >Home</a>
           <NavLink className="nav-link active" to="/About">About</NavLink>
           <NavLink className="nav-link active" to="/project">Project</NavLink>
           <NavLink className="nav-link active" to="/Contact">Contact</NavLink>
           

        </nav>
         
         </div>
  )
}
export default Nav;