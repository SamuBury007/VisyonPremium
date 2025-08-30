import fetch from "node-fetch";

export default async function handler(req, res) {
  const pageUrl = req.query.url;
  if (!pageUrl) {
    return res.status(400).json({ error: "Manca parametro ?url=" });
  }

  try {
    const response = await fetch(pageUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    });
    const html = await response.text();

    const regex = /(https?:\/\/[^\s"']+\.(m3u8|mp4))/g;
    const matches = html.match(regex);

    if (!matches) {
      return res.status(404).json({ error: "Nessun video trovato" });
    }

    return res.status(200).json({ videoLinks: [...new Set(matches)] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
