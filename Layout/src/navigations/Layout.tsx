import { Outlet } from "react-router-dom";
import Navbar from "../components/NavBar";
import Sidebar from "../components/SideBar";
import Footer from "../components/Footer";


type MainLayoutProps = {
  showNavbar?: boolean;
  showSidebar?: boolean;
  showFooter?: boolean;
};

const MainLayout: React.FC<MainLayoutProps> = ({
  showNavbar = false,
  showSidebar = false,
  showFooter = false,
}) => {
  return (
    <div className="min-h-screen flex flex-col">
      {showNavbar && <Navbar />}

      <div className="flex flex-1">
        {showSidebar && (
          <aside className="hidden md:block w-64 bg-white border-r">
            <Sidebar />
          </aside>
        )}

        <main className="flex-1 p-6">
          {/* page component will load here */}
          <Outlet />
        </main>
      </div>

      {showFooter && <Footer />}
    </div>
  );
};

export default MainLayout;
