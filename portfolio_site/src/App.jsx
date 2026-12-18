import './App.scss';
import TypewriterEffect from './components/typewriter';

function App() {
  return (
    <div className='container'>
      <div className='nav'>
        <p><a href='#projects'>Projects</a></p>
        <a href='#work'><p>Work</p></a>
        <a href='#contact'><p>Contact</p></a>
        <a href='#travel'><p>Travel</p></a>
      </div>

      <div className='intro'>
        <div className='name'>
          <div className='left'>
            <h1>{">"}</h1>
          </div>
          <div className='right'>
            <h1><TypewriterEffect text={"Connor Finnegan\n"} speed={100}  /></h1>
          </div>
        </div>

        <div className='about'>
          <div className='experience'>
            <h3>Experience</h3>
            <p>IT Coordinator at East Cambridge Savings Bank</p>
            <p>Computer Science Graduate from Umass Boston</p>
            <p>Aspiring Software Engineer</p>
          </div>

          <div className='contact'>
            <h3>Contact</h3>
            <p>Number: 781-539-3482</p>
            <p>Email: Cfinnegan827@gmail.com</p>
            <p>Resume</p>
          </div>
        </div>
      </div>

      <div className='projects'></div>
      <div className='experience'></div>
      <div className='travel'></div>
      <div className='classes'></div>
    </div>
  );
}

export default App;
