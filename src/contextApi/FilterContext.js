import React, { createContext, useState } from "react";

export const FilterContext = createContext();

export const FilterProvider = ({ children }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);

  const toggleFilter = () => setIsFilterOpen((prev) => !prev);

  const handleFilterChange = (value) => {
    setSelectedFilters((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  };

  return (
    <FilterContext.Provider
      value={{
        isFilterOpen,
        toggleFilter,
        selectedFilters,
        handleFilterChange,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};
