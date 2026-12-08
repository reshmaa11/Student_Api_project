
/*function Flipkart(data) {
    console.log(data);
  return (
    <div>
      <h1>Flipkart Component</h1>

      <Electronics mobile={data.Mobile} />
    </div>
  );
}

export default Flipkart;*/
import React from 'react'
import Electronics from './Electronics'

function Flipkart() {
  return (
    <div>
      <h1>Welcome to Flipkart</h1>
      <Electronics />
    </div>
  )
}

export default Flipkart
