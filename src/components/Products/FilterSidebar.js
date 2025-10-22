import React, { useContext, useState } from "react";
import { filtersData } from "@/components/Products/data";
import { FilterContext } from "@/contextApi/FilterContext";
import styles from "./product.module.css";
import { useIsMobile } from "@/hooks/useIsMobile";

const FilterSidebar = () => {
  const [openSections, setOpenSections] = useState({});
  const isMobile = useIsMobile();
  const { selectedFilters, handleFilterChange, isFilterOpen } =
    useContext(FilterContext);

  const toggleSection = (label) => {
    setOpenSections((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <div
      style={{
        width: "100%",
      }}
    >
      {(isFilterOpen ||
        (typeof window !== "undefined" && isMobile)) &&
        filtersData.filters.map((filter, index) => (
          <div key={index} className={styles.filterSection}>
            <div
              onClick={() => toggleSection(filter.label)}
              className={styles.filterLabel}
            >
              {filter.label}
              <span>
                {openSections[filter.label] ? (
                  <img src="/assets/dropdown-open.svg" alt="Expand section" />
                ) : (
                  <img src="/assets/dropdown-close.svg" alt="Collapse section" />
                )}
              </span>
            </div>

            {openSections[filter.label] && (
              <div style={{ marginTop: "8px", paddingLeft: "4px" }}>
                {filter.options.map((opt, i) => (
                  <label key={i} className={styles.filterChekbox}>
                    <input
                      type="checkbox"
                      value={opt.value}
                      checked={selectedFilters?.includes(opt.value)}
                      onChange={() => handleFilterChange(opt?.value)}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
    </div>
  );
};

export default FilterSidebar;
