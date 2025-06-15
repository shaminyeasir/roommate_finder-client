import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './layouts/MainLayout.jsx';
import Home from './pages/Home.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ErrorPage from './layouts/ErrorPage.jsx';
import AddToFindRoommate from './pages/AddToFindRoommate.jsx';
import BrowseListing from './pages/BrowseListing.jsx';
import MyListings from './pages/MyListings.jsx';
import Details from './pages/Details.jsx';
import UpdatePost from './pages/UpdatePost.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: () => fetch('http://localhost:3000/posts_6'),
        Component: Home
      },
      {
        path: "/login",
        Component: Login
      },
      {
        path: "/register",
        Component: Register
      },
       {
        path: "/addroommate",
        // Component: AddToFindRoommate,
        element: <PrivateRoute><AddToFindRoommate></AddToFindRoommate></PrivateRoute>
      },
       {
        path: "/browselisting",
        loader: () => fetch('http://localhost:3000/posts'),
        Component: BrowseListing
      },
       {
        path: "/mylistings",
        //Component: MyListings,
        element: <PrivateRoute><MyListings></MyListings></PrivateRoute>
      },
        {
        path: "/post/:id",
        // Component: Details,
        element: <PrivateRoute><Details></Details></PrivateRoute>
      },
      {
        path:"/updatepost/:id",
        // Component: UpdatePost,
        element: <PrivateRoute><UpdatePost></UpdatePost></PrivateRoute>
      }

    ]
  }
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
)

