import Image from "next/image";
import logo from "@/shared/assets/logo-white.svg";
import { site } from "@/shared/config/site";

export function Logo({ className = "w-[164px]" }: { className?: string }) {
  return (
    <Image
      className={`h-auto ${className}`}
      src={logo}
      alt={site.name}
      width={164}
      height={41}
      loading="eager"
    />
  );
}
