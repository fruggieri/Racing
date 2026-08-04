# Racing

## Conector de WhatsApp (Baileys)

Este proyecto usa [Baileys](https://github.com/WhiskeySockets/Baileys), la librería no oficial más confiable y activamente mantenida para conectar con WhatsApp Web (protocolo WebSocket nativo, sin navegador).

### Primer uso — vincular el número

```bash
npm install
npm start
```

Va a mostrar un código QR en la terminal. Escanealo desde el celular: **WhatsApp > Configuración > Dispositivos vinculados > Vincular dispositivo**. La sesión queda guardada en `auth/` (no se sube al repo, contiene credenciales).

Una vez conectado, `npm start` imprime en consola cada mensaje entrante (remitente y texto).

### Enviar un mensaje

```bash
npm run send -- "5491122334455@s.whatsapp.net" "Hola desde Baileys"
```

El JID es el número completo con código de país (sin `+` ni espacios) seguido de `@s.whatsapp.net`.

### Notas

- Es una librería no oficial (ingeniería inversa del protocolo de WhatsApp Web). Un uso automatizado agresivo o de tipo spam puede llevar a que Meta banee el número. Para uso personal/moderado no suele haber problemas.
- Si la sesión se cierra o se invalida, borrá la carpeta `auth/` y volvé a escanear el QR con `npm start`.
