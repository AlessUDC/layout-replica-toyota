export type ToyotaCar = {
    id: number
    name: string
    image: string
    priceUSD: string
    pricePEN: string
    maintenance: string
    versions: string[]
    links: {
        details: string
        compare: string
        quote: string
    }
}