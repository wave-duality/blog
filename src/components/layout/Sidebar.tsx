"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { withBasePath } from "@/lib/site";

const Antiprism = dynamic(
  () => import("@/components/visualizations/Antiprism"),
  { ssr: false }
);

export default function Sidebar() {
  return (
    <div className="home-sidebar hidden xl:block">
      {/* Profile photo */}
      <div className="w-[200px] h-[200px] overflow-hidden">
        <div className="h-full w-full overflow-hidden">
          <Image
            src={withBasePath("/me.png")}
            alt="Owen Zhang"
            width={200}
            height={200}
            className="block h-full w-full object-cover object-[18%_48%] scale-[2.2] origin-[18%_48%]"
            priority
          />
        </div>
      </div>
      <div className="site-micro mt-3">
        <Link href="/about" className="text-[#999] no-underline hover:text-black transition-colors">
          who is this?
        </Link>
      </div>

      {/* Anticube visualization */}
      <div className="mt-8 w-[200px] h-[200px] cursor-grab active:cursor-grabbing">
        <Antiprism size={200} />
      </div>
      <div className="site-micro mt-2">
        <Link href="/anticube" className="text-[#999] no-underline hover:text-black transition-colors">
          what is this?
        </Link>
      </div>
    </div>
  );
}
