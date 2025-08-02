import React from 'react'

function Logo({ width = '100px' }) {
  return (
    <div style={{ width }}>
      <h1 style={{
        fontSize: '2rem',
        fontWeight: '900',
        background: 'linear-gradient(90deg, black, #ffccff, black)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textAlign: 'center',
      }}>
        BlogNest
      </h1>
    </div>
  )
}

export default Logo
