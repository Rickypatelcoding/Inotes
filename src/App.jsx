import './App.css'  
import Navbar from './components/Navbar'
import Home from './components/Home'
import ViewNotes from './components/ViewNotes'
import Notes from './components/Notes'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  const router = createBrowserRouter(
    [
      {
        path: '/',
        element: <div>
          <Navbar/>
          <Home/>
        </div>,
      },
      {
        path: '/notes',
        element: <div>
          <Navbar/>
          <Notes/>
        </div>,
      },
      {
        path: '/notes/:id',
        element: <div>
          <Navbar/>
          <ViewNotes/>
        </div>,
      },
    ]
  )
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
