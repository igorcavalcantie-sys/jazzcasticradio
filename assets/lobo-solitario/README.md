# O lobo solitário — ilustrações (geradas por código)

Pra regenerar (precisa de `oswald.ttf` e `playfairi.ttf` na mesma pasta; estão em `assets/estrada/estudio/fonts/`):

    cp ../estrada/estudio/fonts/*.ttf .
    node scenes.js && for f in cena-*.html; do node shot.js $f ${f%.html}.png; done
    node phone.js   # telas do WhatsApp (tela-p1c4-conversa-1..7) e overlays de stories (transparentes)

- `lib.js`: personagens em silhueta (Téo: cabelo curto; Joana: cabelo longo; Bia: rabo de cavalo), poses e bicicleta.
- `scenes.js`: 13 cenas 1080x1920.
- `phone.js`: as telas e overlays. As mensagens aparecem uma a uma, um PNG por estado.
