import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './components/NotFoundPage'
import AdminLayout from './layout/AdminLayout'
import Dashboard from './pages/Dashboard'
import Teachers from './pages/Teachers'
import Students from './pages/Student'
import StudentDetail from './pages/StudentDetail'
function App() {
  return (
   <BrowserRouter>
      <Routes>
          <Route path='/' element={<LoginPage/>}/>
          <Route path='*' element={<NotFoundPage/>}/>
          <Route path='/admin' element={
            <AdminLayout>
              <Dashboard/>
            </AdminLayout>
          }/>
           <Route path='/admin/teachers' element={
            <AdminLayout>
              <Teachers/>
            </AdminLayout>
          }/>
          <Route path='/admin/students' element={
            <AdminLayout>
              <Students/>
            </AdminLayout>
          }/>
            <Route path='/admin/students/:id' element={
            <AdminLayout>
              <StudentDetail/>
            </AdminLayout>
          }/>
          
      </Routes>
   </BrowserRouter>
  )
}

export default App