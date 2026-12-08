# Aula GEC

Recurs docent d'estudi autònom per a l'assignatura Gestió d'Empreses de Comunicació.

## Estructura
- `index.html`: pàgina única; la navegació va per #/ (inici, sessions, glossari, simulacre, progrés).
- `css/style.css`: estils.
- `js/app.js`: motor (lectura, targetes, exercicis, tests, progrés).
- `data/curs.js`: blocs i títols de sessions.
- `data/sNN.js`: contingut de cada sessió (un fitxer per sessió).

## Afegir una sessió
1. Crear `data/s03.js` amb la mateixa estructura que `data/s02.js`.
2. Afegir `<script src="data/s03.js"></script>` a `index.html`, abans de `js/app.js`.
3. Executar el validador (privat, fora d'aquest repositori) abans de publicar.

## Privacitat
El progrés es guarda només al navegador (localStorage). No hi ha registre, comptes, cookies de seguiment ni serveis externs.

## Publicació
Repositori `gecestudi/gecestudi.github.io`, branca principal, arrel. No pujar-hi la carpeta privada de traçabilitat ni el validador.
