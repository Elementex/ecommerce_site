import React, { useState } from 'react'
import API from '../services/api'
import { useNavigate } from 'react-router-dom'
export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const navigate=useNavigate()
  const submit = async e => { e.preventDefault(); try { const { data } = await API.post('/auth/register',{ name, email, password }); localStorage.setItem('token', data.token); localStorage.setItem('user', JSON.stringify({ _id: data._id, name: data.name, email: data.email })); navigate('/') } catch { alert('Register failed') } }
  return (
    <div className="auth-card">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn" type="submit">Register</button>
      </form>
    </div>
  )
}
