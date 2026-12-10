# Calculadora de Pontos da CNH

Calculadora de pontos na CNH feita em React (Vite).

## O que faz

- Adiciona infrações por tipo: leve (3 pontos), média (4), grave (5),
  gravíssima (7)
- Soma o total e conta as gravíssimas
- Mostra o limite de suspensão em 12 meses (CTB, Lei 14.071/2020):
  - 20 pontos com 2 ou mais gravíssimas
  - 30 pontos com 1 gravíssima
  - 40 pontos sem gravíssima ou com EAR
- Avisa quando chega perto ou atinge o limite
- Salva as infrações no navegador (localStorage)

## Rodar

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
