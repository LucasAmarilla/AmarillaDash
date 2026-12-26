export function formatPYG(value: number) {
    const format = new Intl.NumberFormat("es-PY", {
        style: "currency",
        currency: "PYG",
        minimumFractionDigits: 0
    }).format(value)

    return format
}
export function formatBRL(value: number) {
    const format = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
        minimumFractionDigits: 0
    }).format(value)

    return format
}