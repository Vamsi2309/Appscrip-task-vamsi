import { useIsMobile } from "@/hooks/useIsMobile";
import React, { useState } from "react";
import styles from "./product.module.css";

function Card({ product }) {
  const isMobile = useIsMobile();
  const isTabletOrBelow = useIsMobile(1024);
 
  return (
    <div className={styles.cardContainer}>
      <div>
        <img
          src={product.image}
          loading="lazy"
          alt={product.title}
          style={{
            width: isTabletOrBelow || isMobile ? 168 : 300,
            height: 350,
            objectFit: "contain",
          }}
        />
      </div>
      <div style={{ marginTop: "16px" }}>
        <h2
          style={{
            fontSize: isMobile ? "14px" : "18px",
            width: isMobile || isTabletOrBelow ? "168px" : "300px",
          }}
          className={styles.cardTilte}
        >
          {product.title}
        </h2>
        <div className={styles.cardPrice}>
          <span style={{ fontSize: isMobile ? "14px" : "18px" }}>
            PRICE:{product.price}$
          </span>
          <img src="/assets/love.svg" alt="love" />
        </div>
      </div>
    </div>
  );
}
export default Card;
