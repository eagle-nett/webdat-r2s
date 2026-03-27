'use client'

import { useState } from 'react'

export default function LoginModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (email === 'admin@example.com' && password === '123456') {
      setMessage('Đăng nhập thành công!')
      setSuccess(true)
    } else {
      setMessage('Sai email hoặc mật khẩu!')
      setSuccess(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <div className="modal-icon">☺☺</div>
        <h2>Welcome to here</h2>
        <p className="modal-subtitle">
          Đăng nhập để tiếp tục sử dụng nền tảng premium của bạn
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-wrap">
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-wrap">
            <label>Mật khẩu</label>
            <input
              type="password"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label className="remember-me">
              <input type="checkbox" />
              Ghi nhớ đăng nhập
            </label>
            <span className="forgot-link">Quên mật khẩu?</span>
          </div>

          <button type="submit" className="submit-btn">
            Đăng nhập
          </button>
        </form>

        {message && (
          <div className={success ? 'message success' : 'message error'}>
            {message}
          </div>
        )}

        <p className="demo-note">
          Login: <strong>user</strong> / <strong>pass</strong>
        </p>
      </div>
    </div>
  )
}