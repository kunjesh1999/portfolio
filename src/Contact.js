import React from 'react'

const Contact = () => {
  return (
    <div>
      <div className='contact' id='Contact'>
        <h2 className='heading'>Contact <span>Me</span></h2>
         
         
        {/* <div className='input-group'>
         Name:Falguni Patel
         Email :falgunispatel811@gmail.com
         Address:1112 9th street South West, Cell-403-390-0353
Calgary,Alberta,T2R0Y5
    Mo:403-390-0353

        </div> */}
        {/* <form action="">
          
            <div className="input-group">
              <div className="input-box">
                <input type='text' placeholder='Full Name' />
                <input type='email' placeholder='Email' />
              </div>
              <div className="input-box">
                <input type='number' placeholder='Phone Number' />
                <input type='text' placeholder='Subject' />

              </div>
            </div>
            <div className="input-group-2">
              <textarea nme="" id="" cols="30" rows="10" placeholder="Your message" ></textarea>
              <input type="submit" value="Send Message" class="btn" />
            </div>
          
        </form> */}
<form action="" className="contact-form">
  <div className="input-group">
    <div className="input-box">
      <label htmlFor="fullName">Full Name</label>
      <input type="text" id="fullName" value="Falguni Patel" readOnly />

      <label htmlFor="email">Email</label>
      <input type="email" id="email" value="falgunispatel811@gmail.com" readOnly />
    </div>

    <div className="input-box">
      <label htmlFor="phone">Phone Number</label>
      <input type="text" id="phone" value="403-390-0353" readOnly />

      <label htmlFor="address">Address</label>
      <input type="text" id="address" value="1112 9th Street SW, Calgary, Alberta, T2R0Y5" readOnly />
    </div>
  </div>

  {/* <div className="input-group-2">
    <label htmlFor="message">Your Message</label>
    <textarea
      name="message"
      id="message"
      cols="30"
      rows="10"
      placeholder="Your message"
    ></textarea>
  </div> */}
</form>




      </div>
    </div>
  )
}

export default Contact
