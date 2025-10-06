import styles from './blog.module.css'
import RoswellUFOIncidenimg from '../../assets/images/RoswellUFOInciden.png'
import Flight1628 from '../../assets/images/Flight1628Incident.png'
import ThePhoenixLights from '../../assets/images/ThePhoenixLights.png'
import TheBlackKnightSatellite from '../../assets/images/TheBlackKnightSatellite.png'
import arrow from '../../assets/images/arrow.png'

const Blog = () => {
  return(
    <>
    <div className={`${styles.blogmain} px-lg-4 px-2 `}>
    <div className={styles.blogtitle}>
     <h1><span>BLOG</span>PAGE</h1><p>(04)</p>
    </div>

    <div className={`${styles.imgleft} mt-3`}>
      <div >
        <div><img src={RoswellUFOIncidenimg}></img></div>
        <h6>1947, July, 08</h6>
      </div>
      <div className='text-lg-end text-md-end text-sm-end'>
       <div> 
        <h3>Roswell UFO Inciden</h3>
        <p>In July 1947, something crashed near Roswell, New Mexico. The U.S. military initially reported that it was a “flying disc,” sparking nationwide excitement and speculation about extraterrestrial life. However, the next day, officials retracted the statement, claiming it was a weather balloon.</p>
        <div className={styles.btnReadallLeft}>
          <a href="https://en.wikipedia.org/wiki/Roswell_incident" target='_blank'><button>READ ALL</button></a>
          <div><img src={arrow}></img></div>
        </div>
       </div>
      </div>
    </div>


    <div className={`${styles.imgright} mt-3`}>
      <div className={`${styles.imgrighttext}`}>
       <div> 
        <h3>Flight 1628 Incident</h3>
        <p>On November 17, 1986, Japan Airlines Flight 1628, a cargo flight from Paris to Tokyo via Alaska, reported a close encounter with unidentified flying objects over Alaska. Captain Kenju Terauchi and his crew observed massive, strange craft in the sky, describing one as enormous — larger than an aircraft carrier — with bright lights and unusual movements.</p>
        <div className={styles.btnReadallRight}>
        <a href="https://en.wikipedia.org/wiki/Japan_Air_Lines_Cargo_Flight_1628" target='_blank'><button>READ ALL</button></a>
          <div><img src={arrow}></img></div>
        </div>
       </div>
      </div>
      <div className={`text-end  ${styles.imgrightimg}`}>
        <div className='col-12 d-flex justify-content-end'><img src={Flight1628}></img></div>
        <h6>1986, November, 17</h6>
      </div>
    </div>
    
        <div className={`${styles.imgleft} mt-3`}>
      <div >
        <div><img src={ThePhoenixLights}></img></div>
        <h6>1997, June, 18</h6>
      </div>
      <div className='text-lg-end text-md-end text-sm-end'>
       <div> 
        <h3>The Phoenix Lights</h3>
        <p>On June 18, 1997, thousands of people across Phoenix, Arizona and surrounding areas reported seeing strange lights in the night sky. Witnesses described a massive V-shaped formation of lights, moving silently and slowly across the sky, with some reports of a gigantic craft shadowing the lights.</p>
        <div className={styles.btnReadallLeft}>
             <a href="https://en.wikipedia.org/wiki/Phoenix_Lights" target='_blank'><button>READ ALL</button></a>
          <div><img src={arrow}></img></div>
        </div>
       </div>
      </div>
    </div>

     <div className={`${styles.imgright} mt-3`}>
      <div className={`${styles.imgrighttext}`}>
       <div> 
        <h3>The Black Knight Satellite</h3>
        <p>The Black Knight Satellite is a mysterious object allegedly orbiting Earth, first reported in the 1950s and 1960s. Some researchers and UFO enthusiasts claim it is an ancient artific ial satellite of unknown origin, possibly of extraterrestrial construction.</p>
        <div className={styles.btnReadallRight}>
              <a href="https://en.wikipedia.org/wiki/Black_Knight_satellite_conspiracy_theory" target='_blank'><button>READ ALL</button></a>
          <div><img src={arrow}></img></div>
        </div>
       </div>
      </div>
      <div className={`text-end  ${styles.imgrightimg}`}>
        <div className='col-12 d-flex justify-content-end'><img src={TheBlackKnightSatellite}></img></div>
        <h6>1960, March, 07</h6>
      </div>
    </div>
    </div>
    </>
  )
}

export default Blog;