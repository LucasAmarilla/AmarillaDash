import { formatPYG, formatBRL } from "../utils/formating";

export async function getCambio() {
    const response = await fetch(
        "https://www.cambioschaco.com.py/api/branch_office/28/exchange"
    );

    const data = await response.json();
    const brl = data.items.find((item: { isoCode: string; }) => item.isoCode === "BRL");
    const usd = data.items.find((item: { isoCode: string; }) => item.isoCode === "USD");

    const avgBrl = (brl.purchasePrice + brl.salePrice) / 2;
    const avgUsd = (usd.purchasePrice + usd.salePrice) / 2;

    const usdBrl = avgUsd / avgBrl;
    const margin = 0.008;

    const purchaseUsdBrl = usdBrl * (1 - margin);
    const saleUsdBrl = usdBrl * (1 + margin);


    return {
        purchaseBrl: formatPYG(brl.purchasePrice),
        sellBrl: formatPYG(brl.salePrice),
        purchaseUsd: formatPYG(usd.purchasePrice),
        sellUsd: formatPYG(usd.salePrice),
        purchaseUsdBrl: formatBRL(purchaseUsdBrl),
        sellUsdBrl: formatBRL(saleUsdBrl)

    }

}
