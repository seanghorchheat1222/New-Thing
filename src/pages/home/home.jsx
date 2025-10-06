import styles from './home.module.css'
import banner from '../../assets/images/bannerimg.png'
import subbanner from '../../assets/images/subbannerimg.png'
import caro1 from '../../assets/images/carousel1.png'
import caro2 from '../../assets/images/carousel2.png'
import caro3 from '../../assets/images/carousel3.png'
import aliendeath from '../../assets/videos/aliendeathvideo.mp4'
import logo from '../../assets/images/logo.png'
import React, {useEffect, useRef, useState} from 'react'


const Home = () => {
  const titleRef = useRef(null);
  const [animate, setAnimate] = useState(false);
  const [loading, setLoading] = useState(() => {
      return !sessionStorage.getItem("hasLoaded")
    })

  useEffect(() => {
   if(!loading && titleRef.current){
  const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if(entry.isIntersecting){
            setAnimate(true);
            obs.unobserve(entry.target); // run one
          }
        });
      },
      {threshold: 0.3}
    );

    if(titleRef.current) observer.observe(titleRef.current);

    return() => {
      if(titleRef.current) observer.unobserve(titleRef.current);
    };
   }
  }, [loading]);


  useEffect(() => {
    if(loading){
    const timmer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("hasLoaded", "true")
    }, 3000);

    return() => clearTimeout(timmer);
    }
  }, [loading]);

  if(loading){
    return(
      <div style={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          position: 'absolute',
          overflow: 'hidden',
          background: 'black',
          zIndex: '100000',
          top: 0,
          }}>
      <div className={styles.logointro}>
        <img src={logo}></img>
      </div>
      </div>
    )
  }

  return(
    <>
    <div className={styles.banner}>
      <div className="container mt-3">
       <div className={`row`}>
        <div className={`col-lg-6 col-md-6 col-sm-6 col-12`}>
          <div className={styles.bannertext}>
         <h5>Welcome to</h5>
         <h1>Home</h1>
         <h6 className="col-lg-8 col-md-12 col-12">If the cosmos is a city, Earth is one house — chances are, neighbors exist. We are not alone. </h6>
          </div>
        </div>
        <div className={`col-lg-6 col-md-6 col-sm-6 col-12`}>
           <div className={`${styles.bannerimg}`}>
          <img src={banner}></img>
          </div>
        </div>
       </div>
      </div>
    </div>   

    <div className={`${styles.subbanner} mt-lg-5 mt-4`}>
    <div className={`${styles.subbannertext} px-lg-4 px-2`}>
      <h5>THEY’RE WATCHING US EVERY TIME</h5>
    </div>
      <div className={`${styles.subbannerimg}`}>
        <img src={subbanner}></img>
    </div>
    </div>
    
    <div className={`${styles.context} mt-lg-5 mt-4 px-lg-4 px-2 `}>
    <div className={`${styles.titlecontext}`}>
      <div></div><h5>MINDSET</h5>
    </div>
      <h6>The universe doesn’t care about our hopes or fears. Stars are born, galaxies collapse, and silence endures whether we believe it or not. Truth is beyond belief. The universe is simple – big, indifferent, and waiting. Perhaps our task is not to create reality, but to grow enough to fulfill it.</h6>
    </div>

    <div className={`${styles.maintitlecontent}`}>
      <div className={`${styles.submaintitlecontent}`}>
       <h1 ref={titleRef} className={`${styles.title} ${animate ? styles.fillAnimate : ""}`} >THEY'RE WATCHING US EVERY TIME</h1>
      </div>
    </div>
    
    <div className={`${styles.maincarousel} mt-lg-5 mt-4`}>
      <div className={styles.carouselcontext}>
      <h5>Our Story is in the same Lines</h5>
      <span></span>
      <h6>LIVE, PEACE, WELCOME</h6>
      <h6>Together, these are the lines we all share — the simple truths of what we seek in our lives.</h6>
      </div>
      <div className={`${styles.carousel} mt-3`}>
        <div className={`${styles.group}`}>
          <div className={`${styles.card}`}><img src={caro1}></img></div>
          <div className={`${styles.card}`}><img src={caro2}></img></div>
          <div className={`${styles.card}`}><img src={caro3}></img></div>

          <div className={`${styles.card}`}><img src={caro1}></img></div>
          <div className={`${styles.card}`}><img src={caro2}></img></div>
          <div className={`${styles.card}`}><img src={caro3}></img></div>

          <div className={`${styles.card}`}><img src={caro1}></img></div>
          <div className={`${styles.card}`}><img src={caro2}></img></div>
          <div className={`${styles.card}`}><img src={caro3}></img></div>
        </div>
      </div>
    </div>

    <div className={`${styles.subcontext} mt-lg-5 mt-4 px-lg-4 px-2`}>
    <div className={styles.subtitlecontext}>
      <h5>MY MISSION</h5>
      <span></span>
      <div className={styles.elementp}>
       <p >To share with every person around the world the truth that space is real, vast, and filled with wonders far beyond our imagination. I want people to know that the galaxy is bigger than we think, that mysteries lie beyond our skies, and that we are a part of something greater. By spreading this awareness, I hope to inspire curiosity, unity, and a deeper respect for the universe we all share.</p>
      </div>
    </div>
    </div>
    
    <div className={`${styles.videocapture} mt-lg-5 mt-4 `}>
    <video autoPlay loop muted playsInline>
      <source src={aliendeath} type="video/mp4">
      </source>
    </video>
    <div className={styles.subvideocapture}>
      <h5>SOME FOOTAGE</h5>
      <h6>CAPTURE ON EVERY MOMENT.</h6>
     
     <div className={styles.minisubvideocapture}>
      <video autoPlay loop muted playsInline className='col-12'>
      <source src={aliendeath} type="video/mp4">
      </source>
      </video>
      <div><h6>SHOWREEL</h6><h6>0:11SEC</h6></div>
     </div>

    </div>

    </div>

    </>
  )
}

export default Home;