const announcementBannerImages = [
    // Mobile images (IDs 1-3)
    {
        id: 1,
        image: "public/img-announcementBanner/mobile/bloque-home-banner-alerta-mobile.webp",
        alt: "bloque-home-banner-alerta-mobile",
        viewport: "mobile"
    },
    {
        id: 2,
        image: "public/img-announcementBanner/mobile/banner-mundo-toyota-m.webp",
        alt: "banner-mundo-toyota-m",
        viewport: "mobile"
    },
    {
        id: 3,
        image: "public/img-announcementBanner/mobile/banner-home-seguro-mobile.webp",
        alt: "banner-home-seguro-mobile",
        viewport: "mobile"
    },
    // Desktop images (IDs 4-6)
    {
        id: 4,
        image: "public/img-announcementBanner/desktop/bloque-home-banner-alerta-desktop.webp",
        alt: "bloque-home-banner-alerta-desktop",
        viewport: "desktop"
    },
    {
        id: 5,
        image: "public/img-announcementBanner/desktop/banner-mundo-toyota-d.webp",
        alt: "banner-mundo-toyota-d",
        viewport: "desktop"
    },
    {
        id: 6,
        image: "public/img-announcementBanner/desktop/banner-home-seguro-desktop.webp",
        alt: "banner-home-seguro-desktop",
        viewport: "desktop"
    }
]

export default function AnnouncementBanner() {
    return (
        <section>
            {/* Móbiles */}
            <div className="md:hidden">
                {announcementBannerImages
                    .filter((image) => image.viewport === "mobile")
                    .map((imageMobile, index) => (
                        <div key={imageMobile.id} className="relative">
                            <img
                                src={imageMobile.image}
                                alt={imageMobile.alt}
                                className="w-full"
                            />
                            {(index === 1) && (
                                <div className="absolute z-30 px-10 mx-7 my-14 inset-0 flex flex-col justify-between">
                                    <h3
                                        className="
                                            text-2xl flex flex-col font-semibold leading-tight 
                                            lg:mb-2 2xl:mb-3 text-white
                                        "
                                    >
                                        Mundo Toyota:<br />Innovación
                                    </h3>
                                    <div>
                                        <div className="w-4/5 pb-2 lg:w-full">
                                            <img src="public/img-announcementBanner/beyond-zero.png" alt="beyond-zero" />
                                        </div>
                                        <div>
                                            <p className="text-white text-sm xl:text-base 2xl:text-lg mb-5 lg:mb-6">
                                                Todas las razones para tener el tuyo
                                            </p>
                                        </div>
                                        <a
                                            className="
                                                bg-white mx-11 px-5 pt-2 pb-3 rounded-full text-lg font-bold
                                                hover:bg-black hover:text-white transition-colors duration-300
                                            "
                                            href=""
                                        >
                                            Descubre más aquí
                                        </a>
                                    </div>
                                </div>
                            )}
                            {(index === 2) && (
                                <div className="absolute z-30 px-10 mx-7 my-14 inset-0 flex flex-col justify-between">
                                    <h3
                                        className="
                                            text-2xl flex flex-col font-semibold leading-tight 
                                            lg:mb-2 2xl:mb-3 text-white
                                        "
                                    >
                                        Seguro Toyota
                                    </h3>
                                    <div>

                                        <div>
                                            <p className="text-white text-sm xl:text-base 2xl:text-lg mb-5 lg:mb-6">
                                                Protege tu Toyota y su valor gracias a la única póliza que te ayuda a conservar tu garantía.
                                            </p>
                                        </div>
                                        <a
                                            className="
                                                bg-white mx-11 px-5 pt-2 pb-3 rounded-full text-lg font-bold
                                                hover:bg-black hover:text-white transition-colors duration-300
                                            "
                                            href=""
                                        >
                                            Descubre más aquí
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
            </div>

            {/* Desktop */}
            <div className="hidden md:block">
                {announcementBannerImages
                    .filter(item => item.viewport === "desktop")
                    .map((item, index) => (
                        <div key={item.id} className="relative">
                            <img src={item.image} alt={item.alt} className="w-full" />
                            {(index === 1) && (
                                <div className="absolute z-30 px-10 xl:px-4 mx-7 md:mx-0 xl:mx-21 2xl:mx-78 my-14 md:my-4 xl:my-12 2xl:my-18 inset-0 flex flex-col justify-between">
                                    <h3
                                        className="
                                            text-2xl flex flex-col font-semibold leading-tight 
                                            lg:mb-2 2xl:mb-3 text-white 2xl:text-4xl
                                        "
                                    >
                                        Mundo Toyota:<br />Innovación
                                    </h3>
                                    <div className="flex flex-col">
                                        <div className="w-4/5 pb-2 lg:w-full">
                                            <img src="public/img-announcementBanner/beyond-zero.png" alt="beyond-zero" />
                                        </div>
                                        <div>
                                            <p className="text-white text-sm xl:text-base 2xl:text-lg mb-5 lg:mb-6">
                                                Todas las razones para tener el tuyo
                                            </p>
                                        </div>
                                        <a
                                            className="
                                                bg-white mx-11 inline-block md:mx-auto xl:w-fit xl:mx-0 px-5 pt-2 pb-3 rounded-full text-lg font-bold
                                                hover:bg-black hover:text-white transition-colors duration-300
                                            "
                                            href=""
                                        >
                                            Descubre más aquí
                                        </a>
                                    </div>
                                </div>
                            )}
                            {(index === 2) && (
                                <div className="absolute z-30 px-10 xl:px-4 mx-7 md:mx-0 xl:mx-21 2xl:mx-78 my-14 md:my-4.5 xl:my-12 2xl:my-18 inset-0 flex flex-col justify-between">
                                    <h3
                                        className="
                                            text-2xl flex flex-col font-semibold leading-tight 
                                            lg:mb-2 2xl:mb-3 text-white 2xl:text-4xl
                                        "
                                    >
                                        Seguro Toyota
                                    </h3>
                                    <div className="flex flex-col">
                                        <div className="max-w-100 text-white text-sm xl:text-base 2xl:text-lg mb-5 lg:mb-6">
                                            <p>
                                                Protege tu Toyota y su valor gracias a la única póliza que te ayuda a conservar tu garantía.
                                            </p>
                                        </div>
                                        <a
                                            className="
                                                bg-white mx-11 md:mx-auto xl:w-fit xl:mx-0 px-5 pt-2 pb-3 rounded-full text-lg font-bold
                                                hover:bg-black hover:text-white transition-colors duration-300
                                            "
                                            href=""
                                        >
                                            Descubre más aquí
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
            </div>
        </section>
    )
}