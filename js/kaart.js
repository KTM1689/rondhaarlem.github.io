/* =========================================================
   Kaart met de 10 locaties (NL + EN)

   We gebruiken Leaflet: een gratis bibliotheek om een
   OpenStreetMap-kaart op je site te zetten. De bibliotheek
   wordt in de HTML geladen (zie <head> van index.html).

   Hoe werkt dit bestand?
   1. In de lijst "locaties" staat per stop de naam en de
      coördinaten (breedtegraad, lengtegraad). Die hebben we
      opgezocht via nominatim.openstreetmap.org.
   2. We maken een kaart in het element met id="kaart".
   3. Voor elke locatie zetten we een genummerd speldje
      (pin) op de kaart, met een pop-up met de naam.
   4. De kaart zoomt in op de 8 stops in het centrum.
      Stop 9 en 10 (Schalkwijk) zie je als je uitzoomt.
   ========================================================= */

const locaties = [
  { naam: "Nagoya Teppanyaki & Sushi Bar", lat: 52.37999, lng: 4.63862 },
  { naam: "&Tea Yucha",                    lat: 52.38100, lng: 4.63548 },
  { naam: "Jopo de Pojo",                  lat: 52.37930, lng: 4.63678 },
  { naam: "Tabletop Kingdom",              lat: 52.37893, lng: 4.63646 },
  { naam: "CollectableWorld",              lat: 52.37831, lng: 4.63222 },
  { naam: "De Toyboys",                    lat: 52.37857, lng: 4.63177 },
  { naam: "Ramen Brothers",                lat: 52.38428, lng: 4.63528 },
  { naam: "Spellenhuis Haarlem",           lat: 52.38651, lng: 4.63638 },
  { naam: "Kinepolis Haarlem",             lat: 52.35813, lng: 4.65514 },
  { naam: "Sukiya",                        lat: 52.35813, lng: 4.65602 }
];

// Staat de pagina in het Engels? Dan linken we naar de Engelse locatiepagina.
const engels = document.documentElement.lang === "en";
const locatiePagina = engels ? "locations.html" : "pages/locaties.html";
const linkTekst = engels ? "More info" : "Meer info";

// 1. Kaart maken in <div id="kaart">
const kaart = L.map("kaart");

// 2. De kaartplaatjes (tiles) laden.
//    We gebruiken de gratis stratenkaart van Esri (geen account nodig).
//    De servers van OpenStreetMap zelf blokkeren sites die je als los bestand
//    opent (file://) en gaven "Access blocked", daarom gebruiken we deze.
//    Let op: bij Esri staat {y} vóór {x} in de link.
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
  maxZoom: 19,
  attribution: "Tiles &copy; Esri"
}).addTo(kaart);

// 3. Een speldje per locatie
const punten = [];

locaties.forEach(function (locatie, index) {
  const nummer = index + 1;

  // Eigen speldje: een roze rondje met het nummer (stijl staat in style.css bij .pin)
  const icoon = L.divIcon({
    className: "pin",
    html: String(nummer),
    iconSize: [24, 24]
  });

  // Twee cijfers voor de link, bijv. #ep03
  const ep = String(nummer).padStart(2, "0");

  L.marker([locatie.lat, locatie.lng], { icon: icoon, title: locatie.naam })
    .addTo(kaart)
    .bindPopup("<strong>EP. " + ep + "</strong><br>" + locatie.naam +
               "<br><a href='" + locatiePagina + "#ep" + ep + "'>" + linkTekst + "</a>");

  punten.push([locatie.lat, locatie.lng]);
});

// 4. Inzoomen op de loop-route: de eerste 8 stops (slice pakt nummer 0 t/m 7)
kaart.fitBounds(punten.slice(0, 8), { padding: [30, 30] });
