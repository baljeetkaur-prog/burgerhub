import Image from "next/image";
import "./HappyCustomer.css";

const images = [
  "/images/happycust1.png",
  "/images/happycust2.png",
  "/images/happycust3.png",
  "/images/happycust4.png",
  "/images/happycust5.png",
];

export default function HappyCustomer() {
  return (
    <section className="happySection">
      <div className="happyImageRow">
        {images.map((src, index) => (
          <div key={index} className="happyImageWrapper">
        <Image
  src={src}
  alt={`Happy customer ${index + 1}`}
  quality={90}
  fill
  sizes="
    (max-width: 576px) 100vw,
    (max-width: 991px) 50vw,
    20vw
  "
  className="happyImage"
/>
            <div className="happyOverlay" />
          </div>
        ))}
      </div>
    </section>
  );
}
