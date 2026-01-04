export function formatDate(dateString: string): string {
    const [year, month, day] = dateString.split("-").map(Number)

    // Fecha LOCAL (sin desfase de zona horaria)
    const date = new Date(year, month - 1, day)

    const formatted = new Intl.DateTimeFormat("es-PE", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(date)

    // "23 dic. 2025" → "Dic. 23, 2025"
    const [dayFormatted, monthFormatted, yearFormatted] = formatted.split(" ")

    const monthCapitalized =
        monthFormatted.charAt(0).toUpperCase() + monthFormatted.slice(1)

    return `${monthCapitalized} ${dayFormatted}, ${yearFormatted}`
}



export function formatCurrencyUSD(quantity: number) {
    return new Intl.NumberFormat("en-US", {
        style: 'currency',
        currency: 'USD'
    }).format(quantity)
}

export function formatCurrencyPEN(quantity: number): string {
    return new Intl.NumberFormat("es-PE", {
        style: "currency",
        currency: "PEN",
        minimumFractionDigits: 2,
    }).format(quantity)
}

