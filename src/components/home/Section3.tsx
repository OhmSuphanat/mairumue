import background from "@/../public/images/home-sec3-bg.png";
import Image from "next/image";
import FadeAnimation from "../commons/FadeAnimation";
import { serviceBenefits } from "@/constants/home";
import ServiceBenefitCard from "./ServiceBenefitCard";

export default function Section3() {
  return (
    <div>
      <div className="h-[100svh] relative flex items-center justify-center">
        <Image
          src={background}
          alt="Description of image"
          className="absolute h-full w-full object-cover"
        />
        <FadeAnimation className="relative flex items-center justify-center gap-32">
          <p className="text-5xl font-bold text-off-white">
            ทำไมต้องใช้บริการของเรา
          </p>
          <div className="grid grid-cols-2 grid-rows-2 rounded-xl overflow-clip">
            {serviceBenefits.map((benefit) => (
              <ServiceBenefitCard
                key={benefit.highlight}
                highlight={benefit.highlight}
                context={benefit.context}
              />
            ))}
          </div>
        </FadeAnimation>
      </div>
    </div>
  );
}
