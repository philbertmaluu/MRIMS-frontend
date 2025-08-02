import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import { Bars3Icon, BellIcon } from '@heroicons/react/24/outline/index.js';
import { BiSupport } from 'react-icons/bi';
import { setOpenSideBarDrawer, setOpenSupportDeskDrawer, setOpenUserActionCenterDrawer } from '../../store/reducers/app.js';
import { useDispatch, useSelector } from 'react-redux';
import SupportDeskDrawer from './SupportDeskDrawer.jsx';
import UserActionCenterDrawer from './UserActionCenterDrawer.jsx';

const MainHeader = () => {
  const dispatch = useDispatch();
  const { openSideBarDrawer, openSupportDeskDrawer, openUserActionCenterDrawer } = useSelector((state) => state.app);
  return (
    <>
      <header className="sticky top-0 z-40 h-[100px] shrink-0 border-b border-gray-200 shadow-sm">
        <div className="flex h-[60px] items-center gap-x-4 bg-[#902d30] sm:gap-x-6 sm:px-6 lg:px-8">
          <div className="relative space-x-5 flex flex-1 items-center font-bold">
            <div className="flex fixed top-0 left-[5px] pl-1.5 lg:left-4 justify-start w-full lg:px-4 md:px-0">
              <div className="flex h-[60px] items-start mr-4">
                <Link to="/">
                  <img
                    style={{ boxShadow: '0 1px 4px rgba(0,0,0,.3), inset 0 0 40px rgba(0,0,0,.1)' }}
                    src={logo}
                    className="lg:mr-7 mr-[10px] lg:flex h-[100px]"
                    alt="Flowbite Logo"
                  />
                </Link>
                <span className="text-[14px] max-w-[200px] lg:text-xl flex items-center lg:whitespace-nowrap h-[60px] font-medium text-white">
                  <h2>FIELD STUDENTS MANAGEMENT SYSTEM (FSMS)</h2>
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center lg:gap-x-6">
            <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
              <span className="sr-only">View notifications</span>
              <BellIcon className="h-6 w-6" aria-hidden="true" />
            </button>

            {/* Profile dropdown */}
            <div className="relative">
              <button onClick={() => dispatch(setOpenUserActionCenterDrawer(true))} className="lg:-m-1.5 mr-[5px] flex items-center p-1.5">
                <span className="sr-only">Open user menu</span>
                <img
                  className="h-8 w-8 rounded-full bg-gray-50"
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  alt=""
                />
                <span className="hidden lg:flex lg:items-center">
                  <span className="ml-4 text-sm font-semibold leading-6 text-white" aria-hidden="true">
                    Tom Cook
                  </span>
                  {/*<ChevronDownIcon className="ml-2 h-5 w-5 text-gray-400" aria-hidden="true" />*/}
                </span>
              </button>
              {/*User action center*/}
            </div>
          </div>
        </div>

        <div className="flex h-[40px] items-center gap-x-4 bg-[#f9c000] sm:gap-x-6 sm:px-6 lg:px-8">
          <div className="flex items-center w-full justify-between md:ml-[60px] ml-[88px] lg:ml-[95px]">
            <div className="flex space-x-2">
              <button type="button" className="text-gray-700 z-50 lg:hidden" onClick={() => dispatch(setOpenSideBarDrawer(true))}>
                <span className="sr-only">Open sidebar</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>
              <div className="lg:whitespace-nowrap">Module Name</div>
            </div>
            <button
              type="button"
              onClick={() => dispatch(setOpenSupportDeskDrawer(true))}
              className="inline-flex items-center gap-x-1.5 rounded-md px-2.5 py-1.5 text-sm font-semibold text-primary shadow-sm hover:bg-yellow-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-600"
            >
              <BiSupport className="text-primary -ml-0.5" size="20px" />
              <span className="font-medium hidden lg:flex md:flex">Support Desk</span>
            </button>
          </div>
        </div>
      </header>
      <SupportDeskDrawer open={openSupportDeskDrawer} onClose={() => dispatch(setOpenSupportDeskDrawer(false))} />
      <UserActionCenterDrawer open={openUserActionCenterDrawer} onClose={() => dispatch(setOpenUserActionCenterDrawer(false))} />
    </>
  );
};

export default MainHeader;
