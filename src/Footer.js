import React from 'react'

const Footer = () => {
    return (
        <div>
            <footer className='footer'>
                {/* <div className='social'>
                    <a href="#"><i className="bx bxl-linkedin"></i></a>
                    <a href="#"><i className="bx bxl-github"></i></a>
                    <a href="#"><i className="bx bxl-twitter"></i></a>
                </div> */}
                <ul className="list">
                    <li>
                        <a href="#">FAQ</a>
                    </li>
                     <li>
                        <a href="#">Education</a>
                    </li>
                     <li>
                        <a href="#">About Me</a>
                    </li>
                     <li>
                        <a href="#">Contact</a>
                    </li>
                     <li>
                        <a href="#">Experience</a>
                    </li>

                </ul>
                {/* <p className='copyright'>
                    o 564546
                </p> */}
            </footer>
        </div>
    )
}

export default Footer
