import './App.css'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Project from './components/Project'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/project', element: <Project /> },
  { path: '/skills', element: <Skills /> },
  { path: '*', element: <Home /> },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
