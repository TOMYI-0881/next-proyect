import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Princing Page",
  description: "estamos en pricin page",
};

const pricingPage = () => {
  return (
    <>
      <span className="text-7xl">pagina PricinPage</span>
    </>
  );
};

export default pricingPage;
