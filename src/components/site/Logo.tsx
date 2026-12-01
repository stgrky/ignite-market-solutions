import Image from "next/image";

import { site } from "@/lib/content";

/**
 * The official wordmark file. The brand rule is that the logo is never
 * retyped, and the header used to set it in Inter beside the flame.
 *
 * Only for light backgrounds: "Ignite" is dark grey in the file.
 */
export function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <Image
      src="/brand/logo-full.png"
      alt={site.name}
      width={742}
      height={287}
      priority={priority}
      sizes="130px"
      className="h-11 w-auto md:h-12"
    />
  );
}
