import { useEffect, useState } from "react"
import HeroSection from "./HeroSection"
import StorePanel from "./StorePanel"
import AnnouncementBanner from "./AnnouncementBanner"
import ToyotaNews from "./ToyotaNews"
import CarIconSVG from "../../svg/bottomNavBar/CarIconSVG"
import AdviserIconSVG from "../../svg/bottomNavBar/AdviserIconSVG"
import ShoppingCartIconSVG from "../../svg/bottomNavBar/ShoppingCartIconSVG"

export default function Main() {
    // logica del scroll del bottom nav bar
    const [showBottomBar, setShowBottomBar] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY

            if (currentScrollY > lastScrollY && currentScrollY > 80) {
                setShowBottomBar(false)
            } else {
                setShowBottomBar(true)
            }

            setLastScrollY(currentScrollY)
        }

        window.addEventListener("scroll", handleScroll, { passive: true })

        return () => window.removeEventListener("scroll", handleScroll)
    }, [lastScrollY])

    return (
        <main className="w-full bg-[#F7F7F7] pt-20 lg:pt-16 xl:pt-14">
            {/* Bottom Navigation (mobile only) */}
            <div
                className={`
                    fixed bottom-0 left-0 z-40 w-full bg-white border-t border-gray-200
                    transition-transform duration-300 ease-in-out
                    lg:hidden
                    ${showBottomBar ? "translate-y-0" : "translate-y-full"}
                `}
            >
                <nav className="w-full py-7 flex justify-center items-center gap-4 shadow-2xl">
                    <button className="w-18 flex flex-col items-center justify-center">
                        <CarIconSVG className="w-6 h-6 fill-current" />
                        <p>Autos</p>
                    </button>
                    <button className="w-24 flex flex-col items-center justify-center">
                        <AdviserIconSVG className="w-6 h-6 fill-current" />
                        <p className="leading-4">Contactar con asesor</p>
                    </button>
                    <button className="w-18 flex flex-col items-center justify-center">
                        <ShoppingCartIconSVG className="w-6 h-6 fill-current" />
                        <p className="leading-4">Cotizar online</p>
                    </button>
                </nav>
            </div >
            <HeroSection />
            <StorePanel />
            <AnnouncementBanner />
            <ToyotaNews />
        </main >
    )
}
