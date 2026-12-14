'use strict';
/* Digiturno · Clínica Boyacá — prototipo en JavaScript ES6 con Programación Orientada a Objetos */

const ICONS = {
  ambulance:'<path d="M10 10H6"/><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14"/><path d="M8 8v4"/><path d="M9 18h6"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M12 7v10"/><path d="M8 9h8"/><path d="M8 12h8"/><path d="M9 15h6"/>',
  user:'<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  stethoscope:'<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  flask:'<path d="M9 3h6"/><path d="M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  accessibility:'<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/>',
  ticket:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
  headset:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  layout:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/>',
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  play:'<path d="m6 3 14 9-14 9V3z"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  swap:'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  printer:'<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  volume:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  mute:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m23 9-6 6"/><path d="m17 9 6 6"/>',
  refresh:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
  plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',
  expand:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  star:'<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  tab:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
};
Object.assign(ICONS, {
  door:'<path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/>',
  calendar:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
  alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>'
});
const ic = (n, cls='') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;

/* ===== Utilidades ===== */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const hace = ts => { const m = Math.floor((Date.now() - ts) / 60000); if (m < 1) return 'ahora'; if (m < 60) return `${m} min`; return `${Math.floor(m/60)} h ${m%60} min`; };
const hora = ts => new Date(ts).toLocaleTimeString('es-CO', {hour:'2-digit', minute:'2-digit'});
const ses = {
  get(k){ try { return sessionStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k,v); } catch(e){} }
};

/* ===== Datos fijos de la clínica ===== */
const SERVICIOS = [
  {id:'EXT', nombre:'Consulta Externa', color:'#2e86de', icono:'user'},
  {id:'ESP', nombre:'Especialistas',    color:'#16a085', icono:'stethoscope'},
  {id:'RAD', nombre:'Radiología',       color:'#8e44ad', icono:'scan'},
  {id:'URG', nombre:'Urgencias',        color:'#e74c3c', icono:'ambulance', soloRecepcion:true},
  {id:'LAB', nombre:'Laboratorio',      color:'#e67e22', icono:'flask'},
  {id:'TER', nombre:'Terapias',         color:'#27ae60', icono:'accessibility'},
];
const servicio = id => SERVICIOS.find(s => s.id === id);
const VENTANILLAS = 4;
const CONSULTORIOS = 8;

/* =====================================================================
   CLASES DEL SISTEMA (Programación Orientada a Objetos)
   ===================================================================== */

