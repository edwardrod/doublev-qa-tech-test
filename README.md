# Prueba Técnica – Quality Control Engineer

Este repositorio contiene la solución completa de la prueba técnica propuesta por **Double V Partners NYX**.  
El trabajo se dividió en dos partes claramente diferenciadas:

- **Punto 1 – API Testing y Pruebas de Performance (JMeter)**
- **Punto 2 – Automatización funcional (Playwright)**

---

## 📂 Estructura del Repositorio
```
├── README.md # Documento principal
├── punto-1/ # Solución del Punto 1 (JMeter)
│ ├── README.md # Instrucciones detalladas
│ ├── functional
│ │     ├── bugs # Archivos de bugs encontrados
│ │     └── testcases # Casos de prueba funcionales
│ ├── plans # Planes de pruebas de JMeter
│ ├── data/ # Archivos de soporte (CSV, etc.)
│ ├── results/ # Resultados de ejecuciones
│ └── report/ # Reportes HTML de carga y estrés
└── punto-2/ui-automation # Solución del Punto 2 (Playwright)
                    ├── README.md # Instrucciones detalladas
                    ├── package.json # Dependencias Node.js
                    ├── playwright.config.ts # Configuración Playwright
                    ├── tests/ # Casos de prueba automatizados
                    ├── pages/ # Implementación con Page Object Model
                    ├── reports/ # Reportes HTML y videos
                    └── videos/ # Evidencias de ejecución
                    
```

---

## 🚀 Requisitos Previos

- **Git** 2.40+
- **Java 17+** (para JMeter)
- **Node.js** 20+ y **npm** (para Playwright)

---

## 🔧 Instalación y Clonado

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/prueba-quality-control-engineer.git
cd prueba-quality-control-engineer
```
## 📌 Punto 1 – API Testing y Performance (JMeter)
**Objetivos**

- Validar endpoints de la API pública FakeStoreAPI

- Diseñar casos de prueba funcionales.

- Ejecutar pruebas de carga y estrés con JMeter:

  - 150 usuarios concurrentes durante 2 minutos.

  - Escalamiento progresivo de 100 a 1000 usuarios en intervalos de 150.

# Ejecución
```bash
cd punto-1
# Ejecutar JMeter en modo no gráfico
jmeter -n -t plan_pruebas.jmx -l results/result.jtl -e -o report/
```


## 📌 Punto 2 – Automatización Funcional (Playwright)
**Objetivos**

Automatizar los flujos críticos en OpenCart Demo incluyendo:

- Registro de usuario.
- Login y recuperación de contraseña.
- Navegación a “Laptops & Notebooks”.
- Agregar productos al carrito (MacBook Pro y Samsung Galaxy Tablet).
- Eliminar productos del carrito.
- Completar el checkout hasta confirmación de orden.

# Instalacion
```bash
cd punto-2
npm install
```
# Ejecución
```bash
# Ejecutar todas las pruebas
npx playwright test

# Generar y abrir el reporte
npx playwright show-report
```

# Evidencias

- Reportes en punto-2/reports/
- Videos de ejecución en punto-2/fixtures/

#📊 Reportes y Evidencias

- JMeter: tiempos de respuesta, throughput, errores y análisis de carga/estrés.
- Playwright: reportes HTML y videos con la ejecución completa de los flujos.

# 📝 Autor

Eduar Stiven Rodriguez Cortes
Quality Control Engineer | QA Automation | Performance Testing