import Image from "next/image";
import { cn } from "@/lib/utils";
import { SURFACE } from "./ui/chip";

/** An entry's lead image, framed like the blog's post heroes. */
export function ChangelogImage({ src, alt }: { src: string; alt: string }) {
  const optimized =
    (src.startsWith("/") && !src.startsWith("//")) || isSupportedHost(src);

  return (
    <div
      className={cn(
        SURFACE,
        "relative aspect-video w-full overflow-hidden bg-(--c-white)",
      )}
    >
      <Image
        alt={alt}
        className="object-cover"
        fetchPriority="high"
        fill
        loading="eager"
        sizes="(min-width: 96rem) 1024px, (min-width: 80rem) 808px, 100vw"
        src={src}
        unoptimized={!optimized}
      />
    </div>
  );
}

function isSupportedHost(src: string) {
  try {
    const url = new URL(src);
    return (
      url.protocol === "https:" &&
      url.hostname.endsWith(".public.blob.vercel-storage.com")
    );
  } catch {
    return false;
  }
}
