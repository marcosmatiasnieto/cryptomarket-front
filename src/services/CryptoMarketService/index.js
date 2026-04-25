import { getPrices } from "../../web/clients/CryptoMarketClient"

export const getSymbolsPrice = async (symbols) => {
    const prices = await getPrices(symbols);

    return prices;
}