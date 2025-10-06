import { NavLink } from "react-router-dom";
import logo from '../../assets/images/logo.png'
import styles from './header.module.css'
import{useState} from 'react'

const Header = () => {
  
  const [menuOpen, setMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
    
  }

  const closeMenu = () => {
    setMenuOpen(false);
  }

  return (
    <>
    <div className="row col-12 px-lg-4 px-2 py-3">
      <div className="col-lg-6 col-md-3 col-sm-3 col-3">
        <div className={styles.logo}>
         <img src={logo}></img>
        </div>
      </div>
      <div className="col-lg-6 col-md-9 col-sm-9 col-9 d-flex justify-content-end p-0 m-0">
       <nav className={styles.mainnav}>
        <ul className="d-flex gap-5">
          <li><NavLink to="/" style={{color: 'white', fontWeight: 'bolder', textDecoration: 'none'
          }}>Home</NavLink></li>
          <li><NavLink to="/about" style={{color: 'white', fontWeight: 'bolder', textDecoration: 'none'}}>About</NavLink></li>
          <li><NavLink to="/blog" style={{color: 'white', fontWeight: 'bolder', textDecoration: 'none'}}>Blog</NavLink></li>
          <li><NavLink to="/contact" style={{color: 'white', fontWeight: 'bolder', textDecoration: 'none'}}>Contact</NavLink></li>
        </ul>
       </nav>
      </div>
    </div>
    
    <div className={`${styles.menu} ${menuOpen ? styles.active : ''}`} onClick={toggleMenu}>
     <span></span>     
     <span></span>
     <span></span>
    </div>


   <div className={` ${styles.menuopen} ${menuOpen ? styles.active : ''}` }>
    <div className="d-flex flex-column gap-4">
          <NavLink onClick={closeMenu} to="/" style={{color: 'white', fontWeight: 'bolder', textDecoration: 'none'
          }} >Home</NavLink>
          <NavLink onClick={closeMenu} to="/about" style={{color: 'white', fontWeight: 'bolder', textDecoration: 'none'}}>About</NavLink>
          <NavLink onClick={closeMenu} to="/blog" style={{color: 'white', fontWeight: 'bolder', textDecoration: 'none'}}>Blog</NavLink>
          <NavLink onClick={closeMenu} to="/contact" style={{color: 'white', fontWeight: 'bolder', textDecoration: 'none'}}>Contact</NavLink>
    </div>
      
   </div>



 
    </>
  )  
}

export default Header;