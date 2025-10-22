import React from "react";
import Contact from "./Contact";
import QuickLinks from "./QuickLinks";
import styles from './footer.module.css'

function Footer() {
  return (
    <footer
      className={styles.container}
    >
      <div className={styles.footerContainer}>
        <Contact />
        <hr style={{ width: "100%", border: "1px solid #FFFFFF" }} />
        <QuickLinks />
      </div>
    </footer>
  );
}
export default Footer;
