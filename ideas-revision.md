# Revisión Weather CLI

- [x] **Colores:** cyan (menú), amarillo (temp), verde (ok), rojo (error) aplicados con `Bun.color`.
- [x] **AGENTS.md:** actualizado; ya no dice que `index.ts` es stub y refleja la app en funcionamiento.
- [x] **Ciudades:** geocoding solo trae 1 resultado; nombres ambiguos pueden fallar.
- [ ] **Tests:** no existen; conviene al menos probar storage y las APIs con mocks.
- [ ] **Binario:** compila bien con `bun build ./index.ts --compile --outfile weather-cli`; revisar que `./weather-cli` (`weather-cli.exe` en Windows) guarde datos en `~/.config/weather-cli/`.
- [ ] **Escalabilidad:** ¿qué tan fácil será expandir con nuevas funcionalidades?
- [ ] **Carga:** ¿hay estado de carga en las tareas asíncronas?
- [x] **7 day forecast:** agregar la posibilidad de obtener el pronóstico del clima para los próximos 7 días. 