import type { ToyotaCar } from "../types";

export const dbToyotaCars: ToyotaCar[] = [
    {
        id: 1,
        name: "Toyota 4Runner",
        image: "public/img/01-thumb-4runner_0.webp",
        priceUSD: "74990",
        pricePEN: "273263.56",
        maintenance: "706.43",
        versions: [],
        links: {
            details: "/listado-modelos-toyota/camioneta-4runner",
            compare: "/escoge-tu-toyota?m=665",
            quote: "/consulta-4runner"
        }
    },
    {
        id: 2,
        name: "Toyota Agya",
        image: "public/img/02-agya2024.png",
        priceUSD: "12360",
        pricePEN: "46597.2",
        maintenance: "577.91",
        versions: [],
        links: {
            details: "/listado-modelos-toyota/auto-agya",
            compare: "/escoge-tu-toyota?m=27",
            quote: "/consulta-agya"
        }
    },
    {
        id: 3,
        name: "Toyota Avanza",
        image: "public/img/03-toyota-avanza.png",
        priceUSD: "19560",
        pricePEN: "73741.2",
        maintenance: "561.09",
        versions: ["gas"],
        links: {
            details: "/listado-modelos-toyota/camioneta-toyota-avanza",
            compare: "/escoge-tu-toyota?m=28",
            quote: "/consulta-avanza"
        }
    },
    {
        id: 4,
        name: "Toyota Corolla",
        image: "public/img/04-corolla-SD.png",
        priceUSD: "28990",
        pricePEN: "109292.3",
        maintenance: "563.03",
        versions: ["hybrid", "gas"],
        links: {
            details: "/listado-modelos-toyota/auto-corolla",
            compare: "/escoge-tu-toyota?m=20",
            quote: "/consulta-corolla"
        }
    },
    {
        id: 5,
        name: "Toyota Corolla Cross",
        image: "public/img/05-corolla-cross-lista-thumb.webp",
        priceUSD: "26140",
        pricePEN: "98547.8",
        maintenance: "545.94",
        versions: ["hybrid"],
        links: {
            details: "/listado-modelos-toyota/camioneta-corolla-cross",
            compare: "/escoge-tu-toyota?m=9",
            quote: "/consulta-corolla-cross"
        }
    },
    {
        id: 6,
        name: "Toyota Fortuner",
        image: "public/img/06-camioneta-toyota-fortuner.webp",
        priceUSD: "47490",
        pricePEN: "179037.3",
        maintenance: "704.62",
        versions: [],
        links: {
            details: "/listado-modelos-toyota/camioneta-fortuner",
            compare: "/escoge-tu-toyota?m=29",
            quote: "/consulta-fortuner"
        }
    },
    {
        id: 7,
        name: "Toyota Hiace",
        image: "public/img/07-toyota-hiace-color-blanco.webp",
        priceUSD: "50490",
        pricePEN: "190347.3",
        maintenance: "895.05",
        versions: [],
        links: {
            details: "/listado-modelos-toyota/van-hiace",
            compare: "/escoge-tu-toyota?m=30",
            quote: "/consulta-hiace"
        }
    },
    {
        id: 8,
        name: "Toyota Hilux",
        image: "public/img/08-camioneta-toyota-hilux-color-rojo.webp",
        priceUSD: "31500",
        pricePEN: "118755",
        maintenance: "805.51",
        versions: [],
        links: {
            details: "/listado-modelos-toyota/camioneta-hilux",
            compare: "/escoge-tu-toyota?m=31",
            quote: "/consulta-hilux"
        }
    },
    {
        id: 9,
        name: "Toyota Land Cruiser Prado",
        image: "public/img/09-camioneta-land-cruiser-prado.webp",
        priceUSD: "71400",
        pricePEN: "269178",
        maintenance: "586.31",
        versions: [],
        links: {
            details: "/listado-modelos-toyota/camioneta-land-cruiser-prado",
            compare: "/escoge-tu-toyota?m=33",
            quote: "/consulta-land-cruiser-prado"
        }
    },
    {
        id: 10,
        name: "Toyota Raize",
        image: "public/img/10-camioneta-toyota-raize.webp",
        priceUSD: "16830",
        pricePEN: "63449.1",
        maintenance: "573.13",
        versions: [],
        links: {
            details: "/listado-modelos-toyota/camioneta-raize",
            compare: "/escoge-tu-toyota?m=34",
            quote: "/consulta-raize"
        }
    },
    {
        id: 11,
        name: "Toyota Rav4",
        image: "public/img/11-camioneta-toyota-rav4.webp",
        priceUSD: "32780",
        pricePEN: "123580.6",
        maintenance: "707.16",
        versions: ["hybrid"],
        links: {
            details: "/listado-modelos-toyota/camioneta-rav4",
            compare: "/escoge-tu-toyota?m=35",
            quote: "/consulta-rav4"
        }
    },
    {
        id: 12,
        name: "Toyota Rush",
        image: "public/img/12-toyota-rush.webp",
        priceUSD: "23290",
        pricePEN: "87803.3",
        maintenance: "601.51",
        versions: ["gas"],
        links: {
            details: "/listado-modelos-toyota/camioneta-rush",
            compare: "/escoge-tu-toyota?m=36",
            quote: "/consulta-rush"
        }
    },
    {
        id: 13,
        name: "Toyota Yaris Cross",
        image: "public/img/13-YarisCross.webp",
        priceUSD: "23590",
        pricePEN: "88934.3",
        maintenance: "648.50",
        versions: ["hybrid"],
        links: {
            details: "/listado-modelos-toyota/camioneta-yaris-cross",
            compare: "/escoge-tu-toyota?m=37",
            quote: "/consulta-yaris-cross"
        }
    },
    {
        id: 14,
        name: "Toyota Yaris Sedan",
        image: "public/img/14-toyota-yaris-sedan.webp",
        priceUSD: "17860",
        pricePEN: "67332.2",
        maintenance: "544.73",
        versions: ["gas"],
        links: {
            details: "/listado-modelos-toyota/carro-yaris-sedan",
            compare: "/escoge-tu-toyota?m=38",
            quote: "/consulta-yaris-sedan"
        }
    }
]
