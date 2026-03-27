export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-pill">
          <span className="dot" />
          Nền tảng hiện đại website tối ưu vippro chill chill
        </div>

        <h1>
          Chào mừng bạn 
          <span className="hero-gradient"> đến website </span>
          by Dat
        </h1>

        <p>
          Giao diện landing page phong cách premium với nút tài khoản ở góc trên. 
          Người dùng chỉ cần bấm vào để mở popup đăng nhập mượt mà và hiện đại.
        </p>

        <div className="hero-actions">
          <button className="primary-action">Khám phá ngay</button>
          <button className="secondary-action">Xem demo</button>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <h3>99.9%</h3>
            <span>Độ ổn định hệ thống</span>
          </div>
          <div className="stat-card">
            <h3>24/7</h3>
            <span>Hỗ trợ khách hàng</span>
          </div>
          <div className="stat-card">
            <h3>10K+</h3>
            <span>Người dùng tin tưởng</span>
          </div>
        </div>
      </div>
    </section>
  )
}