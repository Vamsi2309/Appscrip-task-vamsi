import Header from "@/components/Header";
import Description from "@/components/Description";
import FilterHeader from "@/components/FilterHeader";
import Products from "@/components/Products";
import Footer from "@/components/Footer";
import { useContext, useEffect, useState } from "react";
import { FilterContext } from "@/contextApi/FilterContext";
import Head from "next/head";

export default function Home({ productsData }) {
  const { selectedFilters } = useContext(FilterContext);
  const [filtered, setFiltered] = useState(productsData);

  const sortProducts = (order = "asc") => {
    const sorted = [...filtered].sort((a, b) =>
      order === "asc" ? a.price - b.price : b.price - a.price
    );
    setFiltered(sorted);
  };

  useEffect(() => {
    if (!productsData) return;
    if (selectedFilters.length === 0) setFiltered(productsData);
    else {
      const result = productsData.filter((p) =>
        selectedFilters.includes(p.category)
      );
      setFiltered(result);
    }
  }, [selectedFilters, productsData]);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Metta Mouse – Shop Fashion, Electronics & More Online",
    description:
      "Discover the latest men's and women's fashion, jewelry, and electronic devices at unbeatable prices on Metta Mouse.",
    url: "https://yourdomain.com",
    mainEntity: {
      "@type": "ItemList",
      name: "Featured Products",
      itemListElement: filtered.map((item, index) => ({
        "@type": "Product",
        position: index + 1,
        name: item.title,
        image: item.image,
        description: item.description,
        category: item.category,
        brand: {
          "@type": "Brand",
          name: "Metta Mouse",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: item.price,
          availability: "https://schema.org/InStock",
          url: `https://yourdomain.com/product/${item.id}`,
        },
      })),
    },
  };

  return (
    <>
      <Head>
        <title>
          Metta Mouse – Your One-Stop Online Store for Fashion & Electronics
        </title>
        <meta
          name="description"
          content="Shop from our wide range of fashion, electronics, and accessories. Great discounts and fast delivery!"
        />
        <meta
          name="keywords"
          content="online shopping, fashion, electronics, best deals, Metta Mouse"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>
      <main>
        <Header />
        <Description />
        <FilterHeader setSortOrder={sortProducts} />
        <Products productsData={filtered} />
        <Footer />
      </main>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const res = await fetch("http://fakestoreapi.com/products");
    const data = await res.json();

    return {
      props: {
        productsData: data,
      },
    };
  } catch (error) {
    console.error("Error fetching products:", error);
    return {
      props: {
        productsData: [],
      },
    };
  }
}
