# 🧬 Mutant Detector

Aplicación Angular que detecta si un humano es **mutante** basándose en su secuencia de ADN.

## 🚀 Demo

Ingresa una secuencia de ADN en formato NxN (una fila por línea) y la app analiza si hay más de una secuencia de 4 bases nitrogenadas iguales en dirección horizontal, vertical u oblicua.

## 🧪 Algoritmo

La función principal `isMutant(dna: string[]): boolean` analiza la matriz de ADN en 4 direcciones:

| Dirección      | Descripción                       |
|----------------|-----------------------------------|
| → Horizontal   | Izquierda a derecha por cada fila |
| ↓ Vertical     | De arriba hacia abajo por columna |
| ↘ Diagonal ↓   | Diagonal descendente              |
| ↗ Diagonal ↑   | Diagonal ascendente               |

**Reglas:**
- Las letras válidas son: `A`, `T`, `C`, `G`
- La matriz debe ser cuadrada (NxN)
- Es mutante si hay **más de 1 secuencia** de 4 letras iguales consecutivas

### Ejemplo mutante
```
ATGCGA
CAGTGC
TTATGT   <- diagonal: ATGT
AGAAGG
CCCCTA   <- horizontal: CCCC
TCACTG
```
→ `isMutant(dna)` retorna `true`

## 🏗️ Estructura del proyecto

```
src/app/
├── services/
│   └── dna.service.ts          # Lógica del algoritmo isMutant
└── components/
    └── dna-detector/
        ├── dna-detector.component.ts
        ├── dna-detector.component.html
        └── dna-detector.component.scss
```

## ⚙️ Instalación y ejecución

```bash
# Clonar el repositorio
git clone <url-del-repo>
cd mutant-detector

# Instalar dependencias
npm install

# Servidor de desarrollo
ng serve

# Abrir en http://localhost:4200
```

## 🛠️ Tecnologías

- **Angular 17** (Standalone Components)
- **TypeScript**
- **SCSS** con diseño oscuro y animaciones
- **Angular Signals** para estado reactivo

## 📋 Prueba Técnica

Tiempo de solución: 2 horas — Consultor Angular
