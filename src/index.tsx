// import Server from "react-dom/server"
// import { PATH } from 'env'

// console.log(`PATH is ${PATH}`)
// // let Greet = ()=><h1>Heelo caihao</h1>
// // console.log(Server.renderToString(<Greet/>))
import { render } from "https://cdn.skypack.dev/react-dom"; 
import React from 'https://cdn.skypack.dev/react'  
let Greet = () => <h1>Hello, juejin!</h1>;  
render(<Greet />, document.getElementById("root"));