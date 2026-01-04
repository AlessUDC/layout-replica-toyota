import { useState } from "react";
import Carousel from "react-multi-carousel";
import { dbToyotaCars } from "../../data/db";
import PathSVG from "../../svg/PathSVG";
import HybridIconSVG from "../../svg/HybridIconSVG";
import GasIconSVG from "../../svg/GasIconSVG";
import { formatCurrencyUSD, formatCurrencyPEN } from "../../helpers";

export default function StorePanel() {
    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 3000 },
            items: 3
        },
        desktop: {
            breakpoint: { max: 3000, min: 1023 },
            items: 3
        },
        tablet: {
            breakpoint: { max: 1023, min: 767 },
            items: 2
        },
        mobile: {
            breakpoint: { max: 767, min: 0 },
            items: 1
        }
    }

    const [data] = useState(dbToyotaCars);

    return (
        <section className="relative py-8">
            <div className="max-w-7xl space-y-8 px-4 mx-6 md:mx-0 xl:mx-20 2xl:mx-auto">
                <p className="text-2xl 2xl:text-4xl font-semibold leading-8">
                    Autos nuevos, Carros y Camionetas 4x4, Pick Up o SUV
                </p>
                <p className="text-xl 2xl:text-3xl font-semibold leading-7 mt-8">
                    Encuentra tu Toyota
                </p>

                <div className="flex flex-row flex-wrap items-center justify-between gap-x-4 gap-y-3 mt-8 mb-0">
                    <a
                        className="
                        bg-white px-6 pt-2 pb-2.5 rounded-full 
                        hover:bg-[#808080] hover:text-white transition-colors 
                        active:bg-black active:text-white
                        "
                        href="#"
                    >
                        Camionetas</a>
                    <a
                        className="
                        bg-white px-6 pt-2 pb-2.5 rounded-full
                        hover:bg-[#808080] hover:text-white transition-colors 
                        active:bg-black active:text-white
                        "
                        href="#"
                    >
                        Comerciales</a>
                    <a
                        className="
                        bg-white px-6 pt-2 pb-2.5 rounded-full
                        hover:bg-[#808080] hover:text-white transition-colors 
                        active:bg-black active:text-white
                        "
                        href="#"
                    >
                        Familiares
                    </a>
                    <a
                        className="
                        bg-white px-6 pt-2 pb-2.5 rounded-full
                        hover:bg-[#808080] hover:text-white transition-colors 
                        active:bg-black active:text-white
                        "
                        href="#"
                    >
                        Hatchback
                    </a>
                    <a
                        className="
                        bg-white px-6 pt-2 pb-2.5 rounded-full
                        hover:bg-[#808080] hover:text-white transition-colors 
                        active:bg-black active:text-white
                        "
                        href="#"
                    >
                        Sedanes
                    </a>
                </div>

                <div className="w-full h-fit mt-8 mx-auto ">
                    <Carousel
                        className="w-full h-full pb-16 store-carousel"
                        responsive={responsive}
                        infinite={true}
                        autoPlay={true}
                        autoPlaySpeed={4000}
                        pauseOnHover={true}
                        showDots={true}
                        arrows={false}
                        swipeable={true}
                        draggable={true}
                        itemClass="px-2 md:px-4 xl:px-6 2xl:"
                    >
                        {data.map((item) => (
                            <div
                                key={item.id}
                                className="w-full h-fit bg-white rounded-2xl"
                            >
                                {/* Imagen */}
                                <img
                                    className="w-full h-auto"
                                    src={item.image}
                                    alt={item.name}
                                    draggable={false}
                                    loading="lazy"
                                />
                                {/* Información */}
                                <div className="w-full px-6 py-5">
                                    {/* Nombre */}
                                    <p className="text-lg 2xl:text-2xl font-semibold mb-2">
                                        {item.name}
                                    </p>
                                    {/* Precio $USD*/}
                                    <p className="text-lg 2xl:text-2xl">
                                        Desde <span className="font-bold">{formatCurrencyUSD(parseFloat(item.priceUSD))}</span>
                                    </p>

                                    {/* Precio S/.PEN */}
                                    <div className="2xl:text-lg flex gap-2 items-center">
                                        <p>o {formatCurrencyPEN(parseFloat(item.pricePEN))}</p>
                                        <PathSVG className="w-4 h-4" style={{ color: "#7D7D7D" }} />
                                    </div>

                                    {/* Linea divisoria */}
                                    <div className="border-b border-0.25 border-gray-400 my-3" />

                                    {/* Mantenimiento Promedio */}
                                    <div className="flex flex-row items-center justify-between gap-4">
                                        <p className="w-fit text-sm 2xl:text-lg flex items-center gap-1">
                                            <span>Mantenimiento Promedio</span>
                                            <PathSVG className="w-4 h-4" style={{ color: "#7D7D7D" }} />
                                        </p>
                                        <span className="font-bold">{formatCurrencyPEN(parseFloat(item.maintenance))}</span>
                                    </div>

                                    {/* Otras versiones: Hybrid || A Gas */}
                                    {item.versions.length > 0 && (
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm 2xl:text-lg">Otras versiones:</p>

                                            <div className="flex items-center gap-2">
                                                {item.versions.includes("hybrid") && (
                                                    <p className="flex items-center gap-1 text-[#0977FF] text-xs 2xl:text-sm">
                                                        Hybrid
                                                        <HybridIconSVG className="w-4 h-4" style={{ color: "#0977FF" }} />
                                                    </p>
                                                )}
                                                {item.versions.includes("gas") && (
                                                    <p className="flex items-center gap-1 text-[#81B23E] text-xs 2xl:text-sm">
                                                        A gas
                                                        <GasIconSVG className="w-4 h-4" style={{ color: "#81B23E" }} />
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex flex-col mt-4 ">
                                        <a
                                            className="
                                                bg-red-500 text-white text-md text-center font-semibold md:font-bold md:text-lg
                                                px-4 pt-2 pb-3 rounded-full border border-red-500
                                                hover:bg-white hover:text-red-500 transition-all duration-300 ease-in-out
                                            "
                                            href="#"
                                        >
                                            Conoce más
                                        </a>
                                        <a
                                            className="
                                                bg-white text-red-500 text-md text-center font-semibold md:font-bold md:text-lg
                                                px-4 pt-2 pb-3 border border-red-500 mt-3
                                                rounded-full hover:bg-[#D2D2D2] hover:border-[#D2D2D2] hover:text-white
                                                transition-all duration-300 ease-in-out
                                            "
                                            href="#"
                                        >
                                            Comparar
                                        </a>
                                        <a
                                            className="
                                                bg-[#D2D2D2] border border-[#D2D2D2] text-md text-center font-semibold md:font-bold md:text-lg
                                                px-4 pt-2 pb-3 mt-3 rounded-full hover:bg-white
                                                transition-all duration-300 ease-in-out
                                            "
                                            href="#"
                                        >
                                            Solicitar cotización
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Carousel>
                </div>

                <div className="w-full mt-4 md:mt-8 flex justify-center">
                    <a href="#" className=" bg-black text-white font-bold text-xl px-10 md:px-20 pt-2 pb-3 rounded-full border border-black">
                        Conócelo más aquí
                    </a>
                </div>
            </div>
        </section >
    )
}