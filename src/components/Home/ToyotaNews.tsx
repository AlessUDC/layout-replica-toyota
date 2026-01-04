import Carousel from "react-multi-carousel"
import ClockIcon from "../../svg/ClockIconSVG"
import { formatDate } from "../../helpers"

const ToyotaNewsData = [
    {
        id: 1,
        title: "TOYOTA GAZOO Racing expondrá en el Salón del Automóvil de Tokio 2026",
        description: "Toyota Gazoo Racing participará en el Tokyo Auto Salon 2026 con la exhibición pública de los nuevos GR GT y GR GT3. El stand incluirá demostraciones dinámicas, charlas especiales, merchandising y novedades digitales de la marca.",
        img: "public/img-newToyota/nota-salon-tokio-desktop.webp",
        url: "https://www.toyotaperu.com.pe/noticias/toyota-gazoo-racing-expondra-en-el-salon-del-automovil-de-tokio-2026",
        date: "2025-12-23",
    },
    {
        id: 2,
        title: "TGR Perú llevó la adrenalina al máximo: así fue la experiencia del ganador de la experiencia “Copiloto GR por un Día”",
        description: "TGR Perú cerró el año con “Copiloto GR por un Día”, una experiencia donde Álvaro Ciriani vivió la adrenalina a bordo del GR Yaris...",
        img: "public/img-newToyota/nota-ganador-tgr-desktop.webp",
        url: "https://www.toyotaperu.com.pe/noticias/tgr-peru-llevo-la-adrenalina-al-maximo-asi-fue-la-experiencia-del-ganador-de-la",
        date: "2025-12-23",
    },
    {
        id: 3,
        title: "Toyota Gazoo Racing presenta nuevos deportivos y confirma su regreso a la Fórmula 1 en 2026",
        description: "Toyota Gazoo Racing presentó nuevos modelos deportivos y confirmó su regreso a la Fórmula 1 en 2026. En un evento global, la...",
        img: "public/img-newToyota/nota-formula-uno-desktop.webp",
        url: "https://www.toyotaperu.com.pe/noticias/toyota-gazoo-racing-presenta-nuevos-deportivos-y-confirma-su-regreso-la-formula-1-en-2026",
        date: "2025-12-22",
    },
]

