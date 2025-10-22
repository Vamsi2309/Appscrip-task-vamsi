import { useIsMobile } from "@/hooks/useIsMobile";
import React from "react";
import styles from "./Header.module.css";

function LogoHeader() {
  const isMobile = useIsMobile(850);
  const headerIcons = [
    { src: "/assets/search.svg", alt: "Search" },
    { src: "/assets/love.svg", alt: "Wishlist" },
    { src: "/assets/bag.svg", alt: "Shopping bag" },
    { src: "/assets/profile.svg", alt: "User profile" },
    { src: "/assets/language.svg", alt: "Language selection" },
  ];
  const mobHeaderIcons = [
    { src: "/assets/search.svg", alt: "Search" },
    { src: "/assets/love.svg", alt: "Wishlist" },
    { src: "/assets/bag.svg", alt: "Shopping bag" },
  ];

  return (
    <>
      {!isMobile ? (
        <div className={styles.logoContainer}>
          <img src="/assets/metta-circle.svg" alt="Metta Logo" />
          <h1 className={styles.headerLogoDesk}>LOGO</h1>
          <div className={styles.headerImg}>
            {headerIcons.map((icon, index) => (
              <img src={icon.src} key={index} alt={icon.alt} />
            ))}
          </div>
        </div>
      ) : (
        <div className={styles.headerMobContainer}>
          <div>
            <img
              src="/assets/menu-icon.svg"
              alt="Menu"
              style={{ width: "24px", height: "24px", marginRight: "5px" }}
            />
            <img
              src="/assets/metta-circle.svg"
              alt="Metta Logo"
              style={{ width: "24px", height: "24px" }}
            />
          </div>
          <span className={styles.headerMobLogo}>LOGO</span>
          <div className={styles.headerLogo}>
            {mobHeaderIcons.map((icon, index) => (
              <img
                src={icon.src}
                key={index}
                alt={icon.alt}
                style={{ width: 20, height: 20 }}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
export default LogoHeader;
