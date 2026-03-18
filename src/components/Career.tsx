import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Hammer Tech</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Built 6+ complete applications using React.js and React Native.
              Integrated backend authentication using Node.js & Firebase.
              Developed responsive UI/UX for web and mobile platforms.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Full Stack Developer</h4>
                <h5>Spectrum Cloud</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Worked on 27 mobile apps to scale working model, driving
              architecture decisions and delivering high-performance solutions
              across web and mobile platforms.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Freelancer</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building end-to-end software solutions for startup founders and
              established firms — from web apps to mobile platforms. Making
              technology simple, accessible, and ready to ship.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
