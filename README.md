# Bankroll Control Tool

Una herramienta local y privada para controlar tu banca de apuestas deportivas con rigor analítico: log de apuestas, EV, Kelly Criterion, curva de equity, drawdown, ROI, yield, y alertas pasivas de riesgo. Sin recomendaciones, sin tipsters, sin conexión con bookmakers.

> Tool de tracking y análisis. No es asesoramiento financiero ni de apuestas. Juega con responsabilidad. +18.

## Demo

![Dashboard preview](docs/dashboard.png)

*Pendiente: añadir captura del dashboard una vez con datos reales.*

## Features

- **Dashboard** con 4 KPIs (banca actual, ROI, yield, win rate) y curva de equity con ATH y drawdown máximo marcados.
- **Bet log** completo con añadir, editar y eliminar. Filtrado por deporte, resultado y rango de fechas. Sortable por cualquier columna.
- **Widget EV y Kelly** con probabilidad implícita, edge, EV por euro, Kelly puro y fracciones (1/2, 1/4) con importe en euros.
- **Conversor de cuotas** decimal, americana, fraccional y probabilidad implícita en tiempo real.
- **Alertas pasivas** cuando el stake supera el 5% de la banca, cuando el EV es negativo según tu estimación, y cuando hay 5 pérdidas consecutivas.
- **Breakdowns** por deporte y por rango de cuotas (1.01→1.50, 1.50→2.00, 2.00→3.00, 3.00+).
- **Export/Import** CSV y JSON, con validación de columnas requeridas.
- **Reset total** con doble confirmación.
- **Bilingüe ES/EN** con toggle persistente.
- **Persistencia** en localStorage con esquema versionado.
- **Accesibilidad**: labels en todos los inputs, `aria-live` en KPIs, focus visible, respeta `prefers-reduced-motion`.

## Stack

- HTML5, CSS puro, JavaScript vanilla.
- [Chart.js](https://www.chartjs.org/) vía CDN para la curva de equity.
- Google Fonts: Inter, Space Grotesk, JetBrains Mono.
- Font Awesome 6 para iconos.
- Cero build, cero backend, cero tracking.

## Cómo arrancar en local

No necesita build. Basta con abrir el archivo en el navegador o servirlo con cualquier servidor estático.

```bash
# opción 1: abrir directamente
open index.html

# opción 2: servidor estático con Python
python -m http.server 8000

# opción 3: servidor estático con Node
npx serve .
```

Luego visita `http://localhost:8000`.

## Deploy en GitHub Pages

1. Haz push del repositorio a GitHub (ej. `alpc-data-analyst/bankroll-tool`).
2. En Settings, Pages: selecciona la rama `main`, carpeta `/ (root)` y guarda.
3. La web quedará publicada en `https://tu-usuario.github.io/bankroll-tool/`.

## Privacidad

Todos los datos viven exclusivamente en el `localStorage` de tu navegador. No hay servidor, no hay analítica, no hay cookies de terceros, no hay telemetría. Si cambias de navegador o borras datos de navegación, pierdes el historial. Para llevarte los datos entre dispositivos: exporta a JSON e importa donde quieras.

## Estructura de datos

```json
{
  "version": 1,
  "settings": { "bancaInicial": 1000, "moneda": "€" },
  "bets": [
    {
      "id": "uuid",
      "date": "2026-04-22",
      "sport": "Fútbol",
      "event": "Real Madrid vs Barcelona",
      "market": "1X2",
      "selection": "Real Madrid",
      "odds": 1.85,
      "stake": 20,
      "prob": 60,
      "outcome": "Win",
      "notes": "",
      "createdAt": 1716384000000
    }
  ]
}
```

## Fórmulas

- `prob_implícita = 1 / cuota_decimal`
- `edge = prob_estimada, menos prob_implícita`
- `EV por unidad = (prob_estimada * cuota_decimal), menos 1`
- `Kelly = edge / (cuota_decimal, menos 1)`
- `Fractional Kelly = Kelly * fracción (1/2 o 1/4)`
- `Drawdown = (banca_actual / banca_pico), menos 1`
- `ROI = profit_total / suma_de_stakes`
- `Yield = profit_total / número_apuestas`

## Filosofía

Esto NO es un tipster. No da picks. No te dice qué apostar. Solo convierte tu historial caótico en una vista cuantitativa honesta. Si al registrar disciplinadamente tus apuestas ves que tu EV promedio es negativo, o que tu drawdown crece, la herramienta te habrá dado justo el valor que debía: información para parar.

## Juego responsable

Si sientes que el juego está afectando a tu vida, busca ayuda:

- España: [jugarbien.es](https://www.jugarbien.es/) · FEJAR 900 200 225
- UK: [GamCare](https://www.gamcare.org.uk/) · 0808 8020 133
- US: [NCPG](https://www.ncpgambling.org/) · 1-800-522-4700

## Autor

Hecho por [Antonio Luis Pérez Carmona](https://github.com/alpc-data-analyst).

Tercer tool de la serie, tras [Blurr Tool] y [UTM Builder]. Objetivo: demostrar dominio analítico aplicado (probabilidad implícita, EV, Kelly, drawdown, varianza, curvas de equity) sobre un dominio que exige rigor: tracking cuantitativo de banca.

## Licencia

MIT.
