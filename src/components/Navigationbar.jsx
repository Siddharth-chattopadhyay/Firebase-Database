import { Navbar, NavbarBrand, NavbarCollapse, NavbarToggle } from "flowbite-react";
import { Link } from "react-router-dom";

function NavigationBar() {
    return (
        <>
            <Navbar fluid rounded>
                <Link to="/" className="flex">
                    <img src="/favicon.svg" className="mr-3 h-6 sm:h-9" alt="Firebase Employee Manager" />
                    <span className="mr-3 self-center whitespace-nowrap text-xl font-semibold dark:text-white">Firebase Employee Manager</span>
                </Link>
                <NavbarToggle />
                <NavbarCollapse className="px-5">
                    <Link to="/" className="dark:text-white">
                        Dashboard
                    </Link>
                    <Link to="/addemployee" className="dark:text-white">
                        Add Employee
                    </Link>
                </NavbarCollapse>
            </Navbar>
        </>
    );
}

export default NavigationBar;