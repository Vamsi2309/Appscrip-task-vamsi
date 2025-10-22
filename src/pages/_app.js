import { FilterProvider } from "@/contextApi/FilterContext";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  
  return (
    <FilterProvider>
      <Component {...pageProps} />
    </FilterProvider>
  );
}
