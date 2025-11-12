import React, { useEffect, useState } from 'react'
import API from '../services/api'
export default function Orders(){
  const [orders, setOrders] = useState([])
  useEffect(()=>{ API.get('/orders').then(r=>setOrders(r.data)).catch(()=>setOrders([])) },[])
  return (
    <div>
      <h1 className="page-title">Your Orders</h1>
      {orders.length===0 ? <div>No orders yet</div> : orders.map(o=>(
        <div key={o._id} className="order-card">
          <div>Order: {o._id}</div>
          <div>Total: ${o.totalPrice.toFixed(2)}</div>
          <div>Items: {o.orderItems.map(i=>i.title).join(', ')}</div>
        </div>
      ))}
    </div>
  )
}
