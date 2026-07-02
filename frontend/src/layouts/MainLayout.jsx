import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

function MainLayout({ user, setUser, children }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar user={user} setUser={setUser} />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    )
}

export default MainLayout;
