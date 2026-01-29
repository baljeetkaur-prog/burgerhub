"use client";

import { useState } from "react";
import Image from "next/image";
import "./VideoBurger.css";

export default function VideoBurger() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="video-burger-section">
      <div className="video-wrapper">
        {/* Burger Video Image */}
        <Image
          src="/images/burger-video.jpg"
          alt="Burger Video"
          fill
          style={{ objectFit: "cover" }}
          className="burger-image"
        />

        {/* Top Divider Overlay */}
        <div className="divider top-divider">
          <Image
            src="/images/divider1.png"
            alt="Divider Top"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Bottom Divider Overlay */}
        <div className="divider bottom-divider">
          <Image
            src="/images/divider2.png"
            alt="Divider Bottom"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Play Button Overlay */}
        <div
          className="play-button-wrapper"
          onClick={() => setIsOpen(true)}
        >
          <div className="ring"></div>
          <div className="play-button">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="black"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8 5V19L19 12L8 5Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isOpen && (
        <div className="video-modal">
          <div className="video-modal-content">
            {/* Close Button */}
            <button
              className="modal-close"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>

            {/* Video iframe */}
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/H3R1y1ADCZw?autoplay=1"
              title="Burger Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}
