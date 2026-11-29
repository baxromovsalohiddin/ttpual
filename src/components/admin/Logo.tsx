import React from 'react'

/** Shown on the admin login screen. */
export function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/shield.png" alt="" width={56} height={66} />
      <div style={{ lineHeight: 1.2 }}>
        <div style={{ fontSize: 20, fontWeight: 700 }}>TTPU Academic Lyceum</div>
        <div style={{ fontSize: 13, opacity: 0.7 }}>Website administration</div>
      </div>
    </div>
  )
}
