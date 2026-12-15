import React from 'react'

export default function Card(props: { icon?: string; title: string; des: string }) {
  return (
    <div
      className="card"
      style={{
        borderRadius: '50px 50px 50px 0',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
        padding: '30px',
        backgroundColor: "#FAFAFA",
      }}
    >
      {props.icon && <img src={props.icon} alt="icon" style={{ width: '24px', height: '24px', marginBottom: '8px' }} />}
      <p style={{ fontWeight: 'bold', margin: 0, marginBottom: '5px' }}>{props.title}</p>
      <p style={{ marginTop: '5px' }}>{props.des}</p>
    </div>
  )
}
