import React, { useState } from 'react'
import Cal1 from './Components/Cal1';
import Input from './Components/Input';

const App = () => {
  let arr=['C',1,2,'+',3,4,'-',5,6,'*',7,8,'/','=',9,0,'.'];
  const [value, setValue] = useState("")
  function handleclick(btn)
  {
      setValue(value + btn);
 if (btn === 'C') {
    setValue("");
  }

  else if (btn === '=') {
    try {
      let result = eval(value);
      setValue(result.toString());
    } catch {
      setValue("Error");
    }
  }

  // prevent multiple operators like ++, --, etc.
  else if (['+', '-', '*', '/'].includes(btn)) {
    if (value === "") return;

    let last = value[value.length - 1];
    if (['+', '-', '*', '/'].includes(last)) return;

    setValue(value + btn);
  }

  // prevent multiple dots
  else if (btn === '.') {
    let parts = value.split(/[\+\-\*\/]/);
    if (parts[parts.length - 1].includes('.')) return;

    setValue(value + btn);
  }

  else {
    setValue(value + btn);
  }

  }
  return (<div style={{alignContent:'center', border:"3px solid black", boxSizing:"content-box", width:'400px', margin:'100px'}}>
    <Input value={value}/>
      <Cal1 arr1={arr} onButtonClick={handleclick}/>
      
    </div>
  )
}

export default App
