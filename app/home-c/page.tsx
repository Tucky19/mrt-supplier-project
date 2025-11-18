// app/home-c/page.tsx
import Image from "next/image";

const HERO_IMAGE = "/images/mrt-hero.png"; // เปลี่ยนตาม path ภาพจริงของ Tony

export default function HomeC() {
  return (
    <div className="mrt-page">
      {/* NAVBAR */}
      <header className="mrt-nav">
        <div className="mrt-container mrt-nav-inner">
          <a href="/home-c" className="mrt-logo">
            <div className="mrt-logo-mark">MRT</div>
            <div className="mrt-logo-text">
              <span className="mrt-logo-main">MRT SUPPLIER</span>
              <span className="mrt-logo-sub">Industrial Parts &amp; Filters</span>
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

      {/* BODY */}
      <main id="top" className="mrt-body">
        {/* HERO – Hybrid Dark Hero */}
        <section className="mrt-hero mrt-hero--overlay">
          <div className="mrt-hero-image-wrapper">
            <Image
              src={HERO_IMAGE}
              alt="Industrial bearings and filters"
              fill
              priority
              className="mrt-hero-image-overlay"
            />
          </div>

          {/* gradient ทับให้ตัวอักษรอ่านง่ายขึ้น */}
          <div className="mrt-hero-gradient" />

          <div className="mrt-hero-content">
            <div className="mrt-container">
              <p className="mrt-hero-kicker">
                MRT SUPPLIER • BEARINGS &amp; FILTERS
              </p>

              <h1 className="mrt-hero-heading">
                Supplying Industrial Parts &amp; Equipment
              </h1>

              <p className="mrt-hero-subtext">
                ครบทั้งตลับลูกปืนและไส้กรองสำหรับโรงงาน เครื่องจักรหนัก
                ระบบไฮดรอลิก และงานซ่อมบำรุง พร้อมช่วยเทียบเบอร์
                และแนะนำรุ่นที่เหมาะสมกับการใช้งานจริง
              </p>

              <div className="mrt-hero-actions">
                <a href="#contact" className="mrt-btn mrt-btn-primary">
                  ขอใบเสนอราคา
                </a>
                <a href="#products" className="mrt-btn mrt-btn-outline">
                  ดูสินค้าทั้งหมด
                </a>
              </div>

              <div
                style={{
                  marginTop: "1.5rem",
                  display: "flex",
                  gap: "0.5rem",
                  flexWrap: "wrap",
                }}
              >
                <span className="mrt-brand-pill">NTN Bearings</span>
                <span className="mrt-brand-pill">Donaldson Filters</span>
                <span className="mrt-brand-pill">MANN-FILTER</span>
              </div>
            </div>
          </div>
        </section>

        {/* BODY LAYOUT – Hybrid (เข้มแบบอุตสาหกรรม) */}
        <HomeLayoutHybrid />

        {/* FOOTER */}
        <footer className="mrt-footer">
          <div className="mrt-container mrt-footer-inner">
            <span>© {new Date().getFullYear()} MRT Supplier Co., Ltd.</span>
            <span>Industrial Bearings • Filters • Factory Parts</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ================= LAYOUT C (Hybrid Hero) ================ */

function HomeLayoutHybrid() {
  return (
    <>
      {/* Brand Strip */}
      <section className="mrt-section mrt-brand-strip">
        <div className="mrt-container">
          <p className="mrt-section-kicker">Brands We Supply</p>
          <div className="mrt-brand-row">
            <span className="mrt-brand-pill">NTN</span>
            <span className="mrt-brand-pill">Donaldson</span>
            <span className="mrt-brand-pill">MANN-FILTER</span>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="mrt-section">
        <div className="mrt-container">
          <h2 className="mrt-section-title">Product Categories</h2>

          <div className="mrt-product-grid">
            <div className="mrt-card">
              <h3 className="mrt-card-title">Bearings</h3>
              <p className="mrt-card-text">
                ตลับลูกปืนสำหรับงานอุตสาหกรรมครบไลน์ ตั้งแต่ Deep Groove,
                Spherical, Tapered, Needle, Super Precision ไปจนถึง Hub Bearings
              </p>
            </div>

            <div className="mrt-card">
              <h3 className="mrt-card-title">Industrial Filters</h3>
              <p className="mrt-card-text">
                ฟิลเตอร์สำหรับ Oil, Fuel, Air, Hydraulic และ Oil Separator
                รองรับทั้งระบบเครื่องยนต์และระบบไฮดรอลิกของเครื่องจักรหนัก
              </p>
            </div>

            <div className="mrt-card">
              <h3 className="mrt-card-title">Factory &amp; MRO Parts</h3>
              <p className="mrt-card-text">
                ชิ้นส่วนและอะไหล่ประกอบที่ใช้ในงานโรงงานและงานซ่อมบำรุง
                เน้นคุณภาพและความเข้ากันได้กับการใช้งานจริง
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="mrt-section mrt-section-alt">
        <div className="mrt-container">
          <h2 className="mrt-section-title">Industries We Serve</h2>

          <div className="mrt-industry-grid">
            <div className="mrt-chip-card">
              <h3>Factory &amp; Production Lines</h3>
              <p>
                ตลับลูกปืนและฟิลเตอร์สำหรับเครื่องจักรในสายการผลิต ช่วยลด
                Downtime และรองรับการเดินเครื่องต่อเนื่อง
              </p>
            </div>
            <div className="mrt-chip-card">
              <h3>Construction &amp; Mining</h3>
              <p>
                รองรับรถขุด รถเครน รถยก และเครื่องจักรงานเหมือง
                ที่ต้องการความทนทานและการกรองที่มีประสิทธิภาพสูง
              </p>
            </div>
            <div className="mrt-chip-card">
              <h3>Logistics &amp; Transport</h3>
              <p>
                ตลับลูกปืนล้อและฟิลเตอร์สำหรับรถบรรทุกและระบบขนส่ง
                เพื่อความปลอดภัยและประหยัดค่าบำรุงรักษา
              </p>
            </div>
            <div className="mrt-chip-card">
              <h3>Maintenance &amp; MRO</h3>
              <p>
                สต็อกสินค้าและบริการเทียบเบอร์
                รองรับฝ่ายซ่อมบำรุงและจัดซื้อที่ต้องดูแลหลายระบบพร้อมกัน
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="why" className="mrt-section">
        <div className="mrt-container">
          <h2 className="mrt-section-title">Why MRT Supplier?</h2>

          <div className="mrt-product-grid">
            <div className="mrt-card">
              <h3 className="mrt-card-title">ของแท้จากผู้ผลิต</h3>
              <p className="mrt-card-text">
                จัดหาอะไหล่จากแบรนด์ชั้นนำระดับโลก เพื่อความมั่นใจในคุณภาพและอายุการใช้งาน
              </p>
            </div>
            <div className="mrt-card">
              <h3 className="mrt-card-title">ช่วยคิดแทนโรงงาน</h3>
              <p className="mrt-card-text">
                ให้คำแนะนำสเปกและทางเลือก เพื่อให้เหมาะกับหน้างานจริงและงบประมาณ
              </p>
            </div>
            <div className="mrt-card">
              <h3 className="mrt-card-title">เน้นความต่อเนื่องของเครื่องจักร</h3>
              <p className="mrt-card-text">
                เข้าใจว่าการหยุดเครื่องมีต้นทุนสูง จึงให้ความสำคัญกับความรวดเร็ว
                และความถูกต้องของอะไหล่
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Order */}
      <section className="mrt-section mrt-section-alt">
        <div className="mrt-container">
          <h2 className="mrt-section-title">How to Order</h2>

          <div className="mrt-product-grid">
            <div className="mrt-card">
              <h3 className="mrt-card-title">1. ส่งข้อมูล</h3>
              <p className="mrt-card-text">
                ส่ง Part Number, รูปสินค้า หรือยี่ห้อเดิมที่ใช้อยู่ผ่าน LINE,
                อีเมล หรือโทรคุยกับทีมงาน
              </p>
            </div>
            <div className="mrt-card">
              <h3 className="mrt-card-title">2. เราช่วยเทียบ &amp; เสนอทางเลือก</h3>
              <p className="mrt-card-text">
                ทีมงานช่วยเทียบเบอร์ แนะนำรุ่นที่เหมาะสม
                และออกใบเสนอราคาให้เปรียบเทียบ
              </p>
            </div>
            <div className="mrt-card">
              <h3 className="mrt-card-title">3. จัดส่งถึงหน้างาน</h3>
              <p className="mrt-card-text">
                จัดส่งสินค้าถึงโรงงานหรือไซต์งาน ตามรูปแบบขนส่งที่ลูกค้าสะดวก
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mrt-section">
        <div className="mrt-container">
          <h2 className="mrt-section-title">Contact / ขอคำปรึกษา</h2>

          <div className="mrt-contact-layout">
            <div>
              <p className="mrt-contact-text">
                ถ้ามี Part Number อยู่แล้ว หรือมีรูปสินค้า
                สามารถส่งมาให้ทีม MRT Supplier ช่วยตรวจสอบ
                และแนะนำรุ่นที่เหมาะสมให้ก่อนได้
              </p>

              <ul className="mrt-contact-list">
                <li>โทร: 0X-XXX-XXXX</li>
                <li>LINE: @mrt-supplier</li>
                <li>อีเมล: sales@mrt-supplier.com</li>
                <li>ที่อยู่: เพิ่มรายละเอียดที่อยู่หน้าร้าน/คลังสินค้า</li>
              </ul>
            </div>

            <form className="mrt-contact-form">
              <div className="mrt-form-field">
                <label htmlFor="name">ชื่อผู้ติดต่อ / บริษัท</label>
                <input id="name" name="name" placeholder="บริษัท ABC" />
              </div>
              <div className="mrt-form-field">
                <label htmlFor="phone">เบอร์ติดต่อ</label>
                <input id="phone" name="phone" placeholder="0X-XXX-XXXX" />
              </div>
              <div className="mrt-form-field">
                <label htmlFor="email">อีเมล</label>
                <input id="email" name="email" placeholder="name@company.com" />
              </div>
              <div className="mrt-form-field">
                <label htmlFor="message">รายละเอียดเพิ่มเติม</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="ระบุประเภทสินค้า ปัญหา หรือ Part Number ที่ต้องการให้ช่วยดู"
                />
              </div>

              <button type="submit" className="mrt-btn mrt-btn-full mrt-btn-primary">
                ส่งข้อมูลให้ทีมงานติดต่อกลับ
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
