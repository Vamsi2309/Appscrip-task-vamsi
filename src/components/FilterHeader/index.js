import { useIsMobile } from "@/hooks/useIsMobile";
import React, { useContext, useState } from "react";
import styles from "./filterheader.module.css";
import SortDropdown from "./SortDropdown";
import { FilterContext } from "@/contextApi/FilterContext";
import FilterSidebar from "../Products/FilterSidebar";

const sortDropdown = [
  "RECOMMENDED",
  "NEWEST FIRST",
  "POPULAR",
  "PRICE : HIGH TO LOW",
  "PRICE : LOW TO HIGH",
];

function FilterHeader({ setSortOrder }) {
  const isMobile = useIsMobile();
  const [selectedSort, setSelectedSort] = useState(sortDropdown[0]);
  const [isOpen, setIsOpen] = useState(false);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  const { isFilterOpen, toggleFilter } = useContext(FilterContext);

  const handleSelect = (option) => {
    setSelectedSort(option);
    setIsOpen(false);
  };
  return (
    <>
      {!isMobile ? (
        <div className={styles.container}>
          <div className={styles.filterContainer}>
            <h4 className={styles.totalItems}>3425 Items</h4>

            <button
              className={styles.transparentButton}
              onClick={toggleFilter}
              style={{ cursor: "pointer" }}
            >
              {isFilterOpen ? (
                <img src="/assets/hide-filter-icon.svg" alt="Hide filters" />
              ) : (
                <img src="/assets/show-filter-icon.svg" alt="Show filters" />
              )}
            </button>
          </div>
          <div style={{ position: "relative" }}>
            <button
              className={styles.transparentButton}
              onClick={() => setIsOpen((prev) => !prev)}
              style={{ cursor: "pointer" }}
            >
              <span
                className={styles.mobFilterBtn}
                style={{ fontSize: "18px", marginRight: "3px" }}
              >
                {selectedSort}
              </span>
              <img src="/assets/arrow-dropdown.svg" alt="Recommended dropdown arrow icon" />
            </button>
            {isOpen && (
              <SortDropdown
                sortDropdown={sortDropdown}
                handleSelect={handleSelect}
                selectedSort={selectedSort}
                setSortOrder={setSortOrder}
              />
            )}
          </div>
        </div>
      ) : (
        <>
          <div className={styles.mobContainer}>
            <button
              className={styles.mobFilterBtn}
              onClick={() => setShowMobileFilter(true)}
            >
              Filters
            </button>
            <span style={{ color: "#B7B7B7" }}>|</span>
            <div style={{ position: "relative" }}>
              <button
                className={styles.transparentButton}
                onClick={() => setIsOpen((prev) => !prev)}
                style={{ cursor: "pointer" }}
              >
                <span className={styles.mobFilterBtn}>{selectedSort}</span>
                 <img src="/assets/arrow-dropdown.svg" alt="Recommended dropdown arrow icon" />
              </button>

              {isOpen && (
                <SortDropdown
                  sortDropdown={sortDropdown}
                  handleSelect={handleSelect}
                  selectedSort={selectedSort}
                  setSortOrder={setSortOrder}
                />
              )}
            </div>
          </div>
          {showMobileFilter && (
            <>
              <div
                style={{
                  transform: showMobileFilter
                    ? "translateX(0)"
                    : "translateX(100%)",
                }}
                className={styles.filterDrawer}
              >
                <div className={styles.drawerContainer}>
                  <h3 style={{ margin: 0, cursor: "pointer" }}>Filters</h3>
                  <button
                    className={styles.drawerClose}
                    onClick={() => setShowMobileFilter(false)}
                  >
                    ✕
                  </button>
                </div>
                <FilterSidebar />
              </div>
              <div
                onClick={() => setShowMobileFilter(false)}
                className={styles.drawerShadow}
              ></div>
            </>
          )}
        </>
      )}
    </>
  );
}
export default FilterHeader;
