import { useEffect, useState } from "react";

import Hamburger from "hamburger-react";
import ArrowSVG from "../svg/headerNav/ButtonNextSVG";
import LocationSVG from "../svg/headerNav/LocationSVG";
import QueriesSVG from "../svg/headerNav/Queries.SVG";
import ClaimsSVG from "../svg/headerNav/ClaimsSVG";
import ToyotaSVG from "../svg/headerNav/ToyotaSVG";


const menuItems = [
    { label: "Encuentra tu Toyota", href: "#" },
    { label: "Compra tu Toyota", href: "#" },
    { label: "Servicios Toyota", href: "#" },
    { label: "Mundo Toyota", href: "#" },
    { label: "Contáctanos", href: "#" },
]

export default function Header() {
    const [isOpen, setOpen] = useState(false)

    // Hamburger: Se aplica el efecto solo cuando se actualiza la página
    useEffect(() => {
        if (window.innerWidth >= 1024) {
            setOpen(false)
        }
    }, [])

    return (
        <header
            className="
                w-full bg-white
                fixed top-0 z-40 
                flex items-center justify-between 
                p-4 2xl:px-4 2xl:py-3
            "
        >
            <div className="flex items-center lg:gap-4 2xl:gap-8">
                {/* Logo Toyota */}
                <a href="http://localhost:5173/">
                    <ToyotaSVG className="w-40 h-auto lg:w-32 xl:w-36 2xl:w-40" />
                </a>

                {/* Menu Navigation */}
                <nav className="hidden lg:flex lg:gap-3 2xl:gap-0">
                    {menuItems.map((item, index) => (
                        <a
                            className="flex items-center  2xl:p-3"
                            key={index}
                            href={item.href}
                        >
                            <p className="lg:text-sm xl:text-md">{item.label}</p>
                            <ArrowSVG className="w-4 h-4 text-gray-400 transform rotate-90" />
                        </a>
                    ))}
                </nav>
            </div>

            <div className="flex items-center xl:gap-2">
                <a className="hidden xl:block" href="#">
                    <p>Encuentra tu concesionario</p>
                </a>

                <div className="flex gap-2">
                    <LocationSVG className="w-8 h-auto fill-current" />

                    {/* Hamburger Menu */}
                    <div className="lg:hidden relative">
                        <Hamburger toggled={isOpen} toggle={setOpen} />
                    </div>
                </div>

                {isOpen && (
                    <div className="absolute z-50 w-full min-h-dvh top-20 left-0 bg-white lg:hidden">
                        <nav className="flex flex-col gap-5 px-6 py-8">
                            {menuItems.map((item, index) => (
                                <a
                                    className="flex justify-between items-center border-b border-gray-300 pb-4"
                                    key={index}
                                    href={item.href}
                                >
                                    <p>{item.label}</p>
                                    <ArrowSVG className="w-5 h-5 text-gray-400" />
                                </a>
                            ))}

                            <div className="flex justify-between md:justify-evenly items-center mt-5">
                                <div className="flex flex-col justify-center items-center">
                                    <QueriesSVG className="w-15 h-15 fill-current" />
                                    <p>Consultas</p>
                                </div>
                                <div className="flex flex-col justify-center items-center">
                                    <ClaimsSVG className="w-15 h-15 fill-current" />
                                    <p>Reclamos</p>
                                </div>
                                <div className="flex flex-col justify-center items-center">
                                    <QueriesSVG className="w-15 h-15 fill-current" />
                                    <p>0-800-00669</p>
                                </div>
                            </div>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    )
}
