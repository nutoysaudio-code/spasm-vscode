# Instalación de la Extensión SpASM VS Code

## Paso 1: Verificar estructura

La extensión debe tener esta estructura:

```
F:\extensionesVB\SpASM/
├── package.json              ✓
├── README.md                 ✓
├── CHANGELOG.md              ✓
├── MANIFEST.md               ✓
├── language-configuration.json ✓
├── syntax/
│   └── spasm.tmLanguage.json ✓
├── snippets/
│   └── spasm.code-snippets   ✓
├── icons/
│   ├── icon.svg              ✓
│   └── icon.png              ✓
├── dist/
│   └── extension.js          ✓
└── examples/
    ├── test.spasm            ✓
    └── test_interpreter.spasm ✓
```

## Paso 2: Instalar dependencias

Desde una terminal en la carpeta de la extensión:

```bash
npm install -g @vscode/vsce
```

## Paso 3: Empaquetar la extensión

```bash
npx vsce package
```

Esto generará `spasm-vscode-1.0.0.vsix`

## Paso 4: Instalar en VS Code

1. Abre VS Code
2. Ve a Extensiones (`Ctrl+Shift+X`)
3. Haz clic en el ícono de la caja
4. Selecciona "Instalar desde VSIX..."
5. Selecciona `spasm-vscode-1.0.0.vsix`

## Paso 5: Verificar instalación

1. Abre un archivo `.spasm` (ejemplo: `examples/test.spasm`)
2. Deberías ver:
   - Resaltado de sintaxis
   - Comentarios en gris
   - Palabras clave en color
   - Strings en color diferente
   - Números en otro color

## Solución de problemas

### No se muestra el resaltado de sintaxis

1. Verifica que la extensión esté instalada
2. Reinicia VS Code
3. Asegúrate de que el archivo tenga extensión `.spasm`

### Problemas con los snippets

1. Abre la paleta de comandos (`Ctrl+Shift+P`)
2. Escribe "Preference: Open Settings (JSON)"
3. Agrega la extensión en `files.associations`:
```json
{
  "files.associations": {
    "*.spasm": "spasm"
  }
}
```

## Uso interactivo

### Resaltado de sintaxis

Al abrir un archivo `.spasm`:

- Comentarios: gris/cursiva
- Palabras clave: color distinto (func, const, var, etc.)
- Strings: color verde/azul
- Números: color numérico
- Operadores: destacados
- Constantes omninum (PI, E, etc.): color especial

### Análisis estático

- **Advertencia**: Si ves "Posible confusión de dialectos", significa que el archivo tiene tanto `programa` como `end;`
- **Advertencia**: Si ves "Uso de omninum ... no es compatible con AOT", el archivo usa constantes que el compilador no soporta

### Snippets

Escribe cualquiera de estos prefijos y presiona `Tab`:

- `prog` → Programa AOT
- `progi` → Programa intérprete
- `ifsp` → if statement
- `whilesp` → while loop
- `func` → definición de función
- `spawn` → spawn de hilo
- `buffer` → creación de buffer