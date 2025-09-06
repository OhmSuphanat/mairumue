import Image from "next/image";
import background from "@/../public/images/home-sec1-bg.png";
import FadeAnimation from "../commons/FadeAnimation";
import { BrownButton } from "../commons/BrownButton";
import Link from "next/link";

export default function Section1() {
  return (
    <div className="relative h-[100svh] flex items-center justify-center">
      <Image
        src={background}
        alt="Description of image"
        className="absolute object-fill w-full max-h-full"
      />
      <div className="relative bg-off-white rounded-3xl px-16 py-54">
        <FadeAnimation className="flex flex-col justify-center items-center gap-6">
          <p className="text-5xl text-chocolate-brown">ซื้อประกันต่อ พรบ.</p>
          <p className="text-brownish text-xl">
            ซื้อประกันรถยนต์ชั้น 1, 2, และ 3 หรือต่อ พ.ร.บ.
            ได้อย่างสะดวกสบายผ่านระบบออนไลน์ที่นี่
            พร้อมรับบริการที่รวดเร็วและปลอดภัย
          </p>
          <BrownButton>
            <Link href={"/check-price"}>
              {"เช็คราคา >"}
            </Link>
          </BrownButton>
        </FadeAnimation>
      </div>
    </div>
  );
}
