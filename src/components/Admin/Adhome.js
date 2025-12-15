// Adhome.js
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, Outlet } from 'react-router-dom';
import './Adhome.css'
import Sidebar from './Sidebar';
import AdminDash from './AdminDash';
import Navbar from './Navbar';
import Acust from './Acust';
import Astaff from './Astaff';
import Acat from './Acat';
import Customers from './Customers';
import Ucust from './Ucust';
import Staff from './Staffs';
import Ustaff from './Ustaff';
import Category from './Category';
import Ucat from './Ucat';
import Asubcat from './Asubcat';
import Subcategory from './Subcategory';
import Usubcat from './Usubcat';
import Aboat from './Aboat';
import Boat from './Boat';
import Uboat from './Uboat';
import Afoodcat from './Afoodcat';
import Foodcat from './Foodcat';
import Ufoodcat from './Ufoodcat';
import Afood from './Afood';
import Foods from './Foods';
import Ufood from './Ufood';
import Apackage from './Apackage';
import Packages from './Packages';
import Upackage from './Upackage';
import FP from './FP';
import AFP from './AFP';
import UFP from './UFP';
import StaffAllocation from './Staffallocation';
import Astaffalloc from './Astaffalloc';
import Ustaffalloc from './Ustaffalloc';
import Viewbookings from './Viewbookings';
import Viewcbookings from './Viewcbookings';

function Adhome() {
  const [toggle, setToggle] = useState(true);

  const Toggle = () => {
    setToggle(!toggle);
  };

  return (
    <div className='d-flex'>
      <Sidebar />
      <div className='flex-grow-1'>
        <Navbar />
        <div className='container-fluid'>
          <Routes>
            <Route path="/*" element={<AdminDash />} />
            <Route path="admin/Customers" element={<Customers />} />
            <Route path="admin/Customers/Customers/Acust" element={<Acust />} />
            <Route path="admin/Customers/Customers/Ucust/:customerId" element={<Ucust />} />

            <Route path="admin/Staffs" element={<Staff />} />
            <Route path="admin/Staffs/Staffs/Astaff" element={<Astaff />} />  
            <Route path="admin/Staffs/Staffs/Ustaff/:staffId" element={<Ustaff/>} />

            <Route path="admin/Boats" element={<Boat/>} />
            <Route path="admin/Boats/Boats/Aboat" element={<Aboat/>} />
            <Route path="admin/Boats/Boats/Uboat/:boatId" element={<Uboat/>} />

            <Route path="admin/Boats/Boats/Category" element={<Category />} />
            <Route path="admin/Boats/Boats/Category/Category/Boats/Acat" element={<Acat />} />
            <Route path="admin/Boats/Boats/Category/Category/Boats/Ucat/:categoryId" element={<Ucat/>} />

            <Route path="admin/Boats/Boats/Subcategory" element={<Subcategory/>} />
            <Route path="admin/Boats/Boats/Subcategory/Subcategory/Boats/Asubcat" element={<Asubcat />} />
            <Route path="admin/Boats/Boats/Subcategory/Subcategory/Boats/Usubcat/:subcategoryId" element={<Usubcat/>} />

            <Route path="admin/Foods" element={<Foods/>} />
            <Route path="admin/Foods/Foods/Afood" element={<Afood/>} />
            <Route path="admin/Foods/Foods/Ufood/:foodId" element={<Ufood/>} />
       
            <Route path="admin/Foods/FCategory" element={<Foodcat/>} />
            <Route path="admin/Foods/Fcategory/Fcategory/Foods/Afoodcat" element={<Afoodcat/>} />
            <Route path="admin/Foods/Fcategory/Fcategory/Foods/Ufoodcat/:fcatId" element={<Ufoodcat/>} />

    
            <Route path="admin/Packages" element={<Packages/>} />
            <Route path="admin/Packages/Packages/APackage" element={<Apackage/>} />
            <Route path="admin/Packages/Packages/UPackage/:pkgmId" element={<Upackage/>} />

            <Route path="admin/FP" element={<FP/>} />
            <Route path="admin/FP/FP/Afp" element={<AFP/>} />
            <Route path="admin/FP/FP/Ufp/:pkgcId" element={<UFP/>} />

            <Route path="admin/Staffalloc" element={<StaffAllocation />} />
            <Route path="admin/Staffalloc/Staffalloc/Astaffalloc" element={<Astaffalloc/>} />
            <Route path="admin/Staffalloc/Staffalloc/Ustaffalloc/:allocationId" element={<Ustaffalloc/>} /> 

            <Route path="admin/AdminBookings" element={<Viewbookings />} />
            <Route path="admin/AdminBookings/AdminBookings/viewcbookings" element={<Viewcbookings />} />

            
            {/* Use Outlet to render child routes */}
            <Route index element={<Outlet />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default Adhome;
