import { Outlet } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

const HomeLayout = () => {
  return (
    <div className="drawer lg:drawer-open">
      <input
        id="my-drawer-3"
        type="checkbox"
        className="drawer-toggle"
      />

      <div className="drawer-content isolate flex flex-col h-screen">
        <Navbar />

        <div className="flex flex-col flex-grow p-3 md:p-4 bg-gray-200 overflow-auto h-[calc(100vh-64px)]">
          <div className="flex-grow">
            <Outlet />
          </div>

          <Footer />
        </div>
      </div>

      <Sidebar />
    </div>
  );
};

export default HomeLayout;