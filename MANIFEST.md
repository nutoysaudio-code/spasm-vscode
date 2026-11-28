# Manifest de la Extensión SpASM VS Code

## Información del paquete

- **Nombre**: spasm-vscode
- **Versión**: 1.0.0
- **Publisher**: spasm-ecosystem
- **IDE soportado**: Visual Studio Code 1.74.0+

## Archivos incluidos

| Archivo | Propósito |
|---------|-----------|
| `package.json` | Configuración principal de la extensión |
| `language-configuration.json` | Configuración de lenguaje (comentarios, brackets, etc.) |
| `syntax/spasm.tmLanguage.json` | TextMate grammar para resaltado de sintaxis |
| `snippets/spasm.code-snippets` | Snippets de código para acelerar desarrollo |
| `dist/extension.js` | Código JavaScript de la extensión |
| `icons/icon.png` | Icono de la extensión (128x128) |
| `README.md` | Documentación del usuario |
| `CHANGELOG.md` | Historial de cambios |

## Instalación

### Opción 1: Desde código fuente

1. Abre VS Code
2. Instala la extensión "Script Project" (requerida para ejecutar scripts)
3. Abre la carpeta de la extensión
4. Presiona `F5` para compilar y ejecutar en modo de desarrollo

### Opción 2: Empaquetar para instalación

```bash
cd /path/to/spasm-vscode
npx vsce package
```

Esto generará un archivo `spasm-vscode-1.0.0.vsix` que puedes instalar:

1. En VS Code, abre Extensiones (`Ctrl+Shift+X`)
2. Haz clic en el ícono de la caja en la esquina superior derecha
3. Selecciona "Instalar desde VSIX..."
4. Selecciona el archivo `.vsix` generado

## Configuración

La extensión expone las siguientes configuraciones (accesibles en `settings.json`):

```json
{
  "spasm-vscode.enableLinting": true,
  "spasm-vscode.checkOmninumAOT": true,
  "spasm-vscode.showDialectHints": true
}
```

## Funcionalidades

### Resaltado de sintaxis

Soporta todos los elementos del lenguaje SpASM:

- **Palabras clave**: `const`, `var`, `let`, `func`, `programa`, `main`, `end;`, `assign`, `if`, `else`, `while`, `for`, `return`, `break`, `continue`, `spawn`, `join`, `lock`, `wait`, `input`, `print`, `select`, `case`, `default`
- **Operadores**: `=`, `+=`, `-=`, `*=`, `/=`, `&&`, `||`, `<`, `>`, `<=`, `>=`, `==`, `!=`, `&`, `|`, `^`, `<<`, `>>`
- **Tipos**: `int`, `float`, `string`, `bool`, `byte`, `uint`, `void`, `auto`
- **Constantes omninum**: `PI`, `E`, `PHI`, `TAU`, `I`, `INF`, `NINF`, `NULL`, `NNUL`, `OMEGA`, `EPS`
- **Literales**: Decimales, hexadecimales, octales, binarios, flotantes, científicos
- **Strings**: Literales con escapes (`\\n`, `\\t`, `\\r`, `\\0`, etc.)

### Análisis estático

- **Detección de conflictos de dialectos**: Advierte si un archivo contiene tanto `programa` (AOT) como `end;` (intérprete)
- **Alertas omninum**: Advierte sobre el uso de constantes omninum en programas AOT (no compatibles)
- **Detección de errores comunes**: Sugerencias para estructuras incompletas

### Snippets

| Comando (tab) | Descripción |
|---------------|-------------|
| `prog` | Programa AOT básico |
| `progi` | Programa intérprete |
| `ifsp` | Sentencia if |
| `ifelse` | Sentencia if-else |
| `whilesp` | Bucle while |
| `forsp` | Bucle for |
| `func` | Definición de función |
| `select` | Estructura select/case |
| `println` | Print statement |
| `spawn` | Spawn de hilo |
| `buffer` | Creación de buffer |
| `reslife` | Ciclo de vida de recursos |
| `omni` | Constantes omninum |
| `channel` | Comunicación por canales |
| `atomic` | Variable atómica |

### Comandos

- **F8** o **Ctrl+Shift+P → "SpASM: Check Syntax"**: Ejecuta verificación manual

## Compatibilidad con SpASM

La extensión está diseñada para ser compatible con:

- SpASM v0.4.3+
- Dialecto intérprete (top-level, `end;`)
- Dialecto AOT (`programa`, `main`, `let`, `assign`)

### Dialecto Intérprete

```spasm
const PI = 3.14;
var counter = 0;

func factorial(n) {
    if (n <= 1) { return 1; }
    return n * factorial(n - 1);
}

print("Hola mundo");
end;
```

### Dialecto AOT (Compilado)

```spasm
programa "mi_programa"

func doble(x) {
    return x * 2;
}

main {
    let total = 0;
    assign total = doble(21);
    print_int(total);
}
```

## Referencias

- [SpASM QuickRef](F:\SpAMS-Oficial\SPASM_QUICKREF.md)
- [Manual del lenguaje SpASM](F:\SpAMS-Oficial\skills\spasm-architect\README.md)
- [Especificación completa](F:\SpAMS-Oficial\skills\spasm-architect\SPASM_SPEC.json)

## Créditos

Desarrollado como parte del ecosistema SpASM de NuToys Audio.