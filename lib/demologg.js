import { BARN } from "./barn";

// Påhittad historik för testläget (adminkod "demo"), så att vyn kan provas utan databas.
export function demoData() {
  const amnen = ["Matte", "Engelska", "SO", "Svenska", "NO"];
  const ut = {};
  let fro = 7;
  for (const b of BARN) {
    const lista = [];
    for (let i = 0; i < 18; i++) {
      fro = (fro * 9301 + 49297) % 233280;
      const dagar = Math.floor((fro / 233280) * 21);
      const amne = amnen[(i + b.namn.length) % amnen.length];
      const antal = 8 + (i % 5);
      lista.push({
        tid: new Date(Date.now() - dagar * 86400000 - i * 3600000).toISOString(),
        typ: i % 4 === 0 ? "kort" : "forhor",
        amne,
        titel: `TESTLÄGE: exempelpass i ${amne}`,
        lage: i % 3 === 0 ? "prov" : "forhor",
        np: i % 7 === 0,
        sekunder: 240 + ((fro >> 3) % 900),
        antal,
        ratt: Math.max(0, antal - (i % 4)),
        besvarade: i % 6 !== 5 ? antal : antal - 4,
        klar: i % 6 !== 5,
      });
    }
    ut[b.id] = lista.sort((a, c) => c.tid.localeCompare(a.tid));
  }
  return ut;
}


// Påhittade belöningar för testläget, så att föräldravyn kan visa stickers utan databas.
export function demoBelo() {
  const ut = {};
  BARN.forEach((b, i) => {
    const dagar = [];
    for (let d = 0; d < 6 + i * 2; d++) {
      if (d % 4 === 3) continue;
      const x = new Date(Date.now() - d * 86400000);
      dagar.push(`${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`);
    }
    ut[b.id] = { samling: [9, 14, 12, 17, 7][i % 5], forhor: 10 + i * 3, dagar: dagar.sort(), justering: 0, utm: { fran: dagar[0], fullpott: 1, sprak: 3 + i, bra: 6, matte: 4 } };
  });
  return ut;
}
