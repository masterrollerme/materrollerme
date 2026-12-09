import Image from "next/image";

export function Logo({
  tone = "ink",
  className = "h-10 w-auto",
}: {
  tone?: "ink" | "paper";
  className?: string;
}) {
  return (
    <Image
      src={tone === "paper" ? "/images/brand/lockup-light.png" : "/images/brand/lockup.png"}
      alt="Master Roller (Thailand) Co., Ltd."
      width={628}
      height={94}
      className={className}
    />
  );
}
