import React from "react";
import LogoHeader from "./LogoHeader";
import { useIsMobile } from "@/hooks/useIsMobile";
import styles from "./Header.module.css";

function Header() {
  const isMobile = useIsMobile(850);
  const loremTextImg = [
    "/assets/lorem.svg",
    "/assets/lorem.svg",
    "/assets/lorem.svg",
  ];
  const menuItem = ["shop", "skills", "stories", "about", "contact us"];

  return (
    <>
      {!isMobile ? (
        <div className={styles.headerContainer}>
          <div className={styles.headerLorem}>
            {loremTextImg.map((image, index) => (
              <img src={image} key={index} alt={`icon-${index}`} />
            ))}
          </div>
          <div className={styles.navBar}>
            <LogoHeader />
            <div className={styles.navBarMenu}>
              {menuItem.map((menu, index) => (
                <span className={styles.menuItem} key={index}>
                  {menu}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className={styles.loremMobContainer}>
            <img src="/assets/lorem.svg" alt="alt-text" />
          </div>
          <div>
            <LogoHeader />
          </div>
          <div className={styles.mobBottomContainer}>
            <span className={styles.homeBtn}>Home</span>
            <span style={{ color: "#B7B7B7" }}>|</span>
            <span className={styles.shopBtn}>Shop</span>
          </div>
        </>
      )}
    </>
  );
}
export default Header;
