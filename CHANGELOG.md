# Changelog

All notable changes to the SpASM VS Code extension will be documented in this file.

## [1.0.0] - 2026-11-24

### Added
- Initial release
- Syntax highlighting for SpASM language (both interpreter and AOT dialects)
- Real-time linting with error detection
- Detection of dialect conflicts (interpreter vs AOT)
- Warnings for omninum usage in AOT mode
- Code snippets for common SpASM constructs
- Support for string escapes, comments, and blocks
- Keyword highlighting for all SpASM builtins
- Language configuration for brackets and comments

### Features
- Resaltado de sintaxis completo para:
  - Palabras clave (func, programa, main, if, while, etc.)
  - Literales numéricos (hex, octal, binario, decimal, flotantes)
  - Literales de strings con escapes
  - Comentarios de línea y bloque
  - Constantes omninum (PI, E, PHI, TAU, etc.)
  - Funciones integradas y user-defined

- Análisis de errores:
  - Advertencias sobre omninum en modo AOT
  - Detección de conflicto de dialectos
  - Sugerencias para estructuras incompletas

### Snippets incluidos
- `prog` - Programa AOT básico
- `progi` - Programa intérprete
- `ifsp` - Sentencia if
- `ifelse` - Sentencia if-else
- `whilesp` - Bucle while
- `forsp` - Bucle for
- `func` - Definición de función
- `select` - Estructura select/case
- `println` - PrintStatement
- `spawn` - Spawn de hilo
- `buffer` - Creación de buffer
- `reslife` - Ciclo de vida de recursos
- `omni` - Constantes omninum
- `channel` - Comunicación por canales
- `atomic` - Variable atómica

## Future Plans

### [1.1.0] - upcoming
- Integration with SpASM compiler for actual compilation checks
- Hover tooltips with builtin signatures
- Auto-completion for functions and variables
- Code actions for quick fixes

### [1.2.0] - upcoming
- Debugging support
- SpASM VM simulator output
- Integration with BinASM toolchain