"use client"

import NavLink from "./NavLink";
import classes from "./Navbar.module.css";
import { useState } from "react";
import Image from "next/image";
import Books from "../Books/Books.jsx";
export default function Navbar(){
    const [showNavList, setShowNavList] = useState(false);
    const toggleNavList = () => setShowNavList(!showNavList);
    const hideNavList = () => setShowNavList(false);

    return (
    
        <nav className={classes["nav-bar"]}>
            <h1>
               <Image src="/Images/logo-4.jpeg" alt="Logo"
                width={170} height={90} className={classes["logo"]}/>
            </h1>

            <ul className={`${classes["nav-list"]} ${showNavList ? classes["show"] : ""}`}>
                <NavLink href="/" text="Home" hideNavList={hideNavList} />
                <Books />
                <NavLink href="/sign-up" text="Sign-up" hideNavList={hideNavList} />
            </ul>

            <button onClick={toggleNavList} 
                    className={classes["menu-button"]} 
                    aria-label="menu">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    );
}