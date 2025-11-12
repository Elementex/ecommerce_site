import React, { useContext, useState } from 'react'
import API from '../services/api'
import { useNavigate } from 'react-router-dom'
export default function Checkout(){
  const navigate = useNavigate()
  const cart = JSON.parse(localStorage.getItem('cart')||'[]')
  const total = cart.reduce((s,i)=>s + i.price * i.qty,0)
  const [loading, setLoading] = useState(false)
  const handleCheckout = async ()=>{
    setLoading(true)
    try {
      await API.post('/orders', { orderItems: cart.map(i=>({ product: i.product, title: i.title, qty: i.qty, price: i.price })), totalPrice: total })
      localStorage.removeItem('cart')
      navigate('/orders')
    } catch (err) {
      alert('You must be logged in to place an order.')
      navigate('/login')
    } finally { setLoading(false) }
  }
  return (
    <div>
      <h1 className="page-title">Checkout</h1>
      <div className="checkout-card">
        <div>Order total: ${total.toFixed(2)}</div>
        <button className="btn" onClick={handleCheckout} disabled={loading}>{loading ? 'Placing order...' : 'Place order'}</button>
      </div>
    </div>
  )
}
