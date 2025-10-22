import React from "react";
import styles from "./description.module.css";

function Description() {
  return (
    <div className={styles.container}>
      <div className={styles.descriptionContainer}>
        <h1 className={styles.title}>DISCOVER OUR PRODUCTS</h1>
        <p className={styles.description}>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum
          dolor.
        </p>
      </div>
    </div>
  );
}
export default Description;
