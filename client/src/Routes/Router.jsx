import { createBrowserRouter } from "react-router-dom";
import Root from "../layouts/Root";
import Home from "../pages/Home/Home";
import TopUp from "../pages/TopUp/TopUp";
import ContactUs from "../pages/ContactUs/ContactUs";
import MyAccount from "../pages/MyAccount/MyAccount";
import AddBalance from "../pages/AddBalance/AddBalance";
import MyOrders from "../pages/MyOrders/MyOrders";
import MyTransactions from "../pages/MyTransactions/MyTransactions";
import Unipin from "../pages/Unipin/Unipin";
import Shell from "../pages/Shell/Shell";
import Dashboard from "../AdminDashboard/Dashboard";
import AddCodes from "../AdminDashboard/AddCodes/AddCodes";
import UpdateOptions from "../AdminDashboard/Update/UpdateOptions";
import Orders from "../AdminDashboard/Orders/Orders";
import Users from "../AdminDashboard/Users/Users";
import UpdateItems from "../AdminDashboard/Update/UpdateItems";
import UpdateDelete from "../AdminDashboard/Update/UpdateDelete";
import Login from "../pages/Login/Login";
import SignUp from "../pages/SignUp/SignUp";
import AdminRoute from "./AdminRoute";
import PrivateRoute from "./PrivateRoute";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Method from "../pages/AddBalance/Method/Method";
import Pay from "../pages/AddBalance/Pay/Pay";
import Payments from "../AdminDashboard/Payments/Payments";
import Transactions from "../AdminDashboard/Transactions/Transactions";
import Notice from "../AdminDashboard/Notice/Notice";
import Devices from "../AdminDashboard/Devices/Devices";
import BlockTrx from "../AdminDashboard/BlockTrx/BlockTrx";
import RechargeCard from "../pages/RechargeCard/RechargeCard";
import AddAdvertisement from "../pages/AddAdvertisement/AddAdvertisement";
import ConfirmPurchase from "../pages/ConfirmPurchase/ConfirmPurchase";
import RedeemCode from "../AdminDashboard/RedeemCode/RedeemCode";
import ArchivedUnipins from "../AdminDashboard/ArchivedUnipins/ArchivedUnipins";
import AddSubCategory from "../AdminDashboard/Services/AddSubCategory/AddSubCategory";
import Services from "../AdminDashboard/Services/Services";
import SubCategory from "../pages/SubCategory/SubCategory";
import Banner from "../AdminDashboard/Banner/Banner";
import FollowUs from "../AdminDashboard/FollowUs/FollowUs";
import AddOption from "../AdminDashboard/Options/AddOption/AddOption";
import Options from "../AdminDashboard/Options/Options";
import UpdateSubCategory from "../AdminDashboard/Services/UpdateSubCategory/UpdateSubCategory";
import CoinAndReferaal from "../pages/CoinAndReferral/CoinAndReferral";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";
import Confirmation from "../pages/AddBalance/Confirmation/Confirmation";
import LeaderBoard from "../pages/LeaderBoard/LeaderBoard";
import Referral from "../AdminDashboard/Referral/Referral";
import History from "../AdminDashboard/Referral/History/History";
import SiteSettings from "../AdminDashboard/SiteSettings/SiteSettings";
import Store from "../pages/Store/Store";
import SpecialOfferDetails from "../pages/SpecialOfferDetails/SpecialOfferDetails";
import OffersAndProducts from "../AdminDashboard/OfferAndProducts/OfferAndProducts";
import SpecialProductForm from "../AdminDashboard/OfferAndProducts/SpecialProducts/SpecialProductForm/SpecialProductForm";
import OfferForm from "../AdminDashboard/OfferAndProducts/Offers/OfferForm/OfferForm";
import RedeemClaimedList from "../AdminDashboard/RedeemCode/RedeemClaimedList/RedeemClaimedList";
import Categories from "../AdminDashboard/Categories/Categories";
import NestedServices from "../pages/NestedServices/NestedServices";
import AdminNestedServices from "../AdminDashboard/Services/NestedServices/NestedServices";
import MobileRecharge from "../pages/MobileRecharge/MobileRecharge";
import CoinProductDetail from "../pages/CoinProductDetail/CoinProductDetail";
import CoinHistory from "../pages/CoinAndReferral/CoinHistory/CoinHistory";
import ReferralHistory from "../pages/CoinAndReferral/ReferralHistory/ReferralHistory";
import ViewSummary from "../AdminDashboard/Orders/ViewSummary/ViewSummary";
import AdminCoinHistory from "../AdminDashboard/OfferAndProducts/SpecialProducts/CoinHistory/CoinHistory";
import ClaimRedeemCode from "../pages/Home/ClaimRedeemCode/ClaimRedeemCode";
import OrderImages from "../pages/OrderImages/OrderImages";
import AutoCheck from "../AdminDashboard/Orders/AutoCheck/AutoCheck";
import ShopStatus from "../AdminDashboard/ShopStatus/ShopStatus";
import ItemDetails from "../pages/ItemDetails/ItemDetails";
import ServiceItems from "../AdminDashboard/Services/ServiceItems/ServiceItems";
import ServiceItemForm from "../AdminDashboard/Services/ServiceItems/ServiceItemForm";
import Subscriptions from "../AdminDashboard/Subscriptions/Subscriptions";
import PackageForm from "../AdminDashboard/Subscriptions/PackageForm";
import Subscribers from "../AdminDashboard/Subscriptions/Subscribers";
import SubscriptionHistory from "../AdminDashboard/Subscriptions/SubscriptionHistory";
import SubscriberPricing from "../AdminDashboard/SubscriberPricing/SubscriberPricing";
import SubscriptionsPage from "../pages/Subscriptions/Subscriptions";
import SubscriptionPackages from "../pages/Subscriptions/SubscriptionPackages";
import SubscriptionConfirm from "../pages/Subscriptions/SubscriptionConfirm";
import MySubscription from "../pages/Subscriptions/MySubscription";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/topup",
        element: <TopUp />,
      },
      {
        path: "/unipin",
        element: <Unipin />,
      },
      {
        path: "/subCategory/:id",
        element: <SubCategory />,
      },
      {
        path: "/nested-services/:parentId",
        element: <NestedServices />,
      },
      {
        path: "/item/:itemId",
        element: <ItemDetails />,
      },
      {
        path: "/shell",
        element: <Shell />,
      },
      {
        path: "/subscription",
        element: <SubscriptionsPage />,
      },
      {
        path: "/subscription/:typeId",
        element: <SubscriptionPackages />,
      },
      {
        path: "/cards/:next",
        element: <RechargeCard />,
      },
      {
        path: "/special-offer-details/:id",
        element: <SpecialOfferDetails />,
      },
      {
        path: "/mobile-recharge",
        element: <MobileRecharge />,
      },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
      {
        path: "/forgotPassword",
        element: <ForgotPassword />,
      },
      {
        path: "/images/:orderId",
        element: <OrderImages />
      },
      {
        path: "/myAccount",
        element: (
          <PrivateRoute>
            <MyAccount />
          </PrivateRoute>
        ),
      },
      {
        path: "/addBalance",
        element: (
          <PrivateRoute>
            <AddBalance />
          </PrivateRoute>
        ),
      },
      {
        path: "/addBalance/method",
        element: (
          <PrivateRoute>
            <Method />
          </PrivateRoute>
        ),
      },
      {
        path: "/addBalance/pay",
        element: (
          <PrivateRoute>
            <Pay />
          </PrivateRoute>
        ),
      },
      {
        path: "/payment/confirmation",
        element: (
          <PrivateRoute>
            <Confirmation />
          </PrivateRoute>
        ),
      },
      {
        path: "/confirmPurchase",
        element: (
          <PrivateRoute>
            <ConfirmPurchase />
          </PrivateRoute>
        ),
      },
      {
        path: "/myOrders",
        element: (
          <PrivateRoute>
            <MyOrders />
          </PrivateRoute>
        ),
      },
      {
        path: "/subscription/confirm",
        element: (
          <PrivateRoute>
            <SubscriptionConfirm />
          </PrivateRoute>
        ),
      },
      {
        path: "/mySubscription",
        element: (
          <PrivateRoute>
            <MySubscription />
          </PrivateRoute>
        ),
      },
      {
        path: "/myTransactions",
        element: (
          <PrivateRoute>
            <MyTransactions />
          </PrivateRoute>
        ),
      },
      {
        path: "/coinsAndReferral",
        element: (
          <PrivateRoute>
            <CoinAndReferaal />
          </PrivateRoute>
        ),
      },
      {
        path: "/coinsAndReferral/coinHistory",
        element: (
          <PrivateRoute>
            <CoinHistory />
          </PrivateRoute>
        ),
      },
      {
        path: "/coinsAndReferral/referralHistory",
        element: (
          <PrivateRoute>
            <ReferralHistory />
          </PrivateRoute>
        ),
      },
      {
        path: "/store",
        element: (
          <PrivateRoute>
            <Store />
          </PrivateRoute>
        ),
      },
      {
        path: "/store/:id",
        element: (
          <PrivateRoute>
            <CoinProductDetail />
          </PrivateRoute>
        ),
      },
      {
        path: "/leaderboard",
        element: (
          <PrivateRoute>
            <LeaderBoard />
          </PrivateRoute>
        ),
      },
      {
        path: "/redeem-code",
        element: <ClaimRedeemCode />
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <AdminRoute>
        <Root />
      </AdminRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/dashboard/services",
        element: <Services />,
      },
      {
        path: "/dashboard/offersAndProducts",
        element: <OffersAndProducts />,
      },
      {
        path: "/dashboard/offersAndProducts/manageSpecialProduct/:id?",
        element: <SpecialProductForm />,
      },
      {
        path: "/dashboard/offersAndProducts/manageOffer/:id?",
        element: <OfferForm />,
      },
      {
        path: "/dashboard/offersAndProducts/coin/history",
        element: <AdminCoinHistory />,
      },
      {
        path: "/dashboard/banner",
        element: <Banner />,
      },
      {
        path: "/dashboard/addSubCategory",
        element: <AddSubCategory />,
      },
      {
        path: "/dashboard/updateSubCategory/:id",
        element: <UpdateSubCategory />,
      },
      {
        path: "/dashboard/addCodes",
        element: <AddCodes />,
      },
      {
        path: "/dashboard/redeemCode",
        element: <RedeemCode />,
      },
      {
        path: "/dashboard/redeemClaimedList/:id",
        element: <RedeemClaimedList />,
      },
      {
        path: "/dashboard/archivedUnipins",
        element: <ArchivedUnipins />,
      },
      {
        path: "/dashboard/options",
        element: <Options />,
      },
      {
        path: "/dashboard/addOption",
        element: <AddOption />,
      },
      {
        path: "/dashboard/updateOptions",
        element: <UpdateOptions />,
      },
      {
        path: "/dashboard/updateOptions/:category",
        element: <UpdateItems />,
      },
      {
        path: "/dashboard/updateOptions/:category/:id",
        element: <UpdateDelete />,
      },
      {
        path: "/dashboard/orders",
        element: <Orders />,
      },
      {
        path: "/dashboard/orders/auto/check",
        element: <AutoCheck />,
      },
      {
        path: "/dashboard/orders/viewSummary",
        element: <ViewSummary />,
      },
      {
        path: "/dashboard/referral",
        element: <Referral />,
      },
      {
        path: "/dashboard/site-settings",
        element: <SiteSettings />,
      },
      {
        path: "/dashboard/referral/history",
        element: <History />,
      },
      {
        path: "/dashboard/users",
        element: <Users />,
      },
      {
        path: "/dashboard/payments",
        element: <Payments />,
      },
      {
        path: "/dashboard/transactions",
        element: <Transactions />,
      },
      {
        path: "/dashboard/notice",
        element: <Notice />,
      },
      {
        path: "/dashboard/followUs",
        element: <FollowUs />,
      },
      {
        path: "/dashboard/devices",
        element: <Devices />,
      },
      {
        path: "/dashboard/blockedTrx",
        element: <BlockTrx />,
      },
      {
        path: "/dashboard/addAdvertisement",
        element: <AddAdvertisement />,
      },
      {
        path: "/dashboard/categories",
        element: <Categories />,
      },
      {
        path: "/dashboard/shop-status",
        element: <ShopStatus />,
      },
      {
        path: "/dashboard/nested-services/:parentId",
        element: (
          <AdminRoute>
            <AdminNestedServices />
          </AdminRoute>
        ),
      },
      {
        path: "/dashboard/services/:serviceId/items",
        element: (
          <AdminRoute>
            <ServiceItems />
          </AdminRoute>
        ),
      },
      {
        path: "/dashboard/services/:serviceId/items/manage/:itemId?",
        element: (
          <AdminRoute>
            <ServiceItemForm />
          </AdminRoute>
        ),
      },
      {
        path: "/dashboard/subscriptions",
        element: (
          <AdminRoute>
            <Subscriptions />
          </AdminRoute>
        ),
      },
      {
        path: "/dashboard/subscriptions/packages/manage/:id?",
        element: (
          <AdminRoute>
            <PackageForm />
          </AdminRoute>
        ),
      },
      {
        path: "/dashboard/subscriptions/subscribers",
        element: (
          <AdminRoute>
            <Subscribers />
          </AdminRoute>
        ),
      },
      {
        path: "/dashboard/subscriptions/history",
        element: (
          <AdminRoute>
            <SubscriptionHistory />
          </AdminRoute>
        ),
      },
      {
        path: "/dashboard/subscriber-pricing",
        element: (
          <AdminRoute>
            <SubscriberPricing />
          </AdminRoute>
        ),
      },
    ],
  },
]);

export default router;