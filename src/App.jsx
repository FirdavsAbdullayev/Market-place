import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Log/Login'
import Sign from './pages/Sign in/Sign'
import Shop from './pages/Shop/Shop'
import Service from './pages/Service/Service'
import Post from './pages/product post/Post'

const App = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Login />}></Route>
            <Route path='Log' element={<Login />}></Route>
            <Route path='Sign' element={<Sign />}></Route>
            <Route path='Shop' element={<Shop />}></Route>
            <Route path='Service' element={<Service />}></Route>
            <Route path='Post' element={<Post />}></Route>
            <Route path='*' element={<h1 >Page not found</ h1>}></Route>
        </Routes>
    </div>
  )
}

export default App