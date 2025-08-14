import React from "react";
import './App.css' // or a separate Education.css if split

function Education() {
  const timelineData = [
    {
      year: "2015",
      title: "Bachelors Degree- BCA (Bachelos Compter Application)",
      description:
        "Veer Narmand South Gujarat University (VNSGU) INDIA",
    },
    // {
    //   year: "2021",
    //   title: "Higher Secondary Education (12th - Commrece)",
    //   description:
    //   "Institution: D.D.Radadiya Vidhyalaya",
    // },
    
    // {
    //   year: "2021",
    //   title: "Bachelor of Commerce (B.Com)",
    //   description:
    //     "Institution: R.V Patel College Of Commerce & V.L. Shah College of Commerce ",
    // },

    // {
    //   year: "2021",
    //   title: "High school",
    //   description:
    //     "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit delectus ut impedit ducimus quaerat dolorum excepturi velit ipsum. Temporibus aspernatur nihil ex quibusdam, modi alias libero quis?",
    // },
  ];

  return (
    <div className="education" id="Education">
      <h2 className="heading">Education</h2>
      <div className="timeline-items">
        {timelineData.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>
            <div className="timeline-date">{item.year}</div>
            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Education;
