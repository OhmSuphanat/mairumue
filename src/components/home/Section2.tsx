import { insuranceProcesses } from "@/constants/home";
import FadeAnimation from "../commons/FadeAnimation"
import InsuranceProcessCard from "./InsuranceProcessCard";

export default function Section2() {
  return (
    <div className="h-[70svh] bg-off-white py-12">
      <FadeAnimation className="flex flex-col items-center h-full gap-12">
        <h1 className="text-dark-blue text-3xl">ขั้นตอนในการทำประกัน หรือ พรบ.</h1>
        <div className="grid grid-cols-3 gap-8">
          {
            insuranceProcesses.map(process => (
              <InsuranceProcessCard
                key={process.step}
                step={process.step}
                title={process.title}
              />
            ))
          }
        </div>
      </FadeAnimation>
    </div>
  );
}
