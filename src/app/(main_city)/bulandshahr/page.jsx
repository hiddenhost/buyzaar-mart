import Banner from "./buyzaar-mart-franchise-bulandshahr/Banner";
import Content from "./buyzaar-mart-franchise-bulandshahr/Content";
import Services from "@/app/components/Services";

export const metadata = {
  title: "Supermarket Franchise in Bulandshahr | Buyzaar Mart",
  alternates: {
    canonical: "https://www.thebuyzaarmart.com/bulandshahr",
  },
};

export default function Page() {
  return (
    <>
      <Banner />
      <Content />
      <Services />
    </>
  );
}