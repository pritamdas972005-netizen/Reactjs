import logo from './logo.svg';

import './App.css';
import React from 'react';
import Welcome from './component/Welcome';
import User from './component/User';
function App(){
  return(
    <div>
      <Welcome/>
      <User username= " Pritam "/>
    </div>
  )
}


    //DOM code 
    /*return( React.createElement('div',{className:"App"}),
    React.createElement('h1',null,'pritam study in BCA')
  );*/

export default App;
