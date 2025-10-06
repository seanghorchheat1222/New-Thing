import styles from './footer.module.css'
import arrow from '../../assets/images/arrow.png'
import { NavLink } from 'react-router-dom'
import React from 'react';
import { useLocation } from 'react-router-dom';

const Footer = () => {
  const pages = ["/", "/about", "/blog", "/contact"];
  const location = useLocation();

  const handleNextPage = () => {
    const currentIndex = pages.indexOf(location.pathname);
    const nextIndex = (currentIndex + 1) % pages.length;
    window.location.href = pages[nextIndex];
  }

  return (
    <>
    <div className='mt-lg-5 mt-4'>
     <div className={styles.footerhead}>
      <span></span>
      <div className='px-lg-4 px-2'>
       <div onClick={handleNextPage}>
      <h3>NEXT PAGE</h3>
      </div>
      <div className='d-flex justify-content-end' onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
       <h3>TO TOP</h3>
      </div>
      </div>
      <span></span>
      </div>
      <div className={`${styles.subnavigate} px-lg-4 px-2 row w-100`}>
        <div className='col-lg-3 col-6'>
         <h5>NAVIGATION</h5>  
         <h6><NavLink to="/" onClick={() => window.To({top: 0})} style={{color: 'white', textDecoration: 'none'
          }}>HOME</NavLink></h6>
         <h6><NavLink to="/about" onClick={() => window.To({top: 0})} style={{color: 'white', textDecoration: 'none'
          }}>ABOUT</NavLink></h6>
         <h6><NavLink to="/blog" onClick={() => window.To({top: 0})} style={{color: 'white', textDecoration: 'none'
          }} >BLOG</NavLink></h6>
         <h6><NavLink to="/contact" onClick={() => window.To({top: 0})} style={{color: 'white', textDecoration: 'none'
          }} >CONTACT</NavLink></h6>
        </div>
        <div className='col-lg-3 col-6'>
        <h5>SOCIAL MEDIA</h5>
         <h6>INSTAGRAM</h6>
        </div>
        <div className='col-lg-3 col-6 mt-3 mt-lg-0'>
        <h5>CONTACT</h5>
         <h6>seanghorchheat@gmail.com</h6>
        </div>
          <div className='col-lg-3 col-6 mt-3 mt-lg-0'>
          <h5>QUICK CONTACT</h5>
          <div className={styles.btncontact}>
           <button onClick={() => window.location.href= "/contact"} >QUICK CONTACT</button><div><img src={arrow}></img></div>    
          </div>
        </div>
      </div>

      <div className={`${styles.copyright} px-lg-4 px-2`}>
        <h6>COPYRIGHT ©</h6>
        <h6>seanghorchheat@gmail.com</h6>
      </div>
     </div>
    </>
  )
}

export default Footer;