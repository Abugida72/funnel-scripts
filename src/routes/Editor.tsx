import React, { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'
import { useNavigate } from 'react-router-dom'

export default function Editor(){
  const [name,setName] = useState('')
  const [content,setContent] = useState('')
  const nav = useNavigate()

  const save = async ()=> {
    if(!name) return alert('Give a name')
    await addDoc(collection(db,'scripts'),{ name, content, createdAt: serverTimestamp(), ownerId: null })
    alert('Saved')
    nav('/scripts')
  }

  return (
    <div className="mt-6 max-w-3xl mx-auto">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-3">Editor</h2>
        <input className="w-full mb-3 p-2 border rounded" placeholder="Script name" value={name} onChange={e=>setName(e.target.value)} />
        <textarea className="w-full h-48 p-2 border rounded mb-3" placeholder="Write your script..." value={content} onChange={e=>setContent(e.target.value)} />
        <div className="flex gap-2">
          <button onClick={save} className="px-3 py-2 bg-sky-600 text-white rounded">Save</button>
          <button onClick={()=>{navigator.clipboard.writeText(content); alert('Copied')}} className="px-3 py-2 bg-slate-200 rounded">Copy</button>
        </div>
      </div>
    </div>
  )
}
