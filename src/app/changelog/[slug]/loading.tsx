export default function Loading() {
  const bar = "animate-pulse rounded-(--radius-sm) bg-(--c-gray-600)";

  return (
    <div className="section-container pt-14 lg:grid-12">
      <div className="lg:col-span-10 lg:col-start-2">
        <div className={`h-4 w-28 ${bar}`} />
        <div className={`mt-6 h-12 w-11/12 md:h-16 ${bar}`} />
        <div className={`mt-3 h-12 w-3/5 md:h-16 ${bar}`} />
        <div className="flex items-center justify-between gap-6 pt-6">
          <div className={`h-4 w-44 ${bar}`} />
          <div className={`h-7 w-48 ${bar}`} />
        </div>
        <div className="flex flex-col gap-4 pt-14">
          <div className={`h-4 w-full ${bar}`} />
          <div className={`h-4 w-full ${bar}`} />
          <div className={`h-4 w-5/6 ${bar}`} />
          <div className={`h-4 w-full ${bar}`} />
          <div className={`h-4 w-4/6 ${bar}`} />
        </div>
      </div>
    </div>
  );
}
