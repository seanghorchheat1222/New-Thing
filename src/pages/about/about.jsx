import styles from './about.module.css'
import GaryMcKinnon from '../../assets/images/GaryMcKinnon.png'
import GaryMcKinnonvideo from '../../assets/videos/GaryMcKinnon.mp4'

const About = () => {
  return (
  <>
    <div className={styles.titledisplay}><h1>ABOUT</h1></div>
    <div className={` ${styles.mainabout} mt-3`}>
     <div className={styles.aboutcontext}>
      <h1>ABOUT</h1>

     <div className={styles.subaboutcontext}>
        <div></div>
        <h6>Gary McKinnon is a Scottish hacker who, in the early 2000s, accessed 97 U.S. military and NASA computers over a 13-month period. He claimed to be searching for evidence of UFOs, suppressed free energy technologies, and a secret space fleet.</h6>
      </div>

      <div className={styles.displaysubaboutcontext}>
        <div className={styles.subaboutcontext}>
        <div></div>
        <h6>His actions were described by U.S. authorities as the "biggest military computer hack of all time, causing significant disruptions to military networks and costing over $700,000 in damages.</h6>
      </div>
      </div>

      <div className={styles.aboutcontextvideo}>
        <video autoPlay loop muted playsInline>
          <source src={GaryMcKinnonvideo}>
          </source>
        </video>
        <div>
           <h6>SHOWREEL</h6>
           <h6>0:11SEC</h6>
        </div>
      </div>

         <div className={styles.subaboutcontext}>
        <div></div>
        <h6>McKinnon's motivations were rooted in his belief that the U.S. government was concealing information about extraterrestrial life and advanced technologies. He alleged to have found documents listing "Non-Terrestrial Officers" and details about spacecraft, which fueled his claims of a hidden space program.</h6>
      </div>


        <div className={styles.subaboutcontext} >
        <div></div>
        <h6>His case garnered significant public attention, leading to a prolonged legal battle over his extradition to the United States. In 2012, the UK government blocked the extradition on human rights grounds, citing the risk of suicide due to his Asperger's syndrome and depression.</h6>
      </div>
       </div>

     <div className={styles.aboutimg}>
      <div className={styles.subaboutimg}>
        <img src={GaryMcKinnon}></img>
      </div>
      <div className={styles.aboutimgcontext}>
      <div>
        <p><span></span>His actions were described by U.S. authorities as the "biggest military computer hack of all time, causing significant disruptions to military networks and costing over $700,000 in damages.</p>
      </div>
      <div>
        <p>Hacking wasn’t about personal gain; it was a quest for transparency and truth.</p>
      </div>
      
      </div>
     </div>
  </div>
  </>

  )
}

export default About;