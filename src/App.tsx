import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Home from './routes/Home'
import AuthPage from './routes/AuthPage'
import Scripts from './routes/Scripts'
import Editor from './routes/Editor'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'

export default function App(){
  const [user, setUser] = useState<any>(null)
  useEffect(()=> {
    const unsub = onAuthStateChanged(auth, u=> setUser(u))
    return unsub
  },[])
  return (
    <div className={user ? 'min-h-screen bg-white' : 'min-h-screen bg-slate-50'}>
      <Header user={user} />
      <main className="max-w-4xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/scripts" element={user ? <Scripts /> : <Navigate to="/auth" replace />} />
          <Route path="/editor" element={user ? <Editor /> : <Navigate to="/auth" replace />} />
          <Route path="*" element={<Navigate to='/' replace />} />
        </Routes>
      </main>
    </div>
  )
}
