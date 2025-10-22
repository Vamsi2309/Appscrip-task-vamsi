import { useIsMobile } from "@/hooks/useIsMobile";
import React from "react";
import styles from "./footer.module.css";

function Contact() {
  const isMobile = useIsMobile();
  return (
    <div className={styles.contactContainer}>
      <div>
        <h4 className={styles.firstknow}>BE THE FIRST TO KNOW</h4>
        <p className={styles.loremText}>
          {isMobile
            ? "Lorem Ipsum is simply dummy text of the printing and typesetting industry. this is simply dummy text."
            : "Sign up for updates from mettà muse"}
        </p>

        <div className={styles.btnContainer}>
          <input
            type="email"
            placeholder="Enter your e-mail..."
            className={styles.inputField}
          />
          <button className={styles.subscribeBtn}>SUBSCRIBE</button>
        </div>
      </div>
      {isMobile && <hr style={{ width: "100%", marginTop:'5px',color: "#fff" }} />}
      <div className={styles.callContainer}>
        <h4 className={styles.callUs}>{isMobile ? "CALL US" : "CONTACT US"}</h4>
        <div className={styles.details}>
          <p className={styles.number}>+44 221 133 5850</p>
          <a
            href="mailto:customercare@mettamuse.com"
            style={{ fontSize: isMobile ? "14px" : "16px", color: "#ccc" }}
          >
            <img src="/assets/star.svg" alt="star" />
            customercare@mettamuse.com
          </a>
        </div>
        {isMobile && (
          <hr style={{ width: "100%", margin: "15px 0px", color: "#fff" }} />
        )}

        <h4 className={styles.currency}>CURRENCY</h4>

        <img src="/assets/flag.svg" alt="US Flag" />

        {!isMobile && (
          <p className={styles.transaction}>
            Transactions will be completed in Euros and a currency reference is
            available on hover.
          </p>
        )}
      </div>
    </div>
  );
}
export default Contact;
