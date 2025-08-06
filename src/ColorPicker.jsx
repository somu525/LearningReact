import React,{ useState } from 'react';
function ColorPicker() {
    const [color, setColor] = useState('#ffffff');
    function handleColorChange(event) {
        setColor(event.target.value);
    }
  return (
    <>
      <h1>Color Picker</h1> 
      <div style={{backgroundColor: color}}>
        <p> Selected-Colour : {color}</p>
      </div>
      <label> Select a colour:</label>
      <input type="color" value={color} onChange={handleColorChange} />
    </>
  );
} 
export default ColorPicker;