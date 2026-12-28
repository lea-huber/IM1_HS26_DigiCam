# IM1_HS26_DigiCam

Website über mein Lieblingsobjekt: meine alte Digitalkamera (Panasonic Lumix).
Projekt im Modul Interaktive Medien 1, Multimedia Production, FH Graubünden, HS26.

- **Live-Website:** https://im1.digicam.botebeve.myhostpoint.ch
- **Figma:** https://www.figma.com/design/hBPvcJbf0cr8b7zValBwv7

## Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite mit hängender Kamera, Blitz und zwei Kamera-Slideshows |
| `ueber-mich.html` | Über mich und Impressum |
| `kontakt.html` | Kontaktformular (sendet nichts, nur Demo) |

## Ordnerstruktur

```
css/style.css      alle Styles (Mobile First, Dark/Light über CSS-Variablen)
js/script.js       Menü, Dark/Light-Mode, Slideshow, Blitz, Formular
fonts/             Pixel Operator Mono (selbst eingebunden)
img/               optimierte Bilder und Icons für die Website
Media/             Originaldateien (nur lokal, nicht auf GitHub oder der Website)
```

## Technik

- Semantisches HTML: `header`, `nav`, `main`, `section`, `figure`, `address`
- CSS Grid für die zweispaltigen Abschnitte, Flexbox für Menü und Formular
- Responsive: Mobile First, ein Breakpoint bei 900px (`56.25em`)
- Dark- und Light-Mode über `data-theme` auf `<html>` und CSS-Variablen; Standard ist hell, die Wahl gilt pro Tab (`sessionStorage`)
- CSS-Animationen: Blitz der hängenden Kamera, Ein- und Ausblenden der Slides
- `prefers-reduced-motion` schaltet Animationen ab

## Reflexion

_(Hier deine eigene kurze Reflexion schreiben: Was lief gut? Was war schwierig? Was hast du gelernt? Was würdest du nächstes Mal anders machen?)_

## Schriften & Bildnachweis

- Audiowide und Inter: Google Fonts (SIL Open Font License)
- Pixel Operator Mono: Jayvee Enaguas, CC0
- Alle Fotos: privat
