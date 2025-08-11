import React, { useState } from 'react'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import { useNavigate } from 'react-router-dom'

export default function AuthPage(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const nav = useNavigate()

  const signup = async ()=> {
    await createUserWithEmailAndPassword(auth,email,password)
    nav('/scripts')
  }
  const signin = async ()=> {
    await signInWithEmailAndPassword(auth,email,password)
    nav('/scripts')
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Sign in / Sign up</h2>
        <input className="w-full mb-3 p-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full mb-3 p-2 border rounded" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="flex gap-2">
          <button onClick={signin} className="px-3 py-2 bg-sky-600 text-white rounded">Sign in</button>
          <button onClick={signup} className="px-3 py-2 bg-slate-200 rounded">Create account</button>
        </div>
      </div>
    </div>
  )
}
