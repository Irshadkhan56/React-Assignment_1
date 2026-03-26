import "./index.css";
import profileImage from "./assets/Profile image.jpeg";
const App = () => {
  return (
    <>
      <div className="profile-container">
       

        <h1 className="name">Irshad Ullah</h1>

        <p className="bio">
          I am a passionate frontend developer learning React. 
          I enjoy building modern and responsive web applications.
        </p>
         <img className="image" src={profileImage} alt="Profile" />

        <h2>Skills</h2>
        <ul className="skills-list">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
        </ul>

        <footer className="footer">
          <p>© 2026 Irshad Ullah | React Assignment #1</p>
        </footer>

      </div>
    </>
  );
};

export default App;