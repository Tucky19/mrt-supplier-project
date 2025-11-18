// app/page.tsx
import Image from "next/image";

const HERO_IMAGE = "/images/mrt-hero.png"; // ชื่อไฟล์ Hero ที่ Tony ใช้อยู่

export default function HomePage() {
  return (
    <div className="mrt-page">
      {/* NAVBAR */}
      <header className="mrt-nav">
        <div className="mrt-container mrt-nav-inner">
          <a href="#top" className="mrt-logo">
            <div className="mrt-logo-mark">MRT</div>
            <div className="mrt-logo-text">
              <span className="mrt-logo-main">MRT SUPPLIER</span>
              <span className="mrt-logo-sub">Industrial Parts &amp; Filters</span>
            </div>
          </a>

          <nav className="mrt-nav-links">
            <a href="#products">Products</a>
            <a href="#industries">Industries</a>
            <a href="#contact">Why Us</a>
          </nav>

          <a href="#contact" className="mrt-btn mrt-btn-primary">
            Get a Quote
          </a>
        </div>
      </header>

      {/* HERO */}
      <main id="top">
        <section className="mrt-hero mrt-hero--overlay">
          {/* รูป Hero */}
          <div className="mrt-hero-image-wrapper">
            <Image
              src={HERO_IMAGE}
              alt="Industrial bearings and filters from NTN, Donaldson and MANN-FILTER"
              fill
              priority
              className="mrt-hero-image-overlay"
            />
          </div>

          {/* เลเยอร์มืดทับให้ตัวหนังสืออ่านง่าย */}
          <div className="mrt-hero-gradient" />

          {/* เนื้อหา Hero */}
          <div className="mrt-hero-content">
            <div className="mrt-container">
              <div className="mrt-hero-inner">
                <p className="mrt-hero-kicker">
                  MRT SUPPLIER • BEARINGS &amp; FILTERS
                </p>

                <h1 className="mrt-hero-heading">
                  Supplying Industrial Parts &amp; Equipment
                </h1>

                <p className="mrt-hero-subtext">
                  จัดหาตลับลูกปืนและไส้กรองคุณภาพสำหรับโรงงาน เครื่องจักรหนัก และยานยนต์
                  พร้อมดูแลสเปคแทนฝ่ายจัดซื้อให้ครบในที่เดียว ลดเวลาติดตามงาน
                  และส่งของได้ตามกำหนด.
                </p>

                <div className="mrt-hero-actions">
                  <a href="#contact" className="mrt-btn mrt-btn-primary">
                    ขอใบเสนอราคา
                  </a>
                  <a href="#products" className="mrt-btn mrt-btn-outline">
                    ดูสินค้า
                  </a>
                </div>

                <div className="mrt-hero-brand-chips">
                  <span className="mrt-chip">NTN Bearings</span>
                  <span className="mrt-chip">Donaldson Filters</span>
                  <span className="mrt-chip">MANN-FILTER</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      {/* ========== BRAND STRIP ========== */}
      <section className="mrt-section mrt-brand-strip">
        <div className="mrt-container">
          <div className="mrt-section-kicker">BRANDS WE SUPPLY</div>
          <div className="mrt-brand-row">
            <span className="mrt-brand-pill">NTN BEARINGS</span>
            <span className="mrt-brand-pill">DONALDSON FILTERS</span>
            <span className="mrt-brand-pill">MANN-FILTER</span>
            <span className="mrt-brand-pill">OTHER INDUSTRIAL PARTS</span>
          </div>
        </div>
      </section>
{/* ========== PRODUCT CATEGORIES ========== */}
      <section id="products" className="mrt-section mrt-product-categories">
    <div className="mrt-container">
    <h2 className="mrt-section-title">Product Categories</h2>
    <p className="mrt-section-subtitle">
      High-quality industrial parts for factories, maintenance teams and heavy-duty applications.
    </p>

    <div className="mrt-product-grid">

      {/* Item 1 */}
      <div className="mrt-product-card">
        <img src="/icons/bearing.png" alt="Bearings" className="mrt-product-icon" />
        <h3>Bearings</h3>
        <p>NTN high-precision bearings for industrial and automotive applications.</p>
        <a href="#" className="mrt-product-btn">Explore</a>
      </div>

      {/* Item 2 */}
      <div className="mrt-product-card">
        <img src="/icons/filter.png" alt="Filters" className="mrt-product-icon" />
        <h3>Industrial Filters</h3>
        <p>High-performance filters for dust, contaminants and heavy-duty systems.</p>
        <a href="#" className="mrt-product-btn">Explore</a>
      </div>

      {/* Item 3 */}
      <div className="mrt-product-card">
        <img src="/icons/hydraulic.png" alt="Hydraulic Filters" className="mrt-product-icon" />
        <h3>Hydraulic Filters</h3>
        <p>Reliable Donaldson hydraulic filtration for machinery and equipment.</p>
        <a href="#" className="mrt-product-btn">Explore</a>
      </div>

      {/* Item 4 */}
      <div className="mrt-product-card">
        <img src="/icons/oil.png" alt="Oil Filters" className="mrt-product-icon" />
        <h3>Oil Filters</h3>
        <p>Premium oil filtration solutions for engines and industrial systems.</p>
        <a href="#" className="mrt-product-btn">Explore</a>
      </div>

      {/* Item 5 */}
      <div className="mrt-product-card">
        <img src="/icons/air.png" alt="Air Filters" className="mrt-product-icon" />
        <h3>Air Filters</h3>
        <p>Effective air purification for clean engine and industrial operations.</p>
        <a href="#" className="mrt-product-btn">Explore</a>
      </div>

      {/* Item 6 */}
      <div className="mrt-product-card">
        <img src="/icons/fuel.png" alt="Fuel Filters" className="mrt-product-icon" />
        <h3>Fuel Filters</h3>
        <p>Designed to keep contaminants out of fuel systems for maximum efficiency.</p>
        <a href="#" className="mrt-product-btn">Explore</a>
      </div>

    </div>
  </div>
</section>
      

      {/* =============  INDUSTRIES WE SERVE  ============= */}
      <section id="industries" className="mrt-section mrt-industries">
        <div className="mrt-container">
          <h2 className="mrt-section-title">Industries We Serve</h2>
          <p className="mrt-section-subtitle">
            Solutions for factories, heavy equipment, maintenance teams and transport fleets.
          </p>

          <div className="mrt-industries-grid">
            {/* Factory & Manufacturing */}
            <div className="mrt-industry-card">
              <div className="mrt-industry-pill">Factory</div>
              <h3>Factory &amp; Manufacturing</h3>
              <p>
                Bearings, hydraulic &amp; lubrication filters for production lines, conveyors and
                industrial machines.
              </p>
              <div className="mrt-industry-tags">
                <span>Production line</span>
                <span>Conveyor</span>
                <span>Machinery</span>
              </div>
            </div>

            {/* Construction & Heavy Equipment */}
            <div className="mrt-industry-card">
              <div className="mrt-industry-pill">Construction</div>
              <h3>Construction &amp; Heavy Equipment</h3>
              <p>
                Filtration and bearing solutions for excavators, loaders, cranes and off-road
                equipment.
              </p>
              <div className="mrt-industry-tags">
                <span>Excavator</span>
                <span>Loader</span>
                <span>Crane</span>
              </div>
            </div>

            {/* Maintenance & MRO */}
            <div className="mrt-industry-card">
              <div className="mrt-industry-pill">Maintenance</div>
              <h3>Maintenance &amp; MRO</h3>
              <p>
                Stocking critical filters and bearings for plant shutdowns, preventive maintenance
                and service teams.
              </p>
              <div className="mrt-industry-tags">
                <span>MRO</span>
                <span>Spare parts</span>
                <span>Service team</span>
              </div>
            </div>

            {/* Marine & Offshore */}
            <div className="mrt-industry-card">
              <div className="mrt-industry-pill">Marine</div>
              <h3>Marine &amp; Offshore</h3>
              <p>
                Fuel, lube and air filtration for marine engines, generators and deck equipment.
              </p>
              <div className="mrt-industry-tags">
                <span>Marine engine</span>
                <span>Generator</span>
                <span>Harbour</span>
              </div>
            </div>

            {/* Power & Energy */}
            <div className="mrt-industry-card">
              <div className="mrt-industry-pill">Power</div>
              <h3>Power &amp; Energy</h3>
              <p>
                Reliable filtration for gensets, compressors and power plants where uptime is
                critical.
              </p>
              <div className="mrt-industry-tags">
                <span>Genset</span>
                <span>Compressor</span>
                <span>Power plant</span>
              </div>
            </div>

            {/* Transport & Fleet */}
            <div className="mrt-industry-card">
              <div className="mrt-industry-pill">Fleet</div>
              <h3>Transport &amp; Fleet</h3>
              <p>
                Filters and bearings for trucks, buses and logistics fleets to reduce downtime
                and operating cost.
              </p>
              <div className="mrt-industry-tags">
                <span>Truck</span>
                <span>Bus</span>
                <span>Logistics</span>
              </div>
            </div>
          </div>
        </div>
      </section>
{/* WHY CHOOSE US */}
<section id="why-us" className="mrt-section mrt-section-alt">
  <div className="mrt-container">
    <p className="mrt-section-kicker">Why Us</p>
    <h2 className="mrt-section-title">
      Why factories choose MRT Supplier
    </h2>

    <div className="mrt-product-grid">
      {/* 1. Experience */}
      <article className="mrt-card">
        <h3 className="mrt-card-title">Industrial Expertise</h3>
        <p className="mrt-card-text">
          ประสบการณ์การทำงานกับโรงงานและงานบำรุงรักษาเครื่องจักร 
          เข้าใจปัญหาหน้างานจริง ช่วยเลือกตลับลูกปืนและไส้กรองที่เหมาะกับเครื่องจักรของคุณ
        </p>
      </article>

      {/* 2. Genuine Brands */}
      <article className="mrt-card">
        <h3 className="mrt-card-title">Genuine Brand Products</h3>
        <p className="mrt-card-text">
          จำหน่ายเฉพาะสินค้าจากแบรนด์ชั้นนำเช่น NTN, Donaldson และ MANN-FILTER 
          มั่นใจได้ว่าชิ้นส่วนทุกชิ้นเป็นของแท้พร้อมเอกสารรองรับ
        </p>
      </article>

      {/* 3. Fast Response & Stock */}
      <article className="mrt-card">
        <h3 className="mrt-card-title">Fast Response & Stock Support</h3>
        <p className="mrt-card-text">
          เช็คสต็อกและตอบกลับอย่างรวดเร็ว พร้อมตัวเลือกสินค้าหลายเกรด 
          ช่วยลดเวลาหยุดเครื่อง (downtime) ของไลน์ผลิต
        </p>
      </article>

      {/* 4. Technical Support */}
      <article className="mrt-card">
        <h3 className="mrt-card-title">Technical Support</h3>
        <p className="mrt-card-text">
          ให้คำแนะนำด้านการเลือกสเปก การเปลี่ยนอะไหล่ทดแทน 
          และการยืดอายุการใช้งานของระบบหล่อลื่นและระบบกรอง
        </p>
      </article>
    </div>
  </div>
</section>

        
      </main>

      {/* FOOTER */}
      <footer className="mrt-footer">
        <div className="mrt-container mrt-footer-inner">
          <span>© {new Date().getFullYear()} MRT Supplier Co., Ltd.</span>
          <span>Industrial Parts • Filters • Bearings</span>
        </div>
      </footer>
    </div>
  );
}
     

      {/* ============ CONTACT / GET A QUOTE ============ */}
      <section id="contact" className="mrt-section mrt-section-contact">
        <div className="mrt-container mrt-contact-grid">
          {/* ฝั่งซ้าย: คำอธิบาย */}
          <div className="mrt-contact-copy">
            <p className="mrt-section-kicker">Get a Quote</p>
            <h2 className="mrt-section-title">Tell us what you need</h2>
            <p className="mrt-section-subtitle">
              ส่งรายการอะไหล่ ปริมาณ หรือปัญหาที่เจอให้เรา ทีม MRT จะช่วยเช็คสต็อก
              เทียบเบอร์ และเสนอทางเลือกจากแบรนด์ NTN, Donaldson และ MANN-FILTER
              ให้เหมาะกับงานของคุณ
            </p>

            <ul className="mrt-contact-list">
              <li>• Bearings สำหรับโรงงาน เครื่องจักร และยานพาหนะ</li>
              <li>• ฟิลเตอร์อากาศ น้ำมัน และไฮดรอลิก สำหรับงานหนัก</li>
              <li>• บริการเทียบเบอร์ / เปลี่ยนเบอร์ทดแทนจากสเปกเดิม</li>
              <li>• จัดส่งให้โรงงานและไซต์งานในไทย</li>
            </ul>

            <p className="mrt-contact-note">
              *กรุณาระบุเบอร์รุ่น (ถ้ามี) หรือบอกประเภทงาน เช่น รถเครน, เครื่องปั่นไฟ,
              โรงงานผลิต ฯลฯ
            </p>
          </div>

          {/* ฝั่งขวา: ฟอร์ม */}
          <form className="mrt-contact-form" autoComplete="off">
            <div className="mrt-form-row">
              <div className="mrt-form-field">
                <label className="mrt-form-label">ชื่อผู้ติดต่อ</label>
                <input
                  type="text"
                  className="mrt-input"
                  placeholder="เช่น คุณสมชาย"
                  name="name"
                />
              </div>
              <div className="mrt-form-field">
                <label className="mrt-form-label">บริษัท / โรงงาน</label>
                <input
                  type="text"
                  className="mrt-input"
                  placeholder="ชื่อบริษัท / โรงงาน"
                  name="company"
                />
              </div>
            </div>

            <div className="mrt-form-row">
              <div className="mrt-form-field">
                <label className="mrt-form-label">โทรศัพท์ / Line</label>
                <input
                  type="text"
                  className="mrt-input"
                  placeholder="เบอร์โทร หรือ Line ID"
                  name="phone"
                />
              </div>
              <div className="mrt-form-field">
                <label className="mrt-form-label">อีเมล (ถ้ามี)</label>
                <input
                  type="email"
                  className="mrt-input"
                  placeholder="name@example.com"
                  name="email"
                />
              </div>
            </div>

            <div className="mrt-form-field">
              <label className="mrt-form-label">สนใจสินค้า</label>
              <select className="mrt-input" name="category">
                <option value="">เลือกประเภทสินค้า</option>
                <option value="bearings">Bearings</option>
                <option value="industrial-filters">Industrial Filters</option>
                <option value="hydraulic-filters">Hydraulic Filters</option>
                <option value="oil-filters">Oil Filters</option>
                <option value="air-filters">Air Filters</option>
                <option value="fuel-filters">Fuel Filters</option>
                <option value="other">อื่น ๆ / Mixed</option>
              </select>
            </div>

            <div className="mrt-form-field">
              <label className="mrt-form-label">รายละเอียด / เบอร์รุ่น</label>
              <textarea
                className="mrt-textarea"
                rows={4}
                placeholder="ระบุเบอร์รุ่น, ปริมาณที่ต้องการ หรือบอกลักษณะงาน / เครื่องจักรที่ใช้"
                name="message"
              />
            </div>

            <button
              type="submit"
              className="mrt-btn mrt-btn-primary mrt-contact-submit"
            >
              ส่งคำขอใบเสนอราคา
            </button>

            <p className="mrt-contact-footnote">
              ขณะนี้ฟอร์มยังเป็นตัวอย่างบนหน้าเว็บเท่านั้น หากต้องการให้ Jarvis ช่วยต่อ
              เชื่อมเข้ากับอีเมล หรือ Line OA ภายหลัง เราทำโครงให้ต่อได้เลย
            </p>
          </form>
        </div>
      </section>

