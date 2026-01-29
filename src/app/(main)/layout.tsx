import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Navbar />
            <main style={{ minHeight: 'calc(100vh - 80px)' }}>
                {children}
            </main>
            <Footer />
        </>
    );
}
