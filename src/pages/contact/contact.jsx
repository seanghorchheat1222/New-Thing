import styles from './contact.module.css'

const Contact = () => {
  return (
    <>
    <div className={`${styles.contacttitle} mt-3 px-lg-4 px-2`}>
      <h1>Contact US</h1>
      <span><p>CONTACT US</p><h6>WITH SOMETHING NEW!</h6></span>
    </div>
    
    <div className='px-lg-4 px-2 mt-3'>
    <form>
      <div className={styles.inputfield}>
    <div>
      <label><h6>FIRST NAME*</h6></label><br></br>
      <input required></input>
    </div>

    <div>
      <label><h6>LAST NAME*</h6></label><br></br>
      <input></input>
    </div>
      </div>

            <div className={styles.inputfield}>
    <div>
      <label><h6>PHONE NUMBER*</h6></label><br></br>
      <input></input>
    </div>

    <div>
      <label><h6>E-MAIL ADDRESS*</h6></label><br></br>
      <input></input>
    </div>
      </div>

            <div className={styles.inputfield}>
    <div>
      <label><h6>WHERE UR LOCATION*</h6></label><br></br>
      <input></input>
    </div>

    <div>
      <label><h6>INSTAGRAM NICKNAME*</h6></label><br></br>
      <input></input>
    </div>
      </div>



       <div className={styles.textareafield}>
    <div>
      <label><h6>DESCRIPTION*</h6></label><br></br>
      <textarea></textarea>
    </div>
      </div>

      <div className={styles.btnSendmessage}>
        <button>
          SEND MESSAGE
        </button>
      </div>

    </form>
    </div>
    </>
  )
}

export default Contact; 