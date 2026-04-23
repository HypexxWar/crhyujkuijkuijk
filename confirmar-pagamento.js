import axios from "axios";

export default async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(405).send("Método não permitido");
    }

    const { nickname, product } = req.body;

    let valor = 0;
    if (product === "VIP Prata") valor = 5;
    if (product === "VIP Ouro") valor = 10;
    if (product === "VIP Diamante") valor = 20;
    if (product === "VIP Rubi") valor = 30;
    if (product === "VIP Esmeralda") valor = 40;
    if (product === "VIP Safira") valor = 50;

    const WEBHOOK = "https://discord.com/api/webhooks/1496674523033108510/t8xV3CUE_57XfA5oni9dXADe__ibLckyTFnUTdomu5BJufpdCcjN2EzZC0nJ1vnpr91n";

    await axios.post(WEBHOOK, {
        embeds: [{
            title: "🛒 Novo Pedido",
            color: 16711935,
            fields: [
                { name: "👤 Nick", value: nickname, inline: true },
                { name: "📦 Produto", value: product, inline: true },
                { name: "💰 Valor", value: `R$${valor}`, inline: true }
            ],
            timestamp: new Date()
        }]
    });

    return res.status(200).json({ ok: true });
}