import type { Metadata } from "next";

import { navItems } from "@/data";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import CalFloatingButton from "@/components/CalFloatingButton";
import { FloatingNav } from "@/components/ui/FloatingNavbar";

export const metadata: Metadata = {
  title: "Gallery | Tlhalefang Ntshilane",
  description:
    "Gallery of projects, case studies and work by Tlhalefang Ntshilane.",
};

const GalleryPage = () => {
  // Section links live on the landing page, so point them back there.
  const pageNavItems = navItems.map((item) => ({
    ...item,
    link: item.link.startsWith("#") ? `/${item.link}` : item.link,
  }));

  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={pageNavItems} />
        <Gallery />
        <Footer />
        <CalFloatingButton />
      </div>
    </main>
  );
};

export default GalleryPage;