{/* INDUSTRIES WE SERVE */}
<section id="industries" className="mrt-section">
  <div className="mrt-container">
    <p className="mrt-section-kicker">Industries</p>
    <h2 className="mrt-section-title">Industries we serve</h2>

    <p className="mrt-contact-text" style={{ marginBottom: "1.75rem" }}>
      รองรับทั้งงานโรงงานผลิต เครื่องจักรก่อสร้าง ระบบขนส่ง และงานบำรุงรักษาเครื่องจักรหนัก
      โดยเน้นตลับลูกปืนและระบบกรองสำหรับงานอุตสาหกรรมจริง
    </p>

    <div className="mrt-industry-grid">
      <div className="mrt-chip-card">
        <h3>Factory & Manufacturing</h3>
        <p>ไลน์ผลิต, conveyor, motor, blower และเครื่องจักรในโรงงาน</p>
      </div>

      <div className="mrt-chip-card">
        <h3>Construction & Heavy Machinery</h3>
        <p>เครื่องจักรก่อสร้าง, รถขุด, รถตัก, ระบบไฮดรอลิกและกรองน้ำมัน</p>
      </div>

      <div className="mrt-chip-card">
        <h3>Maintenance & MRO</h3>
        <p>ทีมซ่อมบำรุงภายในโรงงานและผู้รับเหมาดูแลเครื่องจักร</p>
      </div>

      <div className="mrt-chip-card">
        <h3>Logistics & Fleet</h3>
        <p>รถบรรทุก, รถขนส่ง และระบบกรองสำหรับยานยนต์เชิงพาณิชย์</p>
      </div>

      <div className="mrt-chip-card">
        <h3>Power & Utilities</h3>
        <p>ปั๊ม, blower, compressor และระบบหล่อลื่นในโรงไฟฟ้าและระบบสาธารณูปโภค</p>
      </div>

      <div className="mrt-chip-card">
        <h3>Marine & Offshore</h3>
        <p>ระบบกรองและตลับลูกปืนสำหรับเครื่องยนต์เรือและอุปกรณ์ทางทะเล</p>
      </div>
    </div>
  </div>
</section>
