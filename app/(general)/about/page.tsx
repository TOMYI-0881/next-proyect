import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "about page",
  description: "estamos en about page",
};

const AboutPage = () => {
  return (
    <>
      <span className="text-7xl">pagina de AboutPage</span>
    </>
  );
};

export default AboutPage;
