import About from "@/components/About";
import Features from "@/components/Features";
import ProductTab from "@/components/products/ProductTab";
import { getFetch } from "@/utils/Fetch";

export default async function Home() {

  const productsTab = await getFetch('/products/products-tabs')

  return (
    <>
      <Features />
      <ProductTab tabList={productsTab.tabList} tabPanel={productsTab.tabPanel} />
      <About />
    </>
  );
}
