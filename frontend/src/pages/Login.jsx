import React, { useState, useContext } from 'react'
import API from '../services/api'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const navigate=useNavigate()
  const { login } = useContext(AuthContext)
  const submit = async (e)=>{ e.preventDefault(); try { const { data } = await API.post('/auth/login',{ email, password }); login(data); navigate('/') } catch (err) { alert('Login failed') } }
  return (
    <div className="auth-card">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  )
}
