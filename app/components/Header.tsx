'use client'

import { useState } from 'react'
import LoginModal from './LoginModal'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="topbar-wrap">
        <div className="topbar">
          <div className="brand-wrap">
            <div className="brand-badge">P</div>
            <div>
              <div className="brand">EAGLE-NET</div>
              <div className="brand-sub">Premium Experience</div>
            </div>
          </div>

          <nav className="nav-links">
            <a href="#">Trang chủ</a>
            <a href="#">Tính năng</a>
            <a href="#">Bảng giá</a>
            <a href="#">Liên hệ</a>
          </nav>

          <button className="login-btn" onClick={() => setOpen(true)}>
            Đăng nhập
          </button>
        </div>
      </header>

      {open && <LoginModal onClose={() => setOpen(false)} />}
    </>
  )
}