MRT Supplier Complete Pro Pack

โครงสร้างไฟล์นี้คือโครงสร้างเว็บพร้อมใช้งานสำหรับ MRT Supplier:
- pages/
- components/
- styles/
- public/

สิ่งที่คุณต้องทำเอง:
1. ใส่ไฟล์โลโก้ png โปร่งใสของบริษัทเป็นชื่อ:
   public/mrt-logo-red.png

   (ต้องเป็นพื้นโปร่งใส พื้นไม่เทา ไม่ขาว ไม่ดำ)

2. ตรวจว่าโปรเจกต์คุณมีสิ่งเหล่านี้แล้วใน root:
   - tailwind.config.js (tailwind v3.x)
   - postcss.config.js
   - package.json มี next / react / react-dom / tailwindcss / autoprefixer / postcss

3. รัน:
   npm install
   npm run dev

หน้าที่รวมในชุดนี้:
- หน้าแรก (index.tsx) พร้อม Hero, จุดขาย, ลูกค้าหลัก
- /products สินค้าที่จัดจำหน่าย
- /contact ช่องทางติดต่อ
- Navbar พร้อม Dark Mode toggle
- Footer มืออาชีพสามคอลัมน์
- ฟอร์ม Static ส่งหาเซลส์ (ContactForm.tsx)

หลังจากออนไลน์:
- อัปเดตเบอร์จริง / LINE จริง / อีเมลจริงใน Footer + ContactPage
- ถ้าต้องการให้ฟอร์มยิงอีเมลจริง เราจะเชื่อมต่อ API ให้ในภายหลัง
