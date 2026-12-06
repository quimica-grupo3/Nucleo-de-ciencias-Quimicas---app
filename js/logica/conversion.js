export function convertir(valor,desde,hacia,tabla) {
    const enBase = valor * tabla[desde];
    return enBase / tabla[hacia];
}