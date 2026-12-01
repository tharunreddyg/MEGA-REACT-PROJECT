import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import store from './store/store.js'
import Authlayout from './components/Authlayout.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import AllPosts from './pages/AllPosts.jsx'
import AddPost from './pages/AddPost.jsx'
import EditPost from './pages/EditPosts.jsx'
import Post from './pages/Post.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Authlayout authentication={false}><Login /></Authlayout> },
      { path: 'signup', element: <Authlayout authentication={false}><Signup /></Authlayout> },
      { path: 'all-posts', element: <Authlayout><AllPosts /></Authlayout> },
      { path: 'add-post', element: <Authlayout><AddPost /></Authlayout> },
      { path: 'edit-post/:slug', element: <Authlayout><EditPost /></Authlayout> },
      { path: 'post/:slug', element: <Post /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
