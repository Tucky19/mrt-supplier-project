// app/home-b/page.tsx
import Image from "next/image";

const HERO_IMAGE = "/images/mrt-hero.png"; // เปลี่ยนตามไฟล์จริง

export default function HomeB() {
  return (
    <div className="mrt-page">
      <header className="mrt-nav">
        <div className="mrt-container mrt-nav-inner">
          <a href="/home-b" className="mrt-logo">
            <div className="mrt-logo-mark">MRT</div>
            <div className="mrt-logo-text">
              <span className="mrt-logo-main">MRT SUPPLIER</span>
              <span className="mrt-logo-sub">Industrial Parts & Filters</span>
            </div>
          </a>

          <nav className="mrt-nav-links">
            <a href="#products">Products</a>
            <a href="#industries">Industries</a>
            <a href="#why">Why Us</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="mrt-btn mrt-btn-primary">
            Get a Quote
          </a>
        </div>
      </header>

      <main id="top" className="mrt-body">
        {/* HERO */}
        <section className="mrt-hero mrt-hero--overlay">
          <div className="mrt-hero-image-wrapper">
            <Image
              src={HERO_IMAGE}
              alt="Bearings and filters"
              fill
              priority
              className="mrt-hero-image-overlay"
            />
          </div>

          <div className="mrt-hero-gradient" />

          <div className="mrt-hero-content">
            <div className="mrt-container">
              <p className="mrt-hero-kicker">INDUSTRIAL SUPPLY PARTNER</p>

              <h1 className="mrt-hero-heading">
                Industrial Bearings &amp; Filters
              </h1>

              <p className="mrt-hero-subtext">
                ผู้จัดหาตลับลูกปืนและไส้กรองอุตสาหกรรมจาก NTN, Donaldson และ
                MANN-FILTER สำหรับโรงงานและเครื่องจักรหนัก
              </p>

              <div className="mrt-hero-actions">
                <a href="#contact" className="mrt-btn mrt-btn-primary">
                  ขอใบเสนอราคา
                </a>
                <a href="#products" className="mrt-btn mrt-btn-outline">
                  ดูสินค้า
                </a>
              </div>

              <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <span className="mrt-brand-pill">NTN Bearings</span>
                <span className="mrt-brand-pill">Donaldson Filters</span>
                <span className="mrt-brand-pill">MANN-FILTER</span>
              </div>
            </div>
          </div>
        </section>

        {/* BODY – Clean Layout */}
        <HomeLayoutClean />

        <footer className="mrt-footer">
          <div className="mrt-container mrt-footer-inner">
            <span>© {new Date().getFullYear()} MRT Supplier Co., Ltd.</span>
            <span>Bearings • Industrial Filters • Factory Parts</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ===== LAYOUT B ===== */

function HomeLayoutClean() {
  return (
    <>
      <section className="mrt-section mrt-brand-strip">
        <div className="mrt-container">
          <p className="mrt-section-kicker">Trusted Brands</p>
          <div className="mrt-brand-row">
            <span className="mrt-brand-pill">NTN</span>
            <span className="mrt-brand-pill">Donaldson</span>
            <span className="mrt-brand-pill">MANN-FILTER</span>
          </div>
        </div>
      </section>

      <section id="products" className="mrt-section">
        <div className="mrt-container">
          <h2 className="mrt-section-title">Product Categories</h2>

          <div className="mrt-product-grid">
            <div className="mrt-card">
              <h3 className="mrt-card-title">Bearings</h3>
              <p className="mrt-card-text">
                ครบไลน์ Deep Groove, Spherical, Tapered, Needle,
                Super Precision และ Hub Bearings
              </p>
            </div>

            <div className="mrt-card">
              <h3 className="mrt-card-title">Industrial Filters</h3>
              <p className="mrt-card-text">
                ไส้กรอง Oil, Fuel, Air, Hydraulic, Oil Separator และ Cartridge Filters
              </p>
            </div>

            <div className="mrt-card">
              <h3 className="mrt-card-title">Other Industrial Parts</h3>
              <p className="mrt-card-text">
                อะไหล่โรงงานและชิ้นส่วนบำรุงรักษา (MRO)
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="industries" className="mrt-section mrt-section-alt">
        <div className="mrt-container">
          <h2 className="mrt-section-title">Industries We Serve</h2>

          <div className="mrt-industry-grid">
            <div className="mrt-chip-card">
              <h3>Factory & Manufacturing</h3>
              <p>สายการผลิตและเครื่องจักรอุตสาหกรรม</p>
            </div>
            <div className="mrt-chip-card">
              <h3>Construction & Heavy Equipment</h3>
              <p>รถขุด รถเครน รถยก และเครื่องจักรหนัก</p>
            </div>
            <div className="mrt-chip-card">
              <h3>Maintenance & MRO</h3>
              <p>งานบำรุงรักษาและอะไหล่ทดแทน</p>
            </div>
            <div className="mrt-chip-card">
              <h3>Transport & Marine</h3>
              <p>ขนส่งและระบบเรือ</p>
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="mrt-section">
        <div className="mrt-container">
          <h2 className="mrt-section-title">Why MRT Supplier?</h2>

          <div className="mrt-product-grid">
            <div className="mrt-card">
              <h3 className="mrt-card-title">ของแท้จากแบรนด์ชั้นนำ</h3>
              <p className="mrt-card-text">
                สินค้าจาก NTN, Donaldson และ MANN-FILTER พร้อมรับประกันคุณภาพ
              </p>
            </div>

            <div className="mrt-card">
              <h3 className="mrt-card-title">ช่วยเทียบเบอร์</h3>
              <p className="mrt-card-text">
                ส่งรูปสินค้าหรือ Part Number มาให้เรา ทีมงานช่วยเทียบให้ฟรี
              </p>
            </div>

            <div className="mrt-card">
              <h3 className="mrt-card-title">สต็อกพร้อมส่ง</h3>
              <p className="mrt-card-text">
                สินค้าพร้อมจัดส่งทั่วประเทศ ลดเวลาหยุดเครื่องจักร
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mrt-section mrt-section-alt">
        <div className="mrt-container">
          <h2 className="mrt-section-title">How to Order</h2>

          <div className="mrt-product-grid">
            <div className="mrt-card">
              <h3 className="mrt-card-title">1. ส่งข้อมูล</h3>
              <p className="mrt-card-text">ส่ง Part Number หรือรูปสินค้า</p>
            </div>
            <div className="mrt-card">
              <h3 className="mrt-card-title">2. รับคำแนะนำ</h3>
              <p className="mrt-card-text">ทีมงานช่วยเทียบเบอร์ พร้อมใบเสนอราคา</p>
            </div>
            <div className="mrt-card">
              <h3 className="mrt-card-title">3. จัดส่งสินค้า</h3>
              <p className="mrt-card-text">ส่งทั่วประเทศ ถึงโรงงานหรือไซต์งาน</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mrt-section">
        <div className="mrt-container">
          <h2 className="mrt-section-title">Contact / ขอใบเสนอราคา</h2>

          <div className="mrt-contact-layout">
            <div>
              <p className="mrt-contact-text">
                ส่งรายละเอียด Part Number, รูปสินค้า หรือความต้องการเพื่อให้ทีมงานช่วยดูให้ฟรี
              </p>

              <ul className="mrt-contact-list">
                <li>โทร: 0X-XXX-XXXX</li>
                <li>LINE: @mrt-supplier</li>
                <li>อีเมล: sales@mrt-supplier.com</li>
              </ul>
            </div>

            <form className="mrt-contact-form">
              <div className="mrt-form-field">
                <label>ชื่อผู้ติดต่อ / บริษัท</label>
                <input placeholder="บริษัท ABC" />
              </div>
              <div className="mrt-form-field">
                <label>เบอร์ติดต่อ</label>
                <input placeholder="0X-XXX-XXXX" />
              </div>
              <div className="mrt-form-field">
                <label>อีเมล</label>
                <input placeholder="name@company.com" />
              </div>
              <div className="mrt-form-field">
                <label>รายละเอียดเพิ่มเติม</label>
                <textarea rows={4} />
              </div>
              <button className="mrt-btn mrt-btn-full mrt-btn-primary">
                ส่งคำขอใบเสนอราคา
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
