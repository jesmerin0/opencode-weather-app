## Weather CLI APP

El objetivo de esta aplicación es que creemos una aplicación de consola que pida que ingresemos la ciudad. Al final, generaremos un binario ejecutable.

### Opciones:

- Ingresar el nombre de una ciudad.
- Guardar la ciudad por defecto.
- Registrar varias otras ciudades para buscar el clima en esas otras ciudades.

## Stack

- Bun.js
- OpenMeteo

## Ejemplo de petición http:

1. Paso 1: Geocoding API.
2. Paso 2: OpenMeteo API.

```
https://geocoding-api.open-meteo.com/v1/search?name=Ottawa&count=1&language=es&format=json
https://api.open-meteo.com/v1/forecast?latitude=45.41117&longitude=-75.69812&current=temperature_2m
```

## Inicializar proyecto

```bash
bun init
```

### Ejemplo del menú
Esta es la apariencia que deseamos crear

```bash
═══════════════════════════════════════
         WEATHER CLI
═══════════════════════════════════════
  1. Clima de ciudad default
  2. Clima de todas las ciudades (1)
  3. Buscar y agregar ciudad
  4. Eliminar ciudad
  5. Establecer ciudad default
  7. Pronóstico 7 días
  8. Ajustes (°C)
  9. Salir
═══════════════════════════════════════
  Selecciona una opción: 5
```

## Ejecutar

```bash
bun run src/index.ts
```

## Construir ejecutable

```bash
bun run build
```

Esto genera `weather-cli.exe` (~160 MB en Windows). No se incluye en el repositorio.

## Estructura del proyecto

```
src/
├── index.ts                 # Entry point (CLI principal)
├── presentation/            # UI layer
│   ├── index.ts             # Barrel exports
│   ├── ui.ts                # clearScreen
│   ├── menu.ts              # printMenu, selectFromList
│   ├── input.ts             # prompt, pause, selectFromList
│   └── output.ts            # printDivider, printForecastTable, printSuccess, printError
├── actions/                 # Handlers de opciones del menú
├── api/                     # Open-Meteo API calls
├── storage/                 # Persistencia de configuración
├── types/                   # Tipos compartidos
└── utils/                   # Helpers (colors, format)
```
