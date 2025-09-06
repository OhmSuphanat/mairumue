
interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "หน้าแรก", href: "/" },
  { label: "เช็คราคา", href: "/check-price" },
  { label: "ติดต่อ", href: "/contact" },
  { label: "สมัครสมาชิก", href: "/sign-up" },
  { label: "เข้าสู่ระบบ", href: "/login" },
] as const;
