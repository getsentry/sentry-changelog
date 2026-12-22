import { EntryRowSkeleton } from "@/client/components/entryRow";

export function FeedSkeleton() {
  const block = "animate-pulse bg-(--c-gray-600)";
  return (
    <div className="section-container pt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
        <div className={`h-10 rounded-(--radius-md) sm:w-80 ${block}`} />
        <div className={`h-10 rounded-(--radius-md) sm:w-52 ${block}`} />
      </div>
      <div className="pt-10">
        <div className={`mb-4 h-4 w-36 rounded-(--radius-sm) ${block}`} />
        <EntryRowSkeleton />
        <EntryRowSkeleton />
        <EntryRowSkeleton />
        <EntryRowSkeleton />
      </div>
    </div>
  );
}
