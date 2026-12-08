/*import React from "react";
import Mobile from "./Mobile";

function Electronics(data) {
    console.log(data);
  return (
    <div>
      <h2>Electronics Component</h2>
      <Mobile mobile={data.mobile} />
    </div>
  );
}
export default Electronics;*/

import React from 'react'
import Mobile from './Mobile'

function Electronics() {
  return (
    <div>
      <h2>Electronics Page</h2>
      <Mobile />
    </div>
  )
}

export default Electronics