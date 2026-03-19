import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Dashboard/Home";
import NotFound from "./pages/OtherPage/NotFound";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './App.css'

import ContctTable from "./pages/ContactManagement/ContactTable";
import ViewContactUser from "./pages/ContactManagement/ViewUser";

import AllBlogs from "./pages/BlogManagement/allblogs";
import AddBlog from "./pages/BlogManagement/AddBlog";
import EditBlogs from "./pages/BlogManagement/EditBlog";
import AllBlogcategory from "./pages/BlogManagement/AllBlogcategory";
import AddCategory from "./pages/BlogManagement/AddCategory";
import EditBlogsCategory from "./pages/BlogManagement/EditBlogsCategory";

import CareerTable from "./pages/CareerManagement/CareerTable";
import CareerPostView from "./pages/CareerManagement/CareerDetailView";

import ServiceTable from "./pages/ServiceManagement/ServicesTable";
import EditService from "./pages/ServiceManagement/EditService";
import AddService from "./pages/ServiceManagement/AddService";
import ServiceCategoryTable from "./pages/ServiceManagement/ServiceCategoryTable";
import AddserviceCategory from "./pages/ServiceManagement/AddserviceCategory";
import EditserviceCategory from "./pages/ServiceManagement/EditserviceCategory";

import AboutusTable from "./pages/Aboutus/AboutusTable";
import AboutEdit from "./pages/Aboutus/AboutEdit";

import FaqTable from "./pages/HomeManagement/FaqTable";
import AddFaq from "./pages/HomeManagement/AddFaq";
import EditFaq from "./pages/HomeManagement/EditFaq";

import SignIn from "./pages/Auth/SignIn";

import AllPortfolio from "./pages/PortfolioManagement/AllPortfolio";
import EditPortfolio from "./pages/PortfolioManagement/EditPortfolio";
import AddPortfolio from "./pages/PortfolioManagement/AddPortfolio";
import AllPortfoliocategory from "./pages/PortfolioManagement/AllPortfoliocategory";
import AddportfolioCategory from "./pages/PortfolioManagement/AddPortfolioCategory";
import EditPortfolioCategory from "./pages/PortfolioManagement/EditPortfolioCategory";
import ReviewTable from "./pages/HomeManagement/ReviewTable";
import ReviewView from "./pages/HomeManagement/ReviewView";

import OpenJobTable from "./pages/CareerManagement/OpenJobTable";
import OpenJobEdit from "./pages/CareerManagement/OpenJobEdit";
import AddOpenjob from "./pages/CareerManagement/AddOpenjob";




function App() {
  return (
    <>

      <Routes>
        {/* Dashboard Layout */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="career" element={<CareerTable />} />
            <Route path="career/view/:id" element={<CareerPostView />} />
            <Route path="CareerManagement/OpenJobTable" element={<OpenJobTable />} />
            <Route path="CareerManagement/OpenJob/add" element={<AddOpenjob />} />
            <Route path="CareerManagement/OpenJob/edit/:id" element={<OpenJobEdit />} />
            <Route path="aboutus/AboutusTable" element={<AboutusTable />} />
            <Route path="aboutus/AboutusTable/edit/:id" element={<AboutEdit />} />
            <Route path="BlogManagement/allblogs" element={<AllBlogs />} />
            <Route path="BlogManagement/AddBlog/add" element={<AddBlog />} />
            <Route path="BlogManagement/allblogs/edit/:id" element={<EditBlogs />} />
            <Route path="BlogManagement/allblogscategory" element={<AllBlogcategory />} />
            <Route path="BlogManagement/addblogCategory/add" element={<AddCategory />} />
            <Route path="BlogManagement/EditBlogsCategory/edit/:id" element={<EditBlogsCategory />} />

            <Route path="Portfoliomanagement/allPortfolio" element={<AllPortfolio />} />
            <Route path="Portfoliomanagement/allPortfolio/add" element={<AddPortfolio />} />
            <Route path="Portfoliomanagement/allPortfolio/edit/:id" element={<EditPortfolio />} />
            <Route path="Portfoliomanagement/allportfoliocategory" element={<AllPortfoliocategory />} />
            <Route path="Portfoliomanagement/addportfolioCategory/add" element={<AddportfolioCategory />} />
            <Route path="Portfoliomanagement/EditportfolioCategory/edit/:id" element={<EditPortfolioCategory />} />

            <Route path="ServiceManagement/service" element={<ServiceTable />} />
            <Route path="ServiceManagement/service/edit/:id" element={<EditService />} />
            <Route path="ServiceManagement/service/add" element={<AddService />} />
            <Route path="ServiceManagement/serviceCategoryTable" element={<ServiceCategoryTable />} />
            <Route path="ServiceManagement/addServiceCategory/add" element={<AddserviceCategory />} />
            <Route path="ServiceManagement/EditServiceCategory/edit/:id" element={<EditserviceCategory />} />

            <Route path="contact" element={<ContctTable />} />
            <Route path="contact/view/:id" element={<ViewContactUser />} />


            <Route path="faq" element={<FaqTable />} />
            <Route path="faq/add" element={<AddFaq />} />
            <Route path="faq/edit/:id" element={<EditFaq />} />
            <Route path="home/reviewtable" element={<ReviewTable />} />
            <Route path="home/reviewtable/view/:id" element={<ReviewView />} />


            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>
        <Route path="sign-in" element={<SignIn />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />
    </>


  );
}

export default App;
