import Navbar from "@/components/layout/Navbar";
import "../globals.css"
import Footer from "@/components/layout/Footer";

export default function PageLayout({children}:{ children: React.ReactNode } ){
    return(
        <section>
            <Navbar />
            {children}
            <Footer />
        </section>
    )
}