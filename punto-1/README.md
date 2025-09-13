# Punto 1 – API Testing y Pruebas de Performance (JMeter)

Este módulo contiene las pruebas de **API** y **performance** realizadas con **Apache JMeter** sobre la API pública [FakeStoreAPI](https://fakestoreapi.com/docs).

---

## 🎯 Objetivos

- Validar el correcto funcionamiento de los endpoints principales de la API:
    1. Consultar productos por categoría (`electronics`).
    2. Consultar un producto específico.
    3. Crear un producto.
    4. Actualizar la imagen de un producto creado.
- Ejecutar pruebas de performance:
    - **Prueba de carga**: 150 usuarios concurrentes durante 2 minutos contra los endpoints de *listar productos* y *crear producto*.
    - **Prueba de estrés**: Escalamiento progresivo de 100 a 1000 usuarios en intervalos de 150.

---

## 📂 Estructura

```
punto-1/
├── README.md # Este archivo
├── functional
│ ├── bugs # Archivos de bugs encontrados
│ └── testcases # Casos de prueba funcionales
├── plans # Plan de pruebas en JMeter
├── data/ # Archivos auxiliares (CSV de datos, si aplica)
├── results/ # Resultados (.jtl) de ejecuciones
└── report/ # Reportes HTML generados por JMeter
```
