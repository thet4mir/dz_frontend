'use client'

import { useState } from "react";
import { navigation } from "../constants";
import { useHash } from "../hooks/hash_listener";
import Button from "./Button";
import MenuSvg from "../svg/MenuSvg"
import {HamburgerMenu} from './design/Header'
import { disablePageScroll, enablePageScroll } from "scroll-lock";

const Header = () => {
    const hash = useHash();
    const [openNavigation, setOpenNavigation] = useState(false);

    const toggleNavigation = () => {
        if (openNavigation) {
            setOpenNavigation(false);
            enablePageScroll();
        } else {
            setOpenNavigation(true);
            disablePageScroll();
        }
        
    }

    const handleClick = () => {
        if (!openNavigation) return;
        
        enablePageScroll();
        setOpenNavigation(false);
    }

    return (
        <div className={`fixed top-0 left-0 w-full z-50 bg-n-8/90 border-b border-n-6 lg:bg-n-8/90 lg:backdrop-blur-sm ${openNavigation ? "bg-n-8" : "bg-n-8/90 backdrop-blur-sm"}`}>
            <div className="flex items-center pt-4 px-5 lg:px-7.5 xl:px-10 max-lg:py-4">
                <a>
                    <img src="logo.png" className="h-16" width={90}/>
                </a>

                <nav className={`${openNavigation ? 'flex' : "hidden"} fixed top-[5rem] left-0 right-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent`}>
                    <div className="relative z-2 flex flex-col items-center justify-center m-auto lg:flex-row">
                        { navigation.map((item) => (
                            <a 
                                href={item.url} 
                                key={item.id} 
                                className={`block relative font-code text-2xl uppercase text-n-1 transition-color hover:text-color-1 ${item.onlyMobile ? "lg:hidden" : ""} px-6 py-6 md:py-8 lg:-m-0.25 lg:text-xs lg:font-semibold ${hash === item.url ? "z-2 lg:text-n-1 " : "lg:text-n-1/50"} lg:leading-5 lg:hover:text-n-1 xl: px-12`}
                                onClick={handleClick}
                            >
                                {item.title}
                            </a>
                        ))}
                    </div>
                    <HamburgerMenu/>
                </nav>
                <Button className={"hidden lg:flex "} href="#complain">
                    Санал, Гомдол
                </Button>

                <Button className="ml-auto lg:hidden" px="px-3" onClick={toggleNavigation}>
                    <MenuSvg openNavigation={openNavigation}/>
                </Button>
            </div>
        </div>
    );
}

export default Header;