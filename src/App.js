import './App.css';
import NavBar from './Components/NavBar';
import TextBox from './Components/TextBox';
import About from './Components/about';
function App() {
  return (
    <div className="App">
<NavBar title='TextUTILS' about='About Us'></NavBar>
<div className='container my- 3' >
<TextBox Heading='Enter Something below to analyze'/>
<About></About>


</div>
    </div>
    
  )
}

export default App;
