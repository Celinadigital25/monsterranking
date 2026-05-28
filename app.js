const MONSTERS = [
  {
    id: 1,
    nombre: 'Mango Loco',
    sabor: 'Mango / Tropical',
    descripcion: 'Una explosión tropical con sabor a mango bien marcado. Dulce pero no empalagosa, perfecta para el verano.',
    imagen: 'img/mango-loco.png',
    color: '#FF9500'
  },
  {
    id: 2,
    nombre: 'Pipeline Punch',
    sabor: 'Frutas tropicales / Punch',
    descripcion: 'Mezcla de frutas tropicales con un finish bien equilibrado. Color rosado intenso y sabor suave.',
    imagen: 'img/pipeline-punch.png',
    color: '#FF2D78'
  },
  {
    id: 3,
    nombre: 'Ultra Watermelon',
    sabor: 'Sandía / Sin azúcar',
    descripcion: 'De la línea Ultra, sabor a sandía refrescante y liviana. Ideal para los que no quieren algo tan dulce.',
    imagen: 'img/ultra-watermelon.png',
    color: '#00E5A0'
  },
  {
    id: 4,
    nombre: 'Peachy Keen',
    sabor: 'Durazno',
    descripcion: 'Sabor a durazno bastante marcado, puede sentirse algo artificial. Para fans del durazno.',
    imagen: 'img/peachy-keen.png',
    color: '#FFB347'
  },
  {
    id: 5,
    nombre: 'Guaraná',
    sabor: 'Guaraná',
    descripcion: 'Sabor particular al guaraná brasileño. Diferente a todo, no es para cualquiera pero tiene su público.',
    imagen: 'img/guarana.png',
    color: '#AAFF00'
  },
  {
    id: 6,
    nombre: 'Zero Ultra',
    sabor: 'Cítrico / Sin azúcar',
    descripcion: 'La clásica blanca sin azúcar. Sabor cítrico liviano, perfecta para tomar de a litro sin culpa.',
    imagen: 'img/zero-ultra.png',
    color: '#00CFFF'
  },
  {
    id: 7,
    nombre: 'The Doctor',
    sabor: 'Frutas / Especiado',
    descripcion: 'Sabor complejo y muy particular. Inspirada en el piloto de MotoGP Valentino Rossi. Divide opiniones.',
    imagen: 'img/the-doctor.png',
    color: '#9B59B6'
  },
  {
    id: 8,
    nombre: 'Energy Original',
    sabor: 'Clásico / Original',
    descripcion: 'La verde de siempre. La que arrancó todo. Sabor inconfundible, energía garantizada.',
    imagen: 'img/energy-original.png',
    color: '#00FF41'
  }
];

const COLECCIONABLES = [
  {
    id: 1,
    nombre: 'Bad Apple',
    edicion: 'Monster Juiced — Edición especial',
    descripcion: 'Diseño oscuro con una mujer sosteniendo una manzana roja, estética gótica y misteriosa. Una de las latas con mejor arte de toda la línea Juiced. Muy buscada por su packaging único.',
    imagen: 'img/colec-bad-apple.png',
    anio: '2022',
    rareza: '⭐⭐⭐⭐⭐'
  },
  {
    id: 2,
    nombre: 'Lewis Hamilton',
    edicion: 'Edición especial F1',
    descripcion: 'Lanzada en colaboración con Lewis Hamilton. Diseño azul eléctrico con detalles del casco del piloto y la estética de su era en Mercedes. Muy buscada por fans del automovilismo.',
    imagen: 'img/colec-hamilton.jpg',
    anio: '2023',
    rareza: '⭐⭐⭐⭐⭐'
  },
  {
    id: 3,
    nombre: 'Pacific Punch',
    edicion: 'Línea Punch — Diseño náutico',
    descripcion: 'Lata color crema con ilustraciones de estilo tatuaje marino: anclas, pulpos y sirenas. Una de las estéticas más originales de Monster. El diseño rompe con la oscuridad habitual de la marca.',
    imagen: 'img/colec-pacific-punch.png',
    anio: '2022',
    rareza: '⭐⭐⭐⭐'
  },
  {
    id: 4,
    nombre: 'Ultra Gold',
    edicion: 'Línea Ultra — Edición limitada',
    descripcion: 'La lata dorada de Monster. Diseño premium con textura azteca y detalles geométricos en relieve. Sabor a ananá con un packaging que parece de lujo. Muy difícil de conseguir fuera de EE.UU.',
    imagen: 'img/colec-ultra-gold.png',
    anio: '2023',
    rareza: '⭐⭐⭐⭐'
  },
  {
    id: 5,
    nombre: 'Viking Berry',
    edicion: 'Monster Juice — Edición nórdica',
    descripcion: 'Ilustración épica con temática vikinga, escudos y guerreros. Colores pastel sobre blanco que contrasta con el estilo habitual de Monster. Una de las más originales y difíciles de encontrar.',
    imagen: 'img/colec-viking-berry.png',
    anio: '2023',
    rareza: '⭐⭐⭐⭐⭐'
  }
];

