import { useEffect, useState } from 'react'

const messages = [
  'ไส้กรองอุตสาหกรรม เกรดโรงงาน',
  'ตลับลูกปืน NTN ของแท้เท่านั้น',
  'จัดส่งด่วนเข้าไลน์ผลิต',
  'ครบ จบ ที่เดียว'
]

export default function RotatingText() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % messages.length)
    }, 2500)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="block min-h-[1.5em] text-center lg:text-left text-neutral-600 text-base md:text-lg font-normal">
      {messages[index]}
    </span>
  )
}
