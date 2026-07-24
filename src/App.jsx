import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home';
import About from './components/About';
import Service from './components/Service';
import Contuct from './components/Contuct';
import Nav from './components/Nav';
import Error from './components/Error';
import WelcomeMsg from './components/WelcomeMsg';
import Template from './components/Template';

const router = createBrowserRouter([
{
  path:"/",
  element:<Template/>,
  children:[
  {
      path:"/",
      element:<Home/>
  },
  {
    path:"/About",
    element:<About/>
  },
  {
    path:"/Contuct",
    element:<Contuct/>
  },
  {
    path:"/Service",
    element:<Service/>
  },
  {
    path:"/Welcome/:userName",
    element:<WelcomeMsg/>
  },
  {
    path:"/*",
    element:<Error/>
  }
  ]
}
]);
function App() {
  return (
    
    <RouterProvider router={router}/>
    
  )
}

export default App
