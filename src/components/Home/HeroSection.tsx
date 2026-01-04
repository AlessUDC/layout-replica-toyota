import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css"

const responsive = {
    superLargeDesktop: {
        // the naming can be any, depends on you.
        breakpoint: { max: 4000, min: 3000 },
        items: 3
    },
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 1
    },
    tablet: {
        breakpoint: { max: 1024, min: 768 },
        items: 1
    },
    mobile: {
        breakpoint: { max: 768, min: 0 },
        items: 1
    }
}

const imagesMobile = [
    {
        id: 1,
        src: "public/banner-home-promociones-enero-26-mobile.webp",
        alt: "banner-home-promociones-enero-26-mobile"
    },
    {
        id: 2,
        src: "public/banner-home-hiliux-srx-mobile.webp",
        alt: "banner-home-hiliux-srx-mobile"
    },
    {
        id: 3,
        src: "public/banner-home-hibridoelectrico-mobile.webp",
        alt: "banner-home-hibridoelectrico-mobile"
    },
    {
        id: 4,
        src: "public/banner-home-takata-mobile.webp",
        alt: "banner-home-takata-mobile"
    },
]
const imagesDesktop = [
    {
        id: 1,
        src: "public/banner-home-promociones-enero-26-desktop.webp",
        alt: "banner-home-promociones-enero-26-desktop"
    },
    {
        id: 2,
        src: "public/banner-home-hiliux-srx-desktop.webp",
        alt: "banner-home-hiliux-srx-desktop-d"
    },
    {
        id: 3,
        src: "public/banner-home-hibridoelectrico-desktop.webp",
        alt: "banner-home-hibridoelectrico-desktop"
    },
    {
        id: 4,
        src: "public/banner-home-takata-desktop.webp",
        alt: "banner-home-takata-desktop-d"
    },
]

export default function HeroSection() {
    return (
        <section>
            {/* Mobile */}
            <div className="w-full md:hidden">
                <Carousel
                    responsive={responsive}
                    infinite={true}
                    autoPlay={true}
                    autoPlaySpeed={4000}
                    showDots={true}
                    arrows={false}
                    swipeable={true}
                    draggable={true}
                >
                    {imagesMobile.map((image) => (
                        <div key={image.id}>
                            <img
                                src={image.src}
                                alt={image.alt}
                                draggable={false}
                            />
                        </div>
                    ))}
                </Carousel>
            </div>

            {/* Desktop */}
            <div className="hidden md:block md:w-full">
                <Carousel
                    responsive={responsive}
                    infinite={true}
                    autoPlay={true}
                    autoPlaySpeed={4000}
                    pauseOnHover={true}
                    showDots={true}
                    arrows={false}
                    swipeable={true}
                    draggable={true}
                >
                    {imagesDesktop.map((image) => (
                        <div key={image.id}>
                            <img
                                className={`w-screen h-full object-cover`}
                                src={image.src}
                                alt={image.alt}
                                draggable={false}
                            />
                        </div>
                    ))}
                </Carousel>
            </div>
        </section>
    )
}