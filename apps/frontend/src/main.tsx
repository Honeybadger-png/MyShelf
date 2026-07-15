
import { createRoot } from 'react-dom/client'
import './index.css'
import Root from './root.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import  Home  from './pages/home.tsx'
import AuthLayout from './pages/auth-layout.tsx'
import Login from './features/auth/login.tsx'
import Register from './features/auth/register.tsx'
import Books from './features/books-display/books.tsx'
import HomeFeed from './features/main-display/home-feed.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
      {path: "", Component: Home,
        children:[
          {index:true, Component: HomeFeed},
          {path: "books", Component: Books}
        ]
      },
      {
        path: "auth",
        Component: AuthLayout,
        children: [
          {path: "login",Component: Login},
          {path: "register", Component: Register}
        ]
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router}>

  </RouterProvider>
)
