# Digiturno · Demo

Prototipo del sistema de turnos de la Clínica Boyacá. Funciona solo en el navegador (HTML5, CSS3 y JavaScript ES6), sin servidor ni base de datos.

## Módulos

- **Tótem**: el paciente escribe su nombre completo y su número de documento (por separado), elige si su turno es general o preferencial y escoge el servicio (EXT, ESP, RAD, URG, LAB o TER). Recibe un código único (EXT-001…) que puede imprimir.
- **Recepción**: cada ventanilla llama al siguiente turno (los preferenciales van primero). Luego finaliza el trámite o, con "Enviar a agenda médica", lo pasa a la agenda del médico. Urgencias (URG) se usa solo para el registro administrativo.
- **Consultorio médico**: el médico elige su nombre y el número de consultorio. Ve y llama solo a sus propios pacientes. Dos médicos no pueden usar el mismo consultorio al mismo tiempo.
- **Pantalla TV**: anuncia con timbre y voz el código, el nombre del paciente y si debe ir a una **ventanilla** o a un **consultorio**.
- **Todo junto**: las cuatro vistas en una sola pantalla, para presentar.

**Regla de los 3 llamados**: en recepción y en el consultorio se puede rellamar hasta 3 veces (1/3 → 3/3). Al tercer llamado, "Rellamar" se bloquea y se habilita "No asistió".

## Programación orientada a objetos (`app.js`)

| Clase | Función |
|---|---|
| `Especialista` | Datos de cada médico (id, nombre, especialidad, servicio) |
| `Turno` | Clase padre: código, paciente, servicio, etapa, estado, intentosLlamado, ubicacionLlamado, idEspecialista |
| `TurnoGeneral` / `TurnoPreferencial` | Herencia y polimorfismo: `obtenerPesoPrioridad()` devuelve 1 / 0 |
| `SincronizadorEstado` | Guarda en `localStorage` y avisa a las otras pestañas con `BroadcastChannel` |
| `GestorDigiturno` | Filas de recepción, agendas médicas, consultorios y la regla de los 3 llamados (`MAX_LLAMADOS = 3`) |
| `NotificadorMultimedia` | Timbre y voz de la pantalla TV |
| `ControladorInterfaz` | Conecta los botones con el gestor y dibuja las vistas |

Los datos privados usan `#` (encapsulamiento). La información se reinicia cada día.

> Esta demo no se conecta al sistema real (MySQL / FileMaker). Es solo para mostrar el flujo.
