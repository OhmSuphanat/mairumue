interface ServiceBenefit {
  highlight: string;
  context: string;
}

export default function ServiceBenefitCard({
  highlight,
  context,
}: ServiceBenefit) {
  return (
    <div className="flex flex-col items-center justify-center bg-white border-2 border-white-gray gap-4 p-16">
      <h1 className="text-4xl font-bold text-chocolate-brown">{highlight}</h1>
      <p className="text-lg text-brownish">{context}</p>
    </div>
  );
}
