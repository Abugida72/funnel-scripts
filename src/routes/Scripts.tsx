import React, { useEffect, useState } from 'react'
import { collection, addDoc, getDocs, query, orderBy, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../firebase'
import { auth } from '../firebase'

export default function Scripts(){
  const [scripts, setScripts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const load = async ()=> {
    const q = query(collection(db,'scripts'), orderBy('createdAt','desc'))
    const snap = await getDocs(q)
    setScripts(snap.docs.map(d=>({id:d.id,...d.data()})))
    setLoading(false)
  }

  useEffect(()=>{ load() },[])

  const del = async (id:string)=> {
    await deleteDoc(doc(db,'scripts',id))
    setScripts(s=>s.filter(x=>x.id!==id))
  }

  return (
    <div className="mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">My Scripts</h2>
      </div>
      <div className="grid gap-4">
        {loading ? <p>Loading...</p> : scripts.length===0 ? <p>No scripts yet. Create one in Editor.</p> : scripts.map(s=>(
          <div key={s.id} className="p-4 bg-white rounded shadow">
            <div className="flex justify-between">
              <strong>{s.name}</strong>
              <div className="space-x-2">
                <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(s.content)}`} download={`${s.name||'script'}.txt`} className="text-sm">Download</a>
                <button onClick={()=>del(s.id)} className="text-sm text-red-500">Delete</button>
              </div>
            </div>
            <pre className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{s.content}</pre>
          </div>
        ))}
      </div>
    </div>
  )
}
