import React from 'react'

export default function WhatWeOffer(props: { icon?: string; title?: string; des?: string }) {
  return (
    <>
      <div className="card">
        <div
          style={{
            width: '290px',
            height: '300px',
            borderRadius: '0 50px 0 50px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
            backgroundColor: 'white',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          <img src={props.icon} alt="icon" style={{ width: '90px', height: '70px' }} />
          <h1 style={{ fontSize: '24px', margin: '15px 0 10px' }}>{props.title || 'Title'}</h1>
          <p style={{ margin: 0 }}>{props.des || 'Description'}</p>
        </div>
      </div>
    </>
  )
}
