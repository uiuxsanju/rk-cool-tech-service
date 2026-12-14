import Image from "next/image";

/** Brand logo badge that sits on the corner of photos (About sections). */
export function LogoStamp() {
  return (
    <div className="about-stamp">
      <Image src="/images/logo.webp" alt="RK Cool Tech Service – One Call for All Electrical Repairs" width={700} height={189} sizes="220px" />
    </div>
  );
}