/** Abstracción: cada médico de la clínica. */
class Especialista {
  #id; #nombre; #especialidad; #servicio;
  constructor(id, nombre, especialidad, servicio){
    this.#id = id; this.#nombre = nombre; this.#especialidad = especialidad; this.#servicio = servicio;
  }
  get id(){ return this.#id; }
  get nombre(){ return this.#nombre; }
  get especialidad(){ return this.#especialidad; }
  get servicio(){ return this.#servicio; }
}

/** Clase padre: molde base de cada ficha de atención. */
class Turno {
  constructor(d){
    if (new.target === Turno) throw new Error('Turno es una clase base: use TurnoGeneral o TurnoPreferencial');
    this.id = d.id;
    this.codigo = d.codigo;
    this.paciente = d.paciente;
    this.documento = d.documento ?? '';
    this.servicio = d.servicio;
    this.etapa = d.etapa ?? 'recepcion';           // 'recepcion' | 'consultorio'
    this.estado = d.estado ?? 'espera';            // 'espera' | 'llamado' | 'finalizado' | 'ausente'
    this.intentosLlamado = d.intentosLlamado ?? 0;
    this.ubicacionLlamado = d.ubicacionLlamado ?? null; // {tipo:'ventanilla'|'consultorio', numero}
    this.idEspecialista = d.idEspecialista ?? null;
    this.creado = d.creado ?? Date.now();
    this.derivadoEn = d.derivadoEn ?? null;
    this.llamadoEn = d.llamadoEn ?? null;
    this.primerLlamado = d.primerLlamado ?? null;
    this.finEn = d.finEn ?? null;
  }
  get tipo(){ return 'general'; }
  /** Polimorfismo: cada clase hija responde distinto. */
  obtenerPesoPrioridad(){ throw new Error('obtenerPesoPrioridad debe implementarse en la clase hija'); }
  get enEspera(){ return this.estado === 'espera'; }
  get llamado(){ return this.estado === 'llamado'; }

  registrarLlamado(ubicacion, maximo){
    if (this.intentosLlamado >= maximo) throw new Error(`${this.codigo} ya completó los ${maximo} llamados`);
    const ahora = Date.now();
    this.estado = 'llamado';
    this.ubicacionLlamado = ubicacion;
    this.intentosLlamado++;
    this.llamadoEn = ahora;
    this.primerLlamado ??= ahora;
  }
  asignarAEspecialista(especialista){
    if (this.etapa !== 'recepcion' || !this.llamado) throw new Error(`${this.codigo} no está en atención en recepción`);
    this.etapa = 'consultorio';
    this.estado = 'espera';
    this.idEspecialista = especialista.id;
    this.intentosLlamado = 0;       // el consultorio tiene su propio contador 1/3 … 3/3
    this.ubicacionLlamado = null;
    this.llamadoEn = null;
    this.derivadoEn = Date.now();
  }
  marcarAusente(){
    if (!this.llamado) throw new Error(`${this.codigo} no está siendo llamado`);
    this.estado = 'ausente'; this.finEn = Date.now();
  }
  finalizarAtencion(){
    if (!this.llamado) throw new Error(`${this.codigo} no está siendo atendido`);
    this.estado = 'finalizado'; this.finEn = Date.now();
  }
  toJSON(){ return {...this, tipo:this.tipo}; }
  /** Crea la instancia correcta a partir de los datos guardados. */
  static reconstruir(d){ return d.tipo === 'preferencial' ? new TurnoPreferencial(d) : new TurnoGeneral(d); }
}

/** Herencia: turno normal. */
class TurnoGeneral extends Turno {
  get tipo(){ return 'general'; }
  obtenerPesoPrioridad(){ return 1; }
}
/** Herencia: turno prioritario (adulto mayor, gestante, discapacidad). */
class TurnoPreferencial extends Turno {
  get tipo(){ return 'preferencial'; }
  obtenerPesoPrioridad(){ return 0; }
}

/** Guarda los datos (localStorage) y avisa a las demás pestañas (BroadcastChannel). */
class SincronizadorEstado {
  #claveStorage; #canal = null; #pendiente = false;
  constructor(claveStorage, alCambiar){
    this.#claveStorage = claveStorage;
    // Si llegan los dos avisos (canal y storage) del mismo cambio, se actualiza una sola vez
    const avisar = () => { if (this.#pendiente) return; this.#pendiente = true; setTimeout(() => { this.#pendiente = false; alCambiar(); }, 0); };
    if ('BroadcastChannel' in window){
      this.#canal = new BroadcastChannel(claveStorage);
      this.#canal.onmessage = avisar;
    }
    // Respaldo: el evento 'storage' también funciona al abrir el archivo directo (file://),
    // donde el navegador no entrega los mensajes del BroadcastChannel entre pestañas.
    window.addEventListener('storage', e => { if (e.key === claveStorage) avisar(); });
  }
  guardar(datos){
    try { localStorage.setItem(this.#claveStorage, JSON.stringify(datos)); } catch(e){}
    this.#canal?.postMessage({tipo:'cambio', en:Date.now()});
  }
  cargar(){
    try { return JSON.parse(localStorage.getItem(this.#claveStorage)); } catch(e){ return null; }
  }
}

/** Cerebro del sistema: filas de recepción, agendas médicas y consultorios. */
class GestorDigiturno {
  static max_llamados = 3;
  #turnos = []; #consecutivos = {}; #especialistas; #consultorios = {}; #seq = 0; #fecha = hoy(); #sync;

  constructor(sincronizador, especialistas){
    this.#sync = sincronizador;
    this.#especialistas = especialistas;
    this.recargar();
  }

  /* --- persistencia --- */
  recargar(){
    const d = this.#sync.cargar();
    if (d && d.fecha === hoy()){ // cada día la numeración arranca de cero
      this.#fecha = d.fecha; this.#seq = d.seq || 0;
      this.#consecutivos = d.consecutivos || {};
      this.#consultorios = d.consultorios || {};
      this.#turnos = (d.turnos || []).map(Turno.reconstruir);
    } else this.#vaciar();
  }
  #vaciar(){ this.#fecha = hoy(); this.#seq = 0; this.#consecutivos = {}; this.#consultorios = {}; this.#turnos = []; }
  #persistir(){
    this.#sync.guardar({fecha:this.#fecha, seq:this.#seq, consecutivos:this.#consecutivos, consultorios:this.#consultorios, turnos:this.#turnos});
  }
  /** Toda modificación lee lo último guardado, aplica el cambio y lo guarda (evita cruces entre pestañas). */
  #operar(fn){ this.recargar(); const r = fn(); this.#persistir(); return r; }
  #ordenar(lista){ return lista.sort((a,b) => a.obtenerPesoPrioridad() - b.obtenerPesoPrioridad() || a.creado - b.creado); }
  #buscar(id){ const t = this.#turnos.find(t => t.id === +id); if (!t) throw new Error('Ese turno ya no existe'); return t; }
  #nuevoTurno(paciente, documento, servicioId, tipo, creado = Date.now()){
    const s = servicio(servicioId); if (!s) throw new Error('Servicio no válido');
    const n = (this.#consecutivos[s.id] || 0) + 1;
    this.#consecutivos[s.id] = n;
    const datos = {id:++this.#seq, codigo:`${s.id}-${String(n).padStart(3,'0')}`, paciente, documento, servicio:s.id, creado};
    const t = tipo === 'preferencial' ? new TurnoPreferencial(datos) : new TurnoGeneral(datos);
    this.#turnos.push(t);
    return t;
  }

  /* --- consultas --- */
  get especialistas(){ return [...this.#especialistas]; }
  especialista(id){ return this.#especialistas.find(e => e.id === id) || null; }
  turno(id){ return this.#turnos.find(t => t.id === +id) || null; }
  colaRecepcion(){ return this.#ordenar(this.#turnos.filter(t => t.etapa === 'recepcion' && t.enEspera)); }
  posicionEnCola(id){ return this.colaRecepcion().findIndex(t => t.id === +id); }
  turnoEnVentanilla(n){
    return this.#turnos.find(t => t.etapa === 'recepcion' && t.llamado && t.ubicacionLlamado?.tipo === 'ventanilla' && t.ubicacionLlamado.numero === +n) || null;
  }
  obtenerAgendaMedico(idEsp){ return this.#ordenar(this.#turnos.filter(t => t.etapa === 'consultorio' && t.idEspecialista === idEsp && t.enEspera)); }
  turnoEnConsultorioDe(idEsp){ return this.#turnos.find(t => t.etapa === 'consultorio' && t.idEspecialista === idEsp && t.llamado) || null; }
  consultorioDe(idEsp){ const k = Object.keys(this.#consultorios).find(k => this.#consultorios[k] === idEsp); return k ? +k : null; }
  ocupanteConsultorio(n){ return this.especialista(this.#consultorios[n]); }
  llamadosRecientes(){ return this.#turnos.filter(t => t.llamadoEn).sort((a,b) => b.llamadoEn - a.llamadoEn); }
  estadisticas(idEsp = null){
    const ts = idEsp ? this.#turnos.filter(t => t.etapa === 'consultorio' && t.idEspecialista === idEsp) : this.#turnos;
    const conLlamado = this.#turnos.filter(t => t.primerLlamado);
    const prom = conLlamado.length ? conLlamado.reduce((s,t) => s + (t.primerLlamado - t.creado), 0) / conLlamado.length : 0;
    return {
      total: ts.length,
      espera: ts.filter(t => t.enEspera).length,
      atendidos: ts.filter(t => t.estado === 'finalizado').length,
      ausentes: ts.filter(t => t.estado === 'ausente').length,
      derivados: this.#turnos.filter(t => t.etapa === 'consultorio').length,
      prom: Math.round(prom / 60000)
    };
  }

  /* --- acciones --- */
  crearTurno(paciente, documento, servicioId, tipo){
    paciente = String(paciente || '').trim().replace(/\s+/g, ' ');
    documento = String(documento || '').replace(/\D/g, '');
    if (!paciente) throw new Error('Escriba el nombre del paciente');
    if (documento.length < 5 || documento.length > 15) throw new Error('Escriba un número de documento válido (solo números)');
    return this.#operar(() => this.#nuevoTurno(paciente, documento, servicioId, tipo));
  }
  llamarSiguienteRecepcion(ventanilla){
    return this.#operar(() => {
      const cur = this.turnoEnVentanilla(ventanilla);
      if (cur) throw new Error(`Termine el turno ${cur.codigo} antes de llamar otro`);
      const t = this.colaRecepcion()[0];
      if (!t) throw new Error('No hay turnos en espera');
      t.registrarLlamado({tipo:'ventanilla', numero:+ventanilla}, GestorDigiturno.max_llamados);
      return t;
    });
  }
  rellamarTurno(id){
    return this.#operar(() => {
      const t = this.#buscar(id);
      if (!t.llamado) throw new Error(`${t.codigo} ya no está siendo llamado`);
      t.registrarLlamado(t.ubicacionLlamado, GestorDigiturno.max_llamados);
      return t;
    });
  }
  marcarNoAsistio(id){
    return this.#operar(() => {
      const t = this.#buscar(id);
      if (t.intentosLlamado < GestorDigiturno.max_llamados)
        throw new Error(`Primero complete los ${GestorDigiturno.max_llamados} llamados (${t.intentosLlamado}/${GestorDigiturno.max_llamados})`);
      t.marcarAusente();
      return t;
    });
  }
  finalizarTurno(id){
    return this.#operar(() => { const t = this.#buscar(id); t.finalizarAtencion(); return t; });
  }
  derivarAConsultorio(id, idEsp){
    return this.#operar(() => {
      const t = this.#buscar(id), esp = this.especialista(idEsp);
      if (!esp) throw new Error('Médico no encontrado');
      if (servicio(t.servicio).soloRecepcion) throw new Error('Urgencias se usa solo para el registro administrativo en recepción');
      t.asignarAEspecialista(esp);
      return t;
    });
  }
  ocuparConsultorio(idEsp, numero){
    return this.#operar(() => {
      const esp = this.especialista(idEsp);
      if (!esp) throw new Error('Seleccione un médico');
      numero = +numero;
      if (!(numero >= 1 && numero <= CONSULTORIOS)) throw new Error('Seleccione un consultorio');
      const otro = this.#consultorios[numero];
      if (otro && otro !== idEsp) throw new Error(`El consultorio ${numero} ya está ocupado por ${this.especialista(otro)?.nombre || 'otro médico'}`);
      for (const k of Object.keys(this.#consultorios)) if (this.#consultorios[k] === idEsp) delete this.#consultorios[k];
      this.#consultorios[numero] = idEsp;
      return numero;
    });
  }
  liberarConsultorio(idEsp){
    return this.#operar(() => {
      for (const k of Object.keys(this.#consultorios)) if (this.#consultorios[k] === idEsp) delete this.#consultorios[k];
    });
  }
  llamarSiguienteConsultorio(idEsp){
    return this.#operar(() => {
      const num = this.consultorioDe(idEsp);
      if (!num) throw new Error('Primero ingrese a un consultorio');
      const cur = this.turnoEnConsultorioDe(idEsp);
      if (cur) throw new Error(`Termine el turno ${cur.codigo} antes de llamar otro`);
      const t = this.obtenerAgendaMedico(idEsp)[0];
      if (!t) throw new Error('No tiene pacientes en su agenda');
      t.registrarLlamado({tipo:'consultorio', numero:num}, GestorDigiturno.max_llamados);
      return t;
    });
  }
}

/** Sonido (timbre) y voz del televisor. */
class NotificadorMultimedia {
  #voz = null; #audio = null; #vistos = new Map();
  constructor(){
    if ('speechSynthesis' in window){ this.#elegirVoz(); speechSynthesis.onvoiceschanged = () => this.#elegirVoz(); }
  }
  #elegirVoz(){
    const vs = speechSynthesis.getVoices();
    this.#voz = ['es-CO','es-MX','es-US','es-419','es-ES'].map(l => vs.find(v => v.lang.replace('_','-') === l)).find(Boolean)
      || vs.find(v => v.lang.toLowerCase().startsWith('es')) || null;
  }
  get sonidoActivo(){ return ses.get('dt-sonido') !== '0'; }
  set sonidoActivo(v){ ses.set('dt-sonido', v ? '1' : '0'); }
  get necesitaGesto(){ return this.sonidoActivo && navigator.userActivation && !navigator.userActivation.hasBeenActive; }

  emitirTimbre(){
    try {
      this.#audio ||= new (window.AudioContext || window.webkitAudioContext)();
      const ac = this.#audio;
      if (ac.state === 'suspended') ac.resume();
      const t0 = ac.currentTime;
      [[880,0],[659,.3]].forEach(([f,d]) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(.0001, t0+d);
        g.gain.exponentialRampToValueAtTime(.28, t0+d+.02);
        g.gain.exponentialRampToValueAtTime(.0001, t0+d+.7);
        o.connect(g).connect(ac.destination); o.start(t0+d); o.stop(t0+d+.75);
      });
    } catch(e){}
  }
  hablar(texto){
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = this.#voz ? this.#voz.lang : 'es-CO'; if (this.#voz) u.voice = this.#voz; u.rate = .92;
    speechSynthesis.speak(u);
  }
  anunciarTurno(t, destino){
    if (!this.sonidoActivo) return;
    const [p, n] = t.codigo.split('-');
    this.emitirTimbre();
    setTimeout(() => this.hablar(`Turno ${p.split('').join(' ')}, ${n.split('').join(' ')}. ${t.paciente}. Por favor diríjase a ${destino.voz}`), 900);
  }
  /** Anuncia solo los llamados nuevos (o los rellamados) de los últimos 15 segundos. */
  revisarLlamados(turnos, destinoDe){
    const ahora = Date.now();
    [...turnos].sort((a,b) => a.llamadoEn - b.llamadoEn).forEach(t => {
      const k = `${t.id}:${t.etapa}`;
      if (t.intentosLlamado > (this.#vistos.get(k) || 0)){
        this.#vistos.set(k, t.intentosLlamado);
        if (ahora - t.llamadoEn < 15000) this.anunciarTurno(t, destinoDe(t));
      }
    });
  }
}

/** Conecta los botones de las pantallas con el gestor. */
class ControladorInterfaz {
  static RUTAS = [
    ['inicio','home','Inicio'], ['totem','ticket','Tótem'], ['recepcion','headset','Recepción'],
    ['consultorio','stethoscope','Consultorio'], ['tv','monitor','Pantalla TV'], ['todo','layout','Todo junto']
  ];
  #gestor; #notificador; #vistaActual = 'inicio'; #toastT; #modalT;

  constructor(gestor, notificador){
    this.#gestor = gestor;
    this.#notificador = notificador;
    document.getElementById('tabs').innerHTML = ControladorInterfaz.RUTAS
      .map(([r,i,t]) => `<a href="#${r}" data-r="${r}">${ic(i)}<span>${t}</span></a>`).join('');
    window.addEventListener('hashchange', () => this.#leerRuta());
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-act]');
      if (b && this.#acciones[b.dataset.act] && !b.disabled){ e.preventDefault(); this.#acciones[b.dataset.act](b.dataset); }
    });
    document.addEventListener('submit', e => e.preventDefault());
    document.addEventListener('input', e => { if (e.target.id === 'tt-documento') e.target.value = e.target.value.replace(/\D/g, ''); });
    document.getElementById('modal').addEventListener('click', e => { if (e.target.id === 'modal') this.cerrarModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') this.cerrarModal(); });
    // El primer toque en la página desbloquea el audio: ocultar el aviso
    const primero = () => { document.removeEventListener('pointerdown', primero); if (document.querySelector('.unlock')) setTimeout(() => this.render(), 0); };
    document.addEventListener('pointerdown', primero);
    this.#leerRuta();
    setInterval(() => this.#reloj(), 1000);
    setInterval(() => this.render(), 20000);
  }

  /** Llamado por el SincronizadorEstado cuando otra pestaña cambia algo. */
  alCambiarDatos(){ this.#gestor.recargar(); this.render(); }

  #leerRuta(){
    const r = location.hash.slice(1);
    this.#vistaActual = ControladorInterfaz.RUTAS.some(x => x[0] === r) ? r : 'inicio';
    document.body.dataset.view = this.#vistaActual;
    document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.r === this.#vistaActual));
    this.render();
  }

  /* --- helpers de UI --- */
  toast(msg){
    const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(this.#toastT); this.#toastT = setTimeout(() => el.classList.remove('show'), 2800);
  }
  modal(html){ clearTimeout(this.#modalT); const m = document.getElementById('modal'); m.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false; }
  cerrarModal(){ clearTimeout(this.#modalT); const m = document.getElementById('modal'); m.hidden = true; m.innerHTML = ''; }
  alerta(titulo, msg){
    this.modal(`<div class="alerta">${ic('alert')}<h3>${esc(titulo)}</h3><p class="muted">${esc(msg)}</p></div>
      <button class="btn primary block" data-act="cerrarModal">Entendido</button>`);
  }
  #intentar(fn){ try { return fn(); } catch(err){ this.toast(err.message); return null; } finally { this.render(); } }

  #destino(t){
    const u = t.ubicacionLlamado;
    if (u?.tipo === 'consultorio'){
      const m = this.#gestor.especialista(t.idEspecialista);
      return {tipo:'consultorio', texto:`Consultorio ${u.numero}`, corto:`Cons. ${u.numero}`, voz:`el consultorio ${u.numero}`, detalle: m ? `${m.nombre} · ${m.especialidad}` : 'Consultorio médico'};
    }
    return {tipo:'ventanilla', texto:`Ventanilla ${u?.numero ?? '—'}`, corto:`Vent. ${u?.numero ?? '—'}`, voz:`la ventanilla ${u?.numero ?? ''} de recepción`, detalle:'Recepción'};
  }
  #chipTipo(t, corto = false){ return t.tipo === 'preferencial' ? `<span class="chip pref">${ic('star')} ${corto ? 'Pref.' : 'Preferencial'}</span>` : ''; }
  #doc(t){ return t.documento ? `<small class="doc">Doc. ${esc(t.documento)}</small>` : ''; }
  #chipServicio(t){ const s = servicio(t.servicio); return `<span class="chip" style="color:${s.color}">${esc(s.nombre)}</span>`; }

  /* --- render general --- */
  render(){
    const campos = this.#guardarCampos();
    document.getElementById('v-inicio').innerHTML = this.#vInicio();
    document.getElementById('totem').innerHTML = this.#vTotem();
    document.getElementById('recepcion').innerHTML = this.#vRecepcion();
    document.getElementById('consultorio').innerHTML = this.#vConsultorio();
    document.getElementById('tv').innerHTML = this.#vTV();
    this.#restaurarCampos(campos);
    this.#reloj();
    if (this.#vistaActual === 'tv' || this.#vistaActual === 'todo')
      this.#notificador.revisarLlamados(this.#gestor.llamadosRecientes(), t => this.#destino(t));
  }
  // Conserva lo que el usuario está escribiendo/eligiendo cuando la vista se redibuja
  #guardarCampos(){
    const a = document.activeElement;
    let sel = null; try { if (a && a.tagName === 'INPUT' && a.type === 'text') sel = [a.selectionStart, a.selectionEnd]; } catch(e){}
    return {
      vals: [...document.querySelectorAll('[data-keep]')].map(el => [el.id, el.type === 'radio' ? el.checked : el.value]),
      foco: a?.id || null, sel
    };
  }
  #restaurarCampos({vals, foco, sel}){
    vals.forEach(([id, v]) => {
      const el = document.getElementById(id); if (!el) return;
      if (el.type === 'radio') el.checked = v;
      else if (el.tagName !== 'SELECT' || [...el.options].some(o => o.value === v)) el.value = v;
    });
    const f = foco && document.getElementById(foco);
    if (f && f !== document.activeElement){ f.focus(); if (sel) try { f.setSelectionRange(...sel); } catch(e){} }
  }
  #reloj(){
    const d = new Date();
    document.querySelectorAll('.js-hora').forEach(el => el.textContent = d.toLocaleTimeString('es-CO', {hour:'2-digit', minute:'2-digit', second:'2-digit'}));
    document.querySelectorAll('.js-fecha').forEach(el => el.textContent = d.toLocaleDateString('es-CO', {weekday:'long', day:'numeric', month:'long'}));
  }

  /* --- vistas --- */
  #vInicio(){
    const s = this.#gestor.estadisticas();
    return `
    <div class="hero">
      <div>
        <h1>Gestión de turnos para la Clínica Boyacá</h1>
        <p>El paciente saca su turno en el tótem, recepción lo llama y lo envía a la agenda de su médico, el médico lo llama desde su consultorio y la pantalla de la sala lo anuncia por voz.</p>
        <div class="acts">
          <a class="btn lg" href="#todo" style="color:var(--blue)">${ic('layout')} Ver todo junto</a>
        </div>
      </div>
      <div class="hero-stats">
        <div><b>${s.total}</b><span>Turnos de hoy</span></div>
        <div><b>${s.espera}</b><span>En espera</span></div>
        <div><b>${s.atendidos}</b><span>Atendidos</span></div>
        <div><b>${s.prom} min</b><span>Espera promedio</span></div>
      </div>
    </div>
    <div class="steps">
      <a class="card step" href="#totem"><div class="n">${ic('ticket')}</div><h3>1. Tótem</h3><p>El paciente escribe su nombre y su número de documento, elige general o preferencial y el servicio. Recibe su código (EXT-001…).</p></a>
      <a class="card step" href="#recepcion"><div class="n">${ic('headset')}</div><h3>2. Recepción</h3><p>La ventanilla llama por prioridad, verifica datos y finaliza el trámite o envía al paciente a la agenda de su médico.</p></a>
      <a class="card step" href="#consultorio"><div class="n">${ic('stethoscope')}</div><h3>3. Consultorio</h3><p>Cada médico elige su nombre y consultorio y ve solo sus propios pacientes. Hasta 3 llamados antes de marcar “No asistió”.</p></a>
      <a class="card step" href="#tv"><div class="n">${ic('monitor')}</div><h3>4. Pantalla TV</h3><p>Anuncia con timbre y voz el código, el nombre y si debe ir a una ventanilla o a un consultorio.</p></a>
    </div>
    <div class="card tips">
      ${ic('info')}
      <div>
        <b>Cómo probarlo</b>
        <ul>
          <li>Abra la <a href="#tv" target="_blank">Pantalla TV</a>, la <a href="#recepcion" target="_blank">Recepción</a> y el <a href="#consultorio" target="_blank">Consultorio</a> en pestañas distintas: se comunican al instante (BroadcastChannel).</li>
          <li>Abra dos pestañas de Consultorio con dos médicos de Consulta Externa: cada uno ve solo su agenda, y no pueden usar el mismo consultorio.</li>
          <li>Toque la pantalla TV una vez para que el navegador permita el sonido y la voz.</li>
          <li>Los datos se guardan solo en este navegador (localStorage) y se reinician cada día.</li>
        </ul>
      </div>
    </div>`;
  }

  #vTotem(){
    const cola = this.#gestor.colaRecepcion();
    return `
    <div class="totem-head">
      <h2>Bienvenido</h2>
      <p>Escriba sus datos, elija el tipo de atención y toque el servicio</p>
    </div>
    <form class="card totem-form" autocomplete="off">
      <div class="fld-row">
        <label class="fld"><span>Nombre completo</span>
          <input type="text" id="tt-paciente" data-keep maxlength="60" autocomplete="off" placeholder="Ej: María López"></label>
        <label class="fld"><span>Número de documento</span>
          <input type="text" id="tt-documento" data-keep maxlength="15" inputmode="numeric" autocomplete="off" placeholder="Ej: 1049123456"></label>
      </div>
      <div class="tipo-sel" role="radiogroup" aria-label="Tipo de atención">
        <label><input type="radio" name="tt-tipo" id="tt-general" value="general" data-keep checked>
          <span>${ic('user')}<b>General</b><small>Por orden de llegada</small></span></label>
        <label><input type="radio" name="tt-tipo" id="tt-pref" value="preferencial" data-keep>
          <span>${ic('star')}<b>Preferencial</b><small>Adulto mayor, gestante o discapacidad</small></span></label>
      </div>
    </form>
    <div class="areas">
      ${SERVICIOS.map(s => {
        const n = cola.filter(t => t.servicio === s.id).length;
        return `<button class="area" style="--c:${s.color}" data-act="totemServicio" data-id="${s.id}">
          <div class="ico">${ic(s.icono)}</div>
          <b>${s.nombre}</b><em>${s.id}</em>
          <small>${n === 0 ? 'Sin espera' : n === 1 ? '1 persona en espera' : n + ' personas en espera'}</small>
        </button>`;
      }).join('')}
    </div>`;
  }

  /** Tarjeta del turno en curso, compartida por Recepción y Consultorio. */
  #tarjetaActual(cur, enRecepcion){
    const max = GestorDigiturno.max_llamados, lleno = cur.intentosLlamado >= max;
    const urg = servicio(cur.servicio).soloRecepcion;
    const chips = `<span class="chip ${lleno ? 'warn' : 'blue'}">${ic('megaphone')} Llamado ${cur.intentosLlamado}/${max}</span>
      ${this.#chipTipo(cur)} ${this.#chipServicio(cur)}
      <span class="chip">${ic('clock')} Llegó ${hora(cur.creado)}</span>`;
    const acts = `
      <button class="btn" data-act="rellamar" data-id="${cur.id}" ${lleno ? 'disabled title="Ya se completaron los 3 llamados"' : ''}>${ic('repeat')} Rellamar (${cur.intentosLlamado}/${max})</button>
      <button class="btn danger" data-act="noAsistio" data-id="${cur.id}" ${lleno ? '' : `disabled title="Disponible al completar ${max} llamados"`}>${ic('x')} No asistió</button>
      ${enRecepcion
        ? `<button class="btn primary lg wide" data-act="agendaModal" data-id="${cur.id}" ${urg ? 'disabled' : ''}>${ic('calendar')} Enviar a agenda médica</button>
           <button class="btn ok wide" data-act="finalizar" data-id="${cur.id}">${ic('check')} Finalizar trámite en recepción</button>
           ${urg ? '<p class="nota wide">Urgencias: solo registro administrativo en recepción.</p>' : ''}`
        : `<button class="btn ok lg wide" data-act="finalizar" data-id="${cur.id}">${ic('check')} Finalizar atención</button>`}`;
    return `<div class="lbl">Turno actual</div><div class="big num">${cur.codigo}</div>
      <div class="pac">${esc(cur.paciente)}${this.#doc(cur)}</div>
      <div class="meta">${chips}</div>
      ${lleno ? `<p class="nota">Se completaron los ${max} llamados. Si el paciente no se acerca, márquelo como “No asistió”.</p>` : ''}
      <div class="acts">${acts}</div>`;
  }
  #listaTurnos(lista, vacio){
    return lista.length ? `<ol>${lista.map((t,i) => `<li class="${i === 0 ? 'next' : ''}">
        <span class="n num">${t.codigo}</span>
        <span class="p">${esc(t.paciente)}</span>
        ${this.#chipTipo(t, true)}
        <span class="w">${ic('clock')} ${hace(t.derivadoEn || t.creado)}</span></li>`).join('')}</ol>`
      : `<div class="empty" style="text-align:center">${ic('check')}<div>${vacio}</div></div>`;
  }

  #sesionVentanilla(){ const n = +ses.get('dt-ventanilla'); return n >= 1 && n <= VENTANILLAS ? n : null; }
  #vRecepcion(){
    const g = this.#gestor, v = this.#sesionVentanilla();
    if (!v){
      return `
      <div class="card login">
        <h2 class="title">Ingreso de recepción</h2>
        <p class="muted">En el sistema real cada recepcionista entra con su usuario. Para la demo, elija su ventanilla.</p>
        <div class="vent-list">
          ${Array.from({length:VENTANILLAS}, (_,i) => i+1).map(n => {
            const cur = g.turnoEnVentanilla(n);
            return `<button class="vent" data-act="recEntrar" data-n="${n}"><b>Ventanilla ${n}</b><small>${cur ? 'Atendiendo ' + cur.codigo : 'Disponible'}</small></button>`;
          }).join('')}
        </div>
      </div>`;
    }
    const cur = g.turnoEnVentanilla(v), cola = g.colaRecepcion(), st = g.estadisticas();
    const actual = cur ? this.#tarjetaActual(cur, true)
      : `<div class="empty">${ic('users')}<div>Sin turno en curso</div></div>
         <button class="btn primary lg block" data-act="llamarRecepcion" ${cola.length ? '' : 'disabled'}>${ic('megaphone')} ${cola.length ? 'Llamar siguiente · ' + cola[0].codigo : 'No hay turnos en espera'}</button>`;
    return `
    <div class="rec-top">
      <div class="rec-who" style="--c:var(--blue)">
        <div class="ico">${ic('headset')}</div>
        <div><b>Recepción · Ventanilla ${v}</b><span class="muted" style="font-size:13px">Usuario demo</span></div>
      </div>
      <button class="btn" data-act="recSalir">${ic('logout')} Cambiar ventanilla</button>
    </div>
    <div class="rec-grid">
      <div>
        <div class="card actual" style="--c:${cur ? servicio(cur.servicio).color : 'var(--blue)'}">${actual}</div>
        <div class="stats">
          <div class="card stat"><b>${cola.length}</b><span>En fila</span></div>
          <div class="card stat"><b>${st.derivados}</b><span>Enviados a médicos</span></div>
          <div class="card stat"><b>${st.prom}′</b><span>Espera prom.</span></div>
        </div>
      </div>
      <div class="card cola">
        <h3>Fila de recepción <span class="chip">${cola.length}</span></h3>
        ${this.#listaTurnos(cola, 'Nadie en espera. Saque turnos desde el Tótem.')}
      </div>
    </div>`;
  }

  #sesionMedico(){
    const id = ses.get('dt-medico'), m = id && this.#gestor.especialista(id);
    const num = m && this.#gestor.consultorioDe(id);
    return num ? {medico:m, consultorio:num} : null;
  }
  #vConsultorio(){
    const g = this.#gestor, s = this.#sesionMedico();
    if (!s){
      return `
      <div class="card login">
        <h2 class="title">Ingreso al consultorio</h2>
        <p class="muted">Seleccione su nombre y el consultorio donde atiende hoy. Solo verá y podrá llamar a sus propios pacientes.</p>
        <label class="fld"><span>Médico</span>
          <select id="med-sel" data-keep>${g.especialistas.map(m => `<option value="${m.id}">${esc(m.nombre)} — ${esc(m.especialidad)}</option>`).join('')}</select></label>
        <label class="fld"><span>Consultorio</span>
          <select id="cons-sel" data-keep>${Array.from({length:CONSULTORIOS}, (_,i) => i+1).map(n => {
            const o = g.ocupanteConsultorio(n);
            return `<option value="${n}">Consultorio ${n}${o ? ' · ocupado por ' + esc(o.nombre) : ''}</option>`;
          }).join('')}</select></label>
        <button class="btn primary lg block" data-act="medEntrar">${ic('door')} Ingresar al consultorio</button>
        <div class="cons-grid">
          ${Array.from({length:CONSULTORIOS}, (_,i) => i+1).map(n => {
            const o = g.ocupanteConsultorio(n);
            return `<div class="cons ${o ? 'ocup' : ''}"><b>${n}</b><small>${o ? esc(o.nombre) : 'Libre'}</small></div>`;
          }).join('')}
        </div>
      </div>`;
    }
    const {medico:m, consultorio:num} = s;
    const cur = g.turnoEnConsultorioDe(m.id), agenda = g.obtenerAgendaMedico(m.id), st = g.estadisticas(m.id);
    const sv = servicio(m.servicio);
    const actual = cur ? this.#tarjetaActual(cur, false)
      : `<div class="empty">${ic('users')}<div>Sin paciente en consulta</div></div>
         <button class="btn primary lg block" data-act="llamarConsultorio" ${agenda.length ? '' : 'disabled'}>${ic('megaphone')} ${agenda.length ? 'Llamar siguiente · ' + agenda[0].codigo : 'Agenda vacía'}</button>`;
    return `
    <div class="rec-top">
      <div class="rec-who" style="--c:${sv.color}">
        <div class="ico">${ic('stethoscope')}</div>
        <div><b>${esc(m.nombre)} · Consultorio ${num}</b><span class="muted" style="font-size:13px">${esc(m.especialidad)} (${sv.id})</span></div>
      </div>
      <button class="btn" data-act="medSalir">${ic('logout')} Salir y liberar consultorio</button>
    </div>
    <div class="rec-grid">
      <div>
        <div class="card actual" style="--c:${sv.color}">${actual}</div>
        <div class="stats">
          <div class="card stat"><b>${agenda.length}</b><span>En mi agenda</span></div>
          <div class="card stat"><b>${st.atendidos}</b><span>Atendidos</span></div>
          <div class="card stat"><b>${st.ausentes}</b><span>No asistieron</span></div>
        </div>
      </div>
      <div class="card cola">
        <h3>Mi agenda <span class="chip">${agenda.length}</span></h3>
        ${this.#listaTurnos(agenda, 'No tiene pacientes agendados. Recepción se los envía con “Enviar a agenda médica”.')}
      </div>
    </div>`;
  }

  #vTV(){
    const ls = this.#gestor.llamadosRecientes(), n = this.#notificador;
    const top = ls.find(t => t.llamado) || ls[0];
    let main;
    if (top){
      const d = this.#destino(top);
      main = `<div class="tv-main ${Date.now() - top.llamadoEn < 4000 ? 'nuevo' : ''}" style="--c:${servicio(top.servicio).color}">
        <div class="lbl">Turno</div>
        <div class="big num">${top.codigo}</div>
        <div class="pac">${esc(top.paciente)}</div>
        <div class="dest ${d.tipo}">${ic(d.tipo === 'consultorio' ? 'stethoscope' : 'headset')} ${d.texto}</div>
        <div class="area-n">${esc(d.detalle)}${top.llamado ? '' : ' · atendido'}</div>
      </div>`;
    } else main = `<div class="tv-main vacio" style="--c:var(--blue)">${ic('monitor')}<div class="lbl">Esperando llamados…</div></div>`;
    const resto = ls.filter(t => t !== top).slice(0, 6);
    return `
    <div class="tv-box">
      <div class="tv-top">
        <div class="brand"><img src="logo.png" alt="" onerror="this.remove()"><div><strong>Clínica Boyacá</strong><span>Sala de espera</span></div></div>
        <div class="tv-tools">
          <button class="${n.sonidoActivo ? 'on' : ''}" data-act="sonido" title="Sonido y voz" aria-label="Sonido y voz">${ic(n.sonidoActivo ? 'volume' : 'mute')}</button>
          <button class="hide-sm" data-act="pantallaCompleta" title="Pantalla completa" aria-label="Pantalla completa">${ic('expand')}</button>
        </div>
        <div class="tv-clock"><b class="js-hora num"></b><span class="js-fecha"></span></div>
      </div>
      ${n.necesitaGesto ? `<button class="unlock" data-act="desbloquear">${ic('volume')} Toque aquí para activar el sonido y la voz</button>` : ''}
      <div class="tv-body">
        ${main}
        <div class="tv-side">
          <h3>Últimos llamados</h3>
          ${resto.length ? resto.map(t => { const d = this.#destino(t); return `<div class="tv-row" style="--c:${servicio(t.servicio).color}">
              <b>${t.codigo}</b><span>${esc(t.paciente)}</span><em class="${d.tipo}">${d.corto}</em></div>`; }).join('')
            : '<span style="color:rgba(255,255,255,.5);font-size:14px">Aún no hay más llamados.</span>'}
        </div>
      </div>
      <div class="tv-ticker"><div>Por favor esté atento al llamado de su turno · Si lo llaman a una ventanilla acérquese a recepción; si lo llaman a un consultorio diríjase al número indicado · Los turnos preferenciales (adultos mayores, gestantes y personas con discapacidad) se atienden primero · Gracias por su paciencia</div></div>
    </div>`;
  }

  #mostrarTicket(t){
    const s = servicio(t.servicio), antes = this.#gestor.posicionEnCola(t.id);
    this.modal(`
      <div class="ticket" style="--c:${s.color}">
        <img src="logo.png" alt="" onerror="this.remove()">
        <div class="lbl">Su turno</div>
        <div class="big num">${t.codigo}</div>
        <div class="pac">${esc(t.paciente)}${this.#doc(t)}</div>
        <div><b>${s.nombre}</b>${t.tipo === 'preferencial' ? ' · <span class="chip pref">Preferencial</span>' : ''}</div>
        <div class="det">${new Date(t.creado).toLocaleDateString('es-CO', {day:'numeric', month:'long', year:'numeric'})} · ${hora(t.creado)}</div>
        <div class="wait">${antes <= 0 ? 'Usted es el siguiente' : antes === 1 ? '1 persona antes de usted' : antes + ' personas antes de usted'}</div>
      </div>
      <div class="row">
        <button class="btn" data-act="imprimir" data-id="${t.id}">${ic('printer')} Imprimir</button>
        <button class="btn primary" data-act="cerrarModal">${ic('check')} Listo</button>
      </div>
      <div class="bar"><i></i></div>`);
    this.#modalT = setTimeout(() => this.cerrarModal(), 12000);
  }

  /* --- acciones de los botones --- */
  #acciones = {
    cerrarModal: () => this.cerrarModal(),

    totemServicio: d => {
      const inp = document.getElementById('tt-paciente'), doc = document.getElementById('tt-documento');
      const tipo = document.getElementById('tt-pref')?.checked ? 'preferencial' : 'general';
      if (!inp.value.trim()){ this.toast('Escriba su nombre completo'); inp.focus(); return; }
      const nDoc = doc.value.replace(/\D/g, '');
      if (nDoc.length < 5 || nDoc.length > 15){ this.toast('Escriba su número de documento (solo números)'); doc.focus(); return; }
      const nombre = inp.value;
      inp.value = ''; doc.value = ''; document.getElementById('tt-general').checked = true; document.activeElement?.blur();
      const t = this.#intentar(() => this.#gestor.crearTurno(nombre, nDoc, d.id, tipo));
      if (t) this.#mostrarTicket(t);
    },
    imprimir: d => {
      const t = this.#gestor.turno(d.id); if (!t) return; const s = servicio(t.servicio);
      document.getElementById('ticket-print').innerHTML = `<img src="logo.png" alt=""><p><b>Sociedad Clínica Boyacá</b></p><p>Su turno</p>
        <div class="big">${t.codigo}</div><p>${esc(t.paciente)}</p>${t.documento ? `<p>Doc. ${esc(t.documento)}</p>` : ''}<p><b>${s.nombre}</b>${t.tipo === 'preferencial' ? ' · Preferencial' : ''}</p>
        <p>${new Date(t.creado).toLocaleString('es-CO')}</p><p>Esté atento a la pantalla</p>`;
      clearTimeout(this.#modalT);
      window.print();
    },

    recEntrar: d => { ses.set('dt-ventanilla', d.n); this.render(); this.toast(`Ingresó a la ventanilla ${d.n}`); },
    recSalir: () => { ses.set('dt-ventanilla', null); this.render(); },
    llamarRecepcion: () => {
      const t = this.#intentar(() => this.#gestor.llamarSiguienteRecepcion(this.#sesionVentanilla()));
      if (t) this.toast(`Llamando ${t.codigo} (1/${GestorDigiturno.max_llamados})`);
    },
    agendaModal: d => {
      const t = this.#gestor.turno(d.id); if (!t) return;
      const meds = this.#gestor.especialistas.sort((a,b) => (b.servicio === t.servicio) - (a.servicio === t.servicio));
      this.modal(`
        <h3>Enviar ${t.codigo} a agenda médica</h3>
        <p class="muted">${esc(t.paciente)}${t.documento ? ' · Doc. ' + esc(t.documento) : ''} · ${servicio(t.servicio).nombre}. Elija el médico que lo atenderá.</p>
        <div class="opts">
          ${meds.map(m => {
            const num = this.#gestor.consultorioDe(m.id), n = this.#gestor.obtenerAgendaMedico(m.id).length;
            return `<button class="opt" data-act="derivar" data-id="${t.id}" data-esp="${m.id}">
              <span class="ico" style="color:${servicio(m.servicio).color}">${ic('stethoscope')}</span>
              <span><b>${esc(m.nombre)}</b><small>${esc(m.especialidad)} · ${num ? 'Consultorio ' + num : 'Aún sin consultorio'} · ${n} en agenda</small></span>
              ${m.servicio === t.servicio ? '<span class="chip ok" style="margin-left:auto">Recomendado</span>' : ''}</button>`;
          }).join('')}
        </div>
        <button class="btn block" data-act="cerrarModal">Cancelar</button>`);
    },
    derivar: d => {
      this.cerrarModal();
      const t = this.#intentar(() => this.#gestor.derivarAConsultorio(d.id, d.esp));
      if (t) this.toast(`${t.codigo} enviado a la agenda de ${this.#gestor.especialista(d.esp).nombre}`);
    },

    medEntrar: () => {
      const id = document.getElementById('med-sel').value, num = document.getElementById('cons-sel').value;
      try {
        this.#gestor.ocuparConsultorio(id, num);
        ses.set('dt-medico', id);
        this.toast(`${this.#gestor.especialista(id).nombre} ingresó al consultorio ${num}`);
        this.render();
      } catch(err){ this.render(); this.alerta('Consultorio no disponible', err.message); }
    },
    medSalir: () => {
      const id = ses.get('dt-medico');
      if (id) this.#gestor.liberarConsultorio(id);
      ses.set('dt-medico', null); this.render();
    },
    llamarConsultorio: () => {
      const s = this.#sesionMedico(); if (!s) return this.render();
      const t = this.#intentar(() => this.#gestor.llamarSiguienteConsultorio(s.medico.id));
      if (t) this.toast(`Llamando ${t.codigo} al consultorio ${s.consultorio}`);
    },

    rellamar: d => {
      const t = this.#intentar(() => this.#gestor.rellamarTurno(d.id));
      if (t) this.toast(`Rellamando ${t.codigo} (${t.intentosLlamado}/${GestorDigiturno.max_llamados})`);
    },
    noAsistio: d => {
      const t = this.#intentar(() => this.#gestor.marcarNoAsistio(d.id));
      if (t) this.toast(`${t.codigo} marcado como “No asistió”`);
    },
    finalizar: d => {
      const t = this.#intentar(() => this.#gestor.finalizarTurno(d.id));
      if (t) this.toast(`${t.codigo} finalizado`);
    },

    sonido: () => {
      this.#notificador.sonidoActivo = !this.#notificador.sonidoActivo; this.render();
      if (this.#notificador.sonidoActivo){ this.#notificador.emitirTimbre(); setTimeout(() => this.#notificador.hablar('Sonido activado'), 700); }
    },
    desbloquear: () => { this.#notificador.emitirTimbre(); setTimeout(() => this.#notificador.hablar('Sonido activado'), 700); this.render(); },
    pantallaCompleta: () => {
      const el = document.getElementById('v-tv');
      if (document.fullscreenElement) document.exitFullscreen();
      else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    }
  };
}

/* =====================================================================
   Arranque
   ===================================================================== */
const ESPECIALISTAS = [
  new Especialista('M01', 'Dra. Laura Gómez',    'Medicina general',  'EXT'),
  new Especialista('M02', 'Dr. Andrés Pérez',    'Medicina general',  'EXT'),
  new Especialista('M03', 'Dr. Carlos Rojas',    'Cardiología',       'ESP'),
  new Especialista('M04', 'Dra. Marcela Suárez', 'Radiología',        'RAD'),
  new Especialista('M05', 'Dr. Felipe Castro',   'Bacteriología',     'LAB'),
  new Especialista('M06', 'Dra. Natalia Vargas', 'Fisioterapia',      'TER'),
];
let controlador = null;
const sincronizador = new SincronizadorEstado('digiturno-demo-v2', () => controlador?.alCambiarDatos());
const gestor = new GestorDigiturno(sincronizador, ESPECIALISTAS);
controlador = new ControladorInterfaz(gestor, new NotificadorMultimedia());