export default function ToyotaNews() {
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

    return (
        <section className="bg-white py-8 2xl:flex 2xl:justify-center">
            <div className="max-w-7xl h-fit space-y-8 px-4 mx-7 md:mx-0">
                <h2 className="text-2xl font-bold">Descubre qué está pasando con Toyota</h2>
                <div className="w-full h-fit mb-0 2xl:hidden">
                    <Carousel
                        className="w-full h-full md:pb-12  toyotanews-carousel"
                        responsive={responsive}
                        pauseOnHover={true}
                        showDots={true}
                        arrows={false}
                        swipeable={true}
                        draggable={true}
                        itemClass="px-3"
                    >
                        {ToyotaNewsData.map((item) => (
                            <div
                                key={item.id}
                                className="w-full h-fit  bg-[#F7F7F7] rounded-2xl overflow-hidden"
                            >
                                <img
                                    className="w-full h-auto"
                                    src={item.img}
                                    alt={item.title}
                                    draggable={false}
                                    loading="lazy"
                                />
                                <div className="p-8">
                                    <h3 className="text-xl font-bold truncate">{item.title}</h3>
                                    <div className="mt-4">
                                        <p className="text-base">{item.description}</p>
                                        <a className="underline" href={item.url}>Ver más</a>
                                    </div>

                                    <div className="flex items-center justify-end xl:justify-start gap-1">
                                        <ClockIcon className="w-4 h-4" />
                                        <span>{formatDate(item.date)}</span>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </Carousel>
                </div>

                <div className="hidden 2xl:block 2xl:h-full">
                    <div className="2xl:h-100 2xl:grid 2xl:grid-cols-3 2xl:grid-rows-2 2xl:auto-rows-fr 2xl:gap-6">
                        {ToyotaNewsData.map((item, index) => (
                            <>
                                {(index === 0) && (
                                    <div className="2xl:col-start-1 2xl:col-end-3 2xl:row-start-1 2xl:row-end-3">
                                        <div
                                            key={item.id}
                                            className="
                                                w-full h-full bg-[#F7F7F7] rounded-2xl overflow-hidden
                                                2xl:grid 2xl:grid-cols-5 
                                            "
                                        >
                                            <img
                                                className="w-full h-full object-cover 2xl:col-start-1 2xl:col-end-3"
                                                src={item.img}
                                                alt={item.title}
                                                draggable={false}
                                                loading="lazy"
                                            />
                                            <div className="p-8 2xl:my-auto 2xl:col-start-3 2xl:col-end-6">
                                                <h3 className="text-2xl font-bold truncate">{item.title}</h3>
                                                <div className="mt-4">
                                                    <p className="text-base 2xl:text-lg 2xl:mt-4 line-clamp-4">{item.description}</p>
                                                    <a className="underline 2xl:text-lg" href={item.url}>Ver más</a>
                                                </div>

                                                <div className="flex items-center justify-end xl:justify-start gap-1 2xl:text-sm 2xl:mt-4">
                                                    <ClockIcon className="w-4 h-4" />
                                                    <span>{formatDate(item.date)}</span>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                )}
                                {(index === 1) && (
                                    <div className="2xl:col-start-3 2xl:col-end-4 2xl:row-start-1 2xl:row-end-2">
                                        <div
                                            key={item.id}
                                            className="
                                                w-full h-full bg-[#F7F7F7] rounded-2xl overflow-hidden
                                                2xl:grid 2xl:grid-cols-5 
                                            "
                                        >
                                            <img
                                                className="w-full h-full object-cover 2xl:col-start-1 2xl:col-end-3"
                                                src={item.img}
                                                alt={item.title}
                                                draggable={false}
                                                loading="lazy"
                                            />
                                            <div className="p-8 2xl:px-4 2xl:py-6 2xl:col-start-3 2xl:col-end-6">
                                                <h3 className="text-lg font-bold truncate">{item.title}</h3>
                                                <div className="mt-4 2xl:mt-2">
                                                    <p className="text-base 2xl:text-sm line-clamp-3">{item.description}</p>
                                                    <a className="underline 2xl:text-sm " href={item.url}>Ver más</a>
                                                </div>

                                                <div className="flex items-center justify-end xl:justify-start gap-1 2xl:text-sm 2xl:mt-2">
                                                    <ClockIcon className="w-4 h-4" />
                                                    <span>{formatDate(item.date)}</span>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                )}
                                {(index === 2) && (
                                    <div className="2xl:col-start-3 2xl:col-end-4 2xl:row-start-2 2xl:row-end-3">
                                        <div
                                            key={item.id}
                                            className="
                                                w-full h-full bg-[#F7F7F7] rounded-2xl overflow-hidden
                                                2xl:grid 2xl:grid-cols-5 
                                            "
                                        >
                                            <img
                                                className="w-full h-full object-cover 2xl:col-start-1 2xl:col-end-3"
                                                src={item.img}
                                                alt={item.title}
                                                draggable={false}
                                                loading="lazy"
                                            />
                                            <div className="p-8 2xl:px-4 2xl:py-6 2xl:col-start-3 2xl:col-end-6">
                                                <h3 className="text-lg font-bold truncate">{item.title}</h3>
                                                <div className="mt-4 2xl:mt-2">
                                                    <p className="text-base 2xl:text-sm line-clamp-3">{item.description}</p>
                                                    <a className="underline 2xl:text-sm " href={item.url}>Ver más</a>
                                                </div>

                                                <div className="flex items-center justify-end xl:justify-start gap-1 2xl:text-sm 2xl:mt-2">
                                                    <ClockIcon className="w-4 h-4" />
                                                    <span>{formatDate(item.date)}</span>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        ))}
                    </div>
                </div>

                <div className="w-full flex justify-center mt-8">
                    <a
                        href=""
                        className="
                            w-full lg:w-fit bg-[#F7F7F7] hover:bg-[#D2D2D2] px-10 md:px-20 pt-2 pb-3 border border-white rounded-2xl 
                            font-bold text-xl transition-colors duration-300 text-center
                        "
                    >
                        Ver más noticias aquí
                    </a>
                </div>
            </div>
        </section>
    )
}
