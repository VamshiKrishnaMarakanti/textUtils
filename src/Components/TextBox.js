import React, {useState} from 'react' 

export default function TextBox(props) {
    const [text,setText]=useState('Enter text here.')
    const handleChange=(event) =>  {
      setText(event.target.value)
      }

    const handleUpClick=() => {
      let newText= text.toUpperCase();
      setText(newText);

      console.log(newText)
    }
    const handleLoClick=() => {
      let newText= text.toLowerCase();
      setText(newText);
      console.log(newText)
    }
    return (
      <>
    <div className='container'>  
<div class="mb - 3">
  <h1>{props.Heading}</h1>
  <textarea class="form-control" id="Text-Box" rows="8" value={text} onChange={handleChange}></textarea>
</div>
<button className='btn btn-primary my-3'onClick={handleUpClick}>Convert To Upper case </button>
<button className='btn btn-primary mx-3'onClick={handleLoClick}>Convert To Upper case </button>
    </div>
    <div className='container'>
      <h2>Text Summary</h2>
      <p>you have {text.split(" ").length} words & {text.length} charcters</p>
      <p>Takes {0.008 * text.split(" ").length} minutes for user to read</p>
      <h3>Summary</h3>
      <p>{text}</p>
    </div>
    
    </>
  )
}


