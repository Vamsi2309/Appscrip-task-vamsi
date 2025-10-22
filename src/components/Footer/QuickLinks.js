import { useIsMobile } from "@/hooks/useIsMobile";
import React, { useState } from "react";
import styles from "./footer.module.css";

const metaMuse = [
  "About Us",
  "Stories",
  "Artisans",
  "Boutiques",
  "Contact Us",
  "EU Compliances Docs",
];

const quickLinks = [
  "Orders & Shipping",
  "Join/Login as a Seller",
  "Payment & Pricing",
  "Return & Refunds",
  "FAQs",
  "Privacy Policy",
  "Terms & Conditions",
];

function QuickLinks() {
  const isMobile = useIsMobile();

  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const renderList = (list) => (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {list.map((item, idx) => (
        <li
          key={idx}
          className={styles.listItem}
        >
          {item}
        </li>
      ))}
    </ul>
  );
  const DropdownIcon = ({ isOpen }) => {
    const imgSrc = isOpen ? "/assets/dropdown-open.svg" : "/assets/dropdown-close.svg";

    return (
      <span>
        <img src={imgSrc} alt={isOpen ? "Expand section" : "Collapse section"}  style={{background:'white'}}/>
      </span>
    );
  };

  return (
    <div className={styles.footerQuickLinks}>
      {isMobile ? (
        <>
          <div className={styles.mobSectionBorder}>
            <div
              className={styles.mobMuseContainer}
              onClick={() => toggleSection("meta")}
            >
              <h3 className={styles.mobHeading}>mettä muse</h3>
              <DropdownIcon isOpen={openSection === "meta"} />
            </div>
            {openSection === "meta" && (
              <div style={{ marginTop: "10px" }}>{renderList(metaMuse)}</div>
            )}
          </div>

          <div className={styles.mobSectionBorder}>
            <div
              className={styles.mobMuseContainer}
              onClick={() => toggleSection("quick")}
            >
              <h3 className={styles.mobHeading}>Quick Links</h3>
              <DropdownIcon isOpen={openSection === "quick"} />
            </div>
            {openSection === "quick" && (
              <div style={{ marginTop: "10px" }}>{renderList(quickLinks)}</div>
            )}
          </div>

          <div className={styles.mobSectionBorder}>
            <div
              className={styles.mobMuseContainer}
              onClick={() => toggleSection("follow")}
            >
              <h3 className={styles.mobHeading}>Follow Us</h3>
              <DropdownIcon isOpen={openSection === "follow"} />
            </div>
            {openSection === "follow" && (
              <div style={{ marginTop: "10px" }}>
                <div style={{ display: "flex", gap: "10px" }}>
                  <img src="/assets/social-media-links.svg" alt="Follow us on social media" />
                </div>
              </div>
            )}
          </div>

          <div style={{ marginTop: "25px" }}>
            <p style={{ fontSize: "14px", marginBottom: "10px" }}>
              mettä muse ACCEPTS
            </p>
            <img
              src="/assets/payment-methods.svg"
              alt="Accepted payment methods"
              style={{ width: "100%" }}
            />
          </div>

          <p className={styles.copyRight}>
            Copyright © 2025 mettamuse. All rights reserved.
          </p>
        </>
      ) : (
        <>
          <div className={styles.quickLinksContainer}>
            <div style={{ flex: 1 }}>
              <h3 className={styles.mettaMouse}>mettä muse</h3>
              {renderList(metaMuse)}
            </div>

            <div style={{ flex: 1 }}>
              <h3 className={styles.quickLinks}>Quick Links</h3>
              {renderList(quickLinks)}
            </div>

            <div style={{ flex: 1 }}>
              <h3 className={styles.followUs}>Follow Us</h3>

              <img src="/assets/social-media-links.svg" alt="Follow us on social media" />

              <p className={styles.mettaAccept}>mettā muse Accepts</p>
              <img src="/assets/payment-methods.svg" alt="Accepted payment methods" />
            </div>
          </div>

          <p className={styles.copyRight}>
            Copyright © 2025 mettamuse. All rights reserved.
          </p>
        </>
      )}
    </div>
  );
}

export default QuickLinks;
