import { FilterContext } from "@/contextApi/FilterContext";
import React, { useContext, useEffect, useMemo, useState } from "react";
import FilterSidebar from "./FilterSidebar";
import Card from "./Card";
import { useIsMobile } from "@/hooks/useIsMobile";
import styles from "./product.module.css";

function Products({ productsData }) {
  const { isFilterOpen, selectedFilters } = useContext(FilterContext);
  const isTabletOrBelow = useIsMobile(1280);
  const isMobile = useIsMobile();

  const getGridColumns = () => {
    if (isMobile) return "repeat(2, 1fr)";
    if (isTabletOrBelow)
      return isFilterOpen ? "repeat(2, 1fr)" : "repeat(3, 1fr)";
    return isFilterOpen ? "repeat(3, 1fr)" : "repeat(4, 1fr)";
  };

  return (
    <div className={styles.gridContainer}>
      {isFilterOpen && !isMobile && (
        <div className={styles.filterSidebar}>
          <FilterSidebar />
        </div>
      )}

      <div
        style={{
          gridColumn: isFilterOpen && !isMobile ? "span 9" : "span 12",
          display: "grid",
          gridTemplateColumns: getGridColumns(),
          gap: isMobile ? "5px" : "20px",
        }}
      >
        {productsData.map((product, index) => (
          <Card key={index} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
