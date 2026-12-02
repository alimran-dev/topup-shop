import { AiOutlineHome, AiOutlineSolution } from "react-icons/ai";
import { NavLink, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import avatar from "../assets/images/avater.png";
import { IoGridOutline } from "react-icons/io5";
import {
  MdAccountBalance,
  MdOutlinePostAdd,
  MdOutlineSubscriptions,
} from "react-icons/md";
import useIsAdmin from "../hooks/useIsAdmin";
import { FaUsersCog } from "react-icons/fa";
import { LuListTodo } from "react-icons/lu";

const LowerNav = () => {
  const { user } = useAuth();
  const { isAdmin } = useIsAdmin();
  const location = useLocation();
  // Same match rule as a NavLink without `end`
  const isAddBalanceActive = location.pathname.startsWith("/addBalance");
  // const user = true;
  // const isAdmin = true;
  return (
    <div className="sticky left-0 bottom-0 w-full z-20 pb-1 pt-1.5 bg-white flex items-center justify-around border-t-2 border-gray-400 md:hidden">
      {user ? (
        isAdmin ? (
          <>
            <NavLink
              to={"/"}
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
              }
            >
              <div className="flex flex-col items-center">
                <AiOutlineHome className="text-2xl" />
                <p className="text-xs font-medium">Home</p>
              </div>
            </NavLink>
            <NavLink
              to={"/dashboard/addCodes"}
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
              }
            >
              <div className="flex flex-col items-center">
                <MdOutlinePostAdd className="text-2xl" />
                <p className="text-xs font-medium">Add Codes</p>
              </div>
            </NavLink>
            <NavLink
              to={"/dashboard/users"}
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
              }
            >
              <div className="flex flex-col items-center">
                <FaUsersCog className="text-2xl" />
                <p className="text-xs font-medium text-center">Manage Users</p>
              </div>
            </NavLink>
            <NavLink
              to={"/dashboard/orders"}
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
              }
            >
              <div className="flex flex-col items-center">
                <LuListTodo className="text-2xl" />
                <p className="text-xs font-medium">Orders</p>
              </div>
            </NavLink>
            <NavLink
              to={"/dashboard"}
              end
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
              }
            >
              <div className="flex flex-col items-center">
                <IoGridOutline className="text-2xl" />
                <p className="text-xs font-medium">Dashboard</p>
              </div>
            </NavLink>
          </>
        ) : (
          <>
            <NavLink
              to={"/"}
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
              }
            >
              <div className="flex flex-col items-center">
                <AiOutlineHome className="text-2xl" />
                <p className="text-xs font-medium">Home</p>
              </div>
            </NavLink>
            <NavLink
              to={"/subscription"}
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
              }
            >
              <div className="flex flex-col items-center">
                <MdOutlineSubscriptions className="text-2xl" />
                <p className="text-xs font-medium text-center">Subscriptions</p>
              </div>
            </NavLink>
            <NavLink
              to={"/addBalance"}
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending"
                  : isActive
                    ? "text-primary flex-1"
                    : "flex-1"
              }
            >
              {/* Raised, highlighted CTA — the primary money action in the dock */}
              <div className="flex flex-col items-center">
                <div className="relative z-10 -mt-5 bg-gradient-to-b from-primary to-secondary text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg shadow-primary/40 ring-4 ring-white">
                  <MdAccountBalance className="text-2xl" />
                </div>
                <p
                  className={`text-xs font-bold text-center mt-0.5 ${
                    isAddBalanceActive ? "text-primary" : "text-gray-600"
                  }`}
                >
                  Add Money
                </p>
              </div>
            </NavLink>
            <NavLink
              to={"/myOrders"}
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
              }
            >
              <div className="flex flex-col items-center">
                <IoGridOutline className="text-2xl" />
                <p className="text-xs font-medium">My Orders</p>
              </div>
            </NavLink>
            <NavLink
              to={"/myAccount"}
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
              }
            >
              <div className="flex flex-col items-center">
                <img
                  src={user?.photo || avatar}
                  alt="photo"
                  className="w-9 h-7 rounded-full"
                />
                <p className="text-xs font-medium text-center">My Account</p>
              </div>
            </NavLink>
          </>
        )
      ) : (
        <>
          <NavLink
            to={"/"}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
            }
          >
            <div className="flex flex-col items-center">
              <AiOutlineHome className="text-3xl" />
              <p className="text-xs font-medium">Home</p>
            </div>
          </NavLink>
          <NavLink
            to={"/subscription"}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
            }
          >
            <div className="flex flex-col items-center">
              <MdOutlineSubscriptions className="text-3xl" />
              <p className="text-xs font-medium text-center">Subscriptions</p>
            </div>
          </NavLink>
          <NavLink
            to={"/contact"}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "text-primary flex-1" : "flex-1"
            }
          >
            <div className="flex flex-col items-center">
              <AiOutlineSolution className="text-3xl" />
              <p className="text-xs font-medium">Contact Us</p>
            </div>
          </NavLink>
        </>
      )}
    </div>
  );
};

export default LowerNav;