const app = Vue.createApp({
  data() {
    const votosGuardados = localStorage.getItem('mr_mis_votos');
    const yaVote         = localStorage.getItem('mr_ya_vote') === 'true';
    const votosGlobales  = localStorage.getItem('mr_votos_globales');

    const formRespuestas = {};
    MONSTERS.forEach(m => {
      formRespuestas[m.id] = {
        puntaje:  '',
        cuando:   '',
        repetir:  null,
        disenio:  null
      };
    });

    return {
      monsters:       MONSTERS,
      coleccionables: COLECCIONABLES,

      misVotos:      votosGuardados ? JSON.parse(votosGuardados) : null,
      yaVote:        yaVote,
      votosGlobales: votosGlobales  ? JSON.parse(votosGlobales)  : {},

      formNombre:      '',
      formRespuestas:  formRespuestas,

      errores:            [],
      mostrarPodioPropio: false,
    };
  },

  methods: {
    guardarVotos() {
      this.errores = [];

      if (!this.formNombre.trim())
        this.errores.push('Ponele tu nombre al ranking, ¡no seas anónimo/a!');

      // Validar cada Monster
      MONSTERS.forEach(m => {
        const r = this.formRespuestas[m.id];
        const puntaje = Number(r.puntaje);

        if (r.puntaje === '' || r.puntaje === null)
          this.errores.push(`${m.nombre}: falta el puntaje.`);
        else if (puntaje < 1 || puntaje > 10)
          this.errores.push(`${m.nombre}: el puntaje tiene que estar entre 1 y 10.`);

        if (!r.cuando)
          this.errores.push(`${m.nombre}: ¿cuándo la probaste?`);

        if (r.repetir === null)
          this.errores.push(`${m.nombre}: ¿la volverías a comprar?`);

        if (r.disenio === null)
          this.errores.push(`${m.nombre}: ¿te gustó el diseño?`);
      });

      if (this.errores.length > 0) return;

      const votos = {};
      MONSTERS.forEach(m => {
        votos[m.id] = {
          puntaje: Number(this.formRespuestas[m.id].puntaje),
          cuando:  this.formRespuestas[m.id].cuando,
          repetir: this.formRespuestas[m.id].repetir,
          disenio: this.formRespuestas[m.id].disenio
        };
      });

      const datosUsuario = { nombre: this.formNombre.trim(), votos };

      localStorage.setItem('mr_mis_votos', JSON.stringify(datosUsuario));
      localStorage.setItem('mr_ya_vote',   'true');
      this.misVotos = datosUsuario;
      this.yaVote   = true;

      // Acumular al global
      const globales = JSON.parse(JSON.stringify(this.votosGlobales));
      MONSTERS.forEach(m => {
        if (!globales[m.id]) globales[m.id] = { suma: 0, conteo: 0 };
        globales[m.id].suma   += votos[m.id].puntaje;
        globales[m.id].conteo += 1;
      });
      localStorage.setItem('mr_votos_globales', JSON.stringify(globales));
      this.votosGlobales = globales;

      this.mostrarPodioPropio = true;

      setTimeout(() => {
        const el = document.getElementById('seccion-mi-podio');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    },

    filtroNombre(texto) {
      return texto ? texto.toUpperCase() : '';
    },

    filtroCuando(valor) {
      const map = {
        'poco':        '🕐 Hace poco',
        'mucho':       '📅 Hace mucho',
        'no_recuerdo': '🤷 No me acuerdo'
      };
      return map[valor] || valor;
    },

    filtroEtiqueta(puntaje) {
      if (puntaje >= 8) return '🔥 ¡Esta es good!';
      if (puntaje >= 5) return '😐 Medio pelo';
      return '💀 Feucha';
    },

    filtroEmoji(puntaje) {
      const emojis = ['','😩','😣','😕','😑','🙂','😊','😄','🤩','🔥','💥'];
      return emojis[Math.round(puntaje)] || '';
    },

    filtroPromedio(valor) {
      return valor !== undefined ? Number(valor).toFixed(1) : '-';
    },

    colorPorPuntaje(puntaje) {
      if (puntaje >= 8) return '#00FF87';
      if (puntaje >= 5) return '#FFD600';
      return '#FF3B3B';
    },

    imgFallback(e) {
      e.target.src = 'img/fallback.png';
      e.target.onerror = null;
    }
  },

  computed: {
    miPodio() {
      if (!this.misVotos) return [];
      return [...MONSTERS]
        .map(m => ({ ...m, puntaje: this.misVotos.votos[m.id].puntaje }))
        .sort((a, b) => b.puntaje - a.puntaje)
        .slice(0, 3);
    },

    topGlobal() {
      return [...MONSTERS]
        .map(m => {
          const d = this.votosGlobales[m.id];
          const promedio = d && d.conteo > 0 ? d.suma / d.conteo : 0;
          return { ...m, promedio, conteo: d ? d.conteo : 0 };
        })
        .sort((a, b) => b.promedio - a.promedio)
        .slice(0, 3);
    },

    hayVotosGlobales() {
      return Object.values(this.votosGlobales).some(v => v.conteo > 0);
    },

    progresoFormulario() {
      let completas = 0;
      MONSTERS.forEach(m => {
        const r = this.formRespuestas[m.id];
        if (r.puntaje && r.cuando && r.repetir !== null && r.disenio !== null) completas++;
      });
      return completas;
    }
  }
});

app.component('tarjeta-monster-form', {
  props: {
    monster:    { type: Object,  required: true },
    respuestas: { type: Object,  required: true },
    yaVote:     { type: Boolean, default: false }
  },
  emits: ['update:respuestas'],
  template: `
    <div class="mform-card"
      :style="{
        borderColor: borderColor,
        boxShadow: respuestas.puntaje ? '0 0 16px ' + borderColor + '55' : 'none'
      }">

      <!-- Cabecera -->
      <div class="mform-header">
        <img
          :src="monster.imagen"
          :alt="monster.nombre"
          class="mform-img"
          @error="imgFallback"
        />
        <div class="mform-info">
          <h3 class="mform-nombre">{{ filtroNombre(monster.nombre) }}</h3>
          <p class="mform-sabor">{{ monster.sabor }}</p>
          <p class="mform-desc">{{ monster.descripcion }}</p>
        </div>
        <!-- Badge de completado -->
        <div class="mform-check" v-if="estaCompleta">✅</div>
      </div>

      <!-- Campos del mini-formulario -->
      <div class="mform-campos" v-if="!yaVote">

        <!-- Puntaje -->
        <div class="mform-campo">
          <label>Puntaje (1-10)</label>
          <div class="puntaje-row">
            <input
              type="number"
              :value="respuestas.puntaje"
              @input="update('puntaje', $event.target.value)"
              min="1" max="10"
              placeholder="1-10"
              class="puntaje-input"
            />
            <span class="puntaje-emoji" v-if="respuestas.puntaje">
              {{ filtroEmoji(Number(respuestas.puntaje)) }}
            </span>
            <span class="puntaje-etiqueta" v-if="respuestas.puntaje"
              :class="{
                'etiqueta-good':   Number(respuestas.puntaje) >= 8,
                'etiqueta-medio':  Number(respuestas.puntaje) >= 5 && Number(respuestas.puntaje) < 8,
                'etiqueta-feucha': Number(respuestas.puntaje) > 0 && Number(respuestas.puntaje) < 5
              }">
              {{ filtroEtiqueta(Number(respuestas.puntaje)) }}
            </span>
          </div>
        </div>

        <!-- Cuándo la probaste -->
        <div class="mform-campo">
          <label>¿Cuándo la probaste?</label>
          <select
            :value="respuestas.cuando"
            @change="update('cuando', $event.target.value)"
          >
            <option value="" disabled>Elegí una opción</option>
            <option value="poco">🕐 Hace poco</option>
            <option value="mucho">📅 Hace mucho</option>
            <option value="no_recuerdo">🤷 No me acuerdo</option>
          </select>
        </div>

        <!-- ¿La volverías a comprar? -->
        <div class="mform-campo">
          <label>¿La volverías a comprar?</label>
          <div class="radio-row">
            <label class="radio-label">
              <input type="radio"
                :name="'repetir-' + monster.id"
                :checked="respuestas.repetir === true"
                @change="update('repetir', true)"
              /> ✅ Sí
            </label>
            <label class="radio-label">
              <input type="radio"
                :name="'repetir-' + monster.id"
                :checked="respuestas.repetir === false"
                @change="update('repetir', false)"
              /> ❌ No
            </label>
          </div>
        </div>

        <!-- ¿Te gustó el diseño? -->
        <div class="mform-campo">
          <label>¿Te gustó el diseño?</label>
          <div class="radio-row">
            <label class="radio-label">
              <input type="radio"
                :name="'disenio-' + monster.id"
                :checked="respuestas.disenio === true"
                @change="update('disenio', true)"
              /> 🎨 Sí
            </label>
            <label class="radio-label">
              <input type="radio"
                :name="'disenio-' + monster.id"
                :checked="respuestas.disenio === false"
                @change="update('disenio', false)"
              /> 👎 No
            </label>
          </div>
        </div>

      </div>

      <!-- Vista de resultados (si ya votó) -->
      <div class="mform-resultado" v-if="yaVote">
        <span class="resultado-puntaje" :style="{ color: borderColor }">
          {{ respuestas.puntaje }}/10 {{ filtroEmoji(Number(respuestas.puntaje)) }}
        </span>
        <span class="resultado-etiqueta"
          :class="{
            'etiqueta-good':   Number(respuestas.puntaje) >= 8,
            'etiqueta-medio':  Number(respuestas.puntaje) >= 5 && Number(respuestas.puntaje) < 8,
            'etiqueta-feucha': Number(respuestas.puntaje) < 5
          }">
          {{ filtroEtiqueta(Number(respuestas.puntaje)) }}
        </span>
        <div class="resultado-detalles">
          <span>{{ filtroCuando(respuestas.cuando) }}</span>
          <span v-if="respuestas.repetir">✅ La repetiría</span>
          <span v-else>❌ No la repetiría</span>
          <span v-if="respuestas.disenio">🎨 Diseño copado</span>
          <span v-else>👎 Diseño meh</span>
        </div>
      </div>

    </div>
  `,
  computed: {
    estaCompleta() {
      const r = this.respuestas;
      return r.puntaje && r.cuando && r.repetir !== null && r.disenio !== null;
    },
    borderColor() {
      if (!this.respuestas.puntaje) return '#3a3a4a';
      const p = Number(this.respuestas.puntaje);
      if (p >= 8) return '#00FF87';
      if (p >= 5) return '#FFD600';
      return '#FF3B3B';
    }
  },
  methods: {
    update(campo, valor) {
      this.$emit('update:respuestas', { ...this.respuestas, [campo]: valor });
    },
    filtroNombre(t) { return t ? t.toUpperCase() : ''; },
    filtroCuando(v) {
      const map = { 'poco': '🕐 Hace poco', 'mucho': '📅 Hace mucho', 'no_recuerdo': '🤷 No me acuerdo' };
      return map[v] || v;
    },
    filtroEtiqueta(p) {
      if (p >= 8) return '🔥 ¡Esta es good!';
      if (p >= 5) return '😐 Medio pelo';
      return '💀 Feucha';
    },
    filtroEmoji(p) {
      const e = ['','😩','😣','😕','😑','🙂','😊','😄','🤩','🔥','💥'];
      return e[Math.round(p)] || '';
    },
    imgFallback(e) {
      e.target.onerror = null;
      e.target.style.display = 'none';
    }
  }
});

app.component('tarjeta-podio', {
  props: {
    monster:  { type: Object,  required: true },
    posicion: { type: Number,  required: true },
    modo:     { type: String,  default: 'propio' }
  },
  template: `
    <div class="podio-lugar" :class="'podio-pos-' + posicion">
      <img
        :src="monster.imagen"
        :alt="monster.nombre"
        class="podio-img"
        :class="{ 'podio-img-top': posicion === 1 }"
        @error="imgFallback"
      />
      <div class="podio-medalla">{{ medalla }}</div>
      <div class="podio-barra" :class="'barra-' + posicion">
        <span class="podio-num">{{ posicion }}°</span>
      </div>
      <p class="podio-nombre">{{ filtroNombre(monster.nombre) }}</p>
      <p class="podio-score" v-if="modo === 'propio'">
        {{ monster.puntaje }}/10 {{ filtroEmoji(monster.puntaje) }}
      </p>
      <p class="podio-score" v-else>
        ⌀ {{ filtroPromedio(monster.promedio) }} · {{ monster.conteo }} voto/s
      </p>
    </div>
  `,
  computed: {
    medalla() { return ['🥇','🥈','🥉'][this.posicion - 1] || ''; }
  },
  methods: {
    filtroNombre(t)   { return t ? t.toUpperCase() : ''; },
    filtroEmoji(p)    { const e=['','😩','😣','😕','😑','🙂','😊','😄','🤩','🔥','💥']; return e[Math.round(p)]||''; },
    filtroPromedio(v) { return v !== undefined ? Number(v).toFixed(1) : '-'; },
    imgFallback(e)    { e.target.onerror = null; e.target.style.display = 'none'; }
  }
});

app.component('tarjeta-coleccionable', {
  props: {
    item: { type: Object, required: true }
  },
  template: `
    <div class="colec-card">
      <div class="colec-img-wrap">
        <img :src="item.imagen" :alt="item.nombre" class="colec-img" @error="imgFallback" />
        <span class="colec-anio">{{ item.anio }}</span>
      </div>
      <div class="colec-body">
        <h3 class="colec-nombre">{{ item.nombre }}</h3>
        <p class="colec-edicion">{{ item.edicion }}</p>
        <p class="colec-rareza">{{ item.rareza }}</p>
        <p class="colec-desc">{{ item.descripcion }}</p>
      </div>
    </div>
  `,
  methods: {
    imgFallback(e) { e.target.onerror = null; e.target.style.display = 'none'; }
  }
});

app.mount('#app');
