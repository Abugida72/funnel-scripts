import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'

export default function Header({user}:{user:any}){
  const nav = useNavigate()
  const logout = async ()=> {
    try { await signOut(auth) } catch(e){}
    nav('/')
  }
  return (
    <header className="bg-white shadow">
      <div className="max-w-4xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="font-bold text-lg">Funnel Scripts</Link>
        <nav className="space-x-3">
          <Link to="/" className="text-slate-600">Home</Link>
          <Link to="/templates" className="text-slate-600 hidden">Templates</Link>
          {user ? (
            <>
              <Link to="/scripts" className="text-slate-700">My Scripts</Link>
              <Link to="/editor" className="text-slate-700">Editor</Link>
              <button onClick={logout} className="ml-2 px-3 py-1 bg-slate-100 rounded">Sign out</button>
            </>
          ) : (
            <Link to="/auth" className="px-3 py-1 bg-slate-100 rounded">Sign in</Link>
          )}
        </nav>
      </div>
    </header>
  )
}
