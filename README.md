# Basel 4000

Basel, Allschwil und Binningen als begehbare 3D-Welt im Browser, Massstab 1:1.
Privates Fanprojekt. Alle Personen und Handlungen sind erfunden.

## Daten
- Luftbild, Gelände, Oberflächenmodell, Gebäude: © swisstopo
- Strassen-, Trottoir- und Gartenflächen: Amtliche Vermessung BL/BS via geodienste.ch
- Baujahr, Stockwerke, Eingänge, Adressen: BFS, Eidg. Gebäude- und Wohnungsregister
- Strassennetz, Läden, Tram, Mobiliar: © OpenStreetMap-Mitwirkende (ODbL)
- Französisches Grenzgebiet: IGN BD ORTHO und Höhen (Licence Ouverte)
- Fernsicht-Höhen: Terrain Tiles (AWS Open Data)
- Figuren und Bewegungen: Microsoft Rocketbox (MIT)
- Materialien: ambientCG (CC0), Himmel: Poly Haven (CC0)
- Schüsse: Free Firearm Sound Library (CC0), Explosionen und Nachladen: OpenGameArt (CC0)
- Musik: «Hooptie With The Windows Down» von HoliznaCC0 (CC0); drei eigene Beats mit CC0-Loops und Scratches von Freesound (holizna, SwagMasterLord, Bronxio, fugacious, hello_flowers, Zuckbeats219, ImATaco, yfjesse)
- 3D-Bibliothek: three.js (MIT)

Fassaden, Innenräume, Fahrzeuge und übrige Geräusche sind nachempfunden und werden im Code erzeugt.

## Aufbau
- `docs/` fertige Webseite (GitHub Pages)
- `src/` Spielcode, `npm run build` erzeugt `docs/spiel.js`
- `daten/` Python-Skripte, die die Karte aus den offenen Geodaten bauen, dazu `beats.py` und `schuss.py` für den Ton
