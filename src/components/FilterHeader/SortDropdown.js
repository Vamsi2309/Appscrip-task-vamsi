import React from "react";
import styles from "./filterheader.module.css";

function SortDropdown({ sortDropdown, handleSelect, selectedSort, setSortOrder }) {
  return (
    <div className={styles.dropdownContainer}>
      {sortDropdown.map((option, index) => (
        <div
          key={index}
          className={`${styles.dropdownItem} ${
            selectedSort === option ? styles.active : ""
          }`}
          onClick={() => {
            handleSelect(option);
            if (option === "PRICE : HIGH TO LOW") {
              setSortOrder("desc");
            } else if (option === "PRICE : LOW TO HIGH") {
              setSortOrder("asc");
            }
          }}
          style={{
            fontWeight: selectedSort === option ? "600" : "400",
          }}
        >
          {selectedSort === option && (
            <img src="/assets/check.svg" alt="selected" />
          )}
          {option}
        </div>
      ))}
    </div>
  );
}

export default SortDropdown;
