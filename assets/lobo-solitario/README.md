# O lobo solitário — ilustrações (geradas por código)

Pra regenerar (precisa de `oswald.ttf` e `playfairi.ttf` na mesma pasta; estão em `assets/estrada/estudio/fonts/`):

    cp ../estrada/estudio/fonts/*.ttf .
    node scenes.js && for f in cena-*.html; do node shot.js $f ${f%.html}.png; done
    node phone.js   # telas do WhatsApp (tela-p1c4-conversa-1..7) e overlays de stories (transparentes)

- `lib.js`: personagens em silhueta (Téo: cabelo curto; Joana: cabelo longo; Bia: rabo de cavalo), poses e bicicleta.
- `scenes.js`: 13 cenas 1080x1920.
- `phone.js`: as telas e overlays. As mensagens aparecem uma a uma, um PNG por estado.

## Montagem dos Reels (21/12)
- Áudios do Igor: `aud/p1.m4a`, `p2.m4a`, `p3.m4a` (gravados em Fortaleza, no lapela). A transcrição (`tr2.py`, faster-whisper) gera `aud/pN.json`.
- **Parte 3:** o "Ela abriu os braços" foi trocado pelo "Ele" de "Ele soltou a bicicleta" (23.68–23.81s → 46.20s), gerando `aud/p3fix.wav`. P1 e P2 só convertidos pra `pNfix.wav`.
- `python3 build.py pN`: corta as pausas (gap máximo 0.8s, com exceções no cfg), gera as legendas (com as correções do cfg) e o vídeo com zoom lento.
- `python3 mix.py pN`:
  - voz −16, trilha "Tin Roof Blues" (New Orleans Rhythm Kings, 1923, domínio público) a −30;
  - "pop" de notificação a cada balão;
  - final −14 LUFS, AAC 256k (192k estourava o pico).
- A parte 3 corta a frase falada "Jazzcastic FM 88.2. Música, cultura e história" (vira cartela) e mantém o bordão.
