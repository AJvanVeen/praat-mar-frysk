# Praat mar Frysk

Een app om Fries te leren vanuit het Nederlands: 22 korte lessen langs de elf steden, met geluid, punten, levels en een dagreeks. Werkt ook zonder internet.

- `data.js`: de lessen. Elke regel heeft een geluidsbestand nodig: `audio/<id>.mp3`.
- `app.js`: de oefeningen en de voortgang. De voortgang blijft op het toestel zelf.
- `sw.js`: bewaart de app voor gebruik zonder internet. Verhoog `VERSION` na elke wijziging.

## Bronnen

- Stem: [Frysk-TTS](https://huggingface.co/spaces/phatdo/Frysk-TTS) van Phat Do (MIT), getraind op Mozilla Common Voice.
- Klankomzetting: G2P Frysk van de Fryske Akademy (Heeringa, Drenth en Van de Velde, 2024).
- Lettertype: Rubik (SIL Open Font License, zie `RUBIK-LICENSE.txt`).

De stem komt van een computer en de zinnen zijn nog niet door een Friestalige nagekeken.
