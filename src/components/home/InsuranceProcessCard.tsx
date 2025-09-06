interface InsuranceProcess {
  step: string;
  title: string;
}

export default function InsuranceProcessCard({
  step,
  title,
}: InsuranceProcess) {
  return (
    <div className="flex flex-col items-center justify-center bg-white border border-light-blue rounded-lg gap-4 py-16 px-48">
      <h1 className="text-5xl font-bold text-light-blue">{step}</h1>
      <p className="text-lg text-dark-blue">{title}</p>
    </div>
  );
}
