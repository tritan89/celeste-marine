// copy.jsx — EN / ES strings for Celeste Marine homepage

const COPY = {
  en: {
    nav: ["About", "Services", "Why Electric", "Contact"],
    cta: "Request a feasibility study",
    ctaShort: "Get a quote",
    located: "Palma de Mallorca · Balearic Islands",
    hero: {
      eyebrow: "Marine electric propulsion · Lithium battery systems · Refits",
      titleA: ["Quietly", "powered", "voyages."],
      titleB: ["Creating a more", "sustainable", "yachting experience."],
      lead: "Celeste Marine Technologies is an engineering consultancy converting classic and contemporary vessels to electric and hybrid propulsion. We specify drivetrains, design lithium battery systems and supervise refits from first survey to sea trials.",
      meta: [
        ["VESSELS", "8 – 35 m"],
        ["RANGE", "Sail, motor, classic"],
        ["BASED", "Palma de Mallorca"],
      ],
    },
    about: {
      lbl: "§01 — Practice",
      title: "An engineering practice for vessels that want a second, quieter life.",
      body: [
        "We are an independent consultancy. We do not sell motors or batteries; we specify them. Owners, yards and brokers retain us when a refit needs to be done properly the first time — from heritage sailing yachts to working day-charter boats.",
        "Every project begins with a written feasibility study: weight, balance, range, charging strategy, class implications. Only then do we touch the boat.",
      ],
      tagline: "Independent · Vendor-agnostic · Class-aware",
    },
    services: {
      lbl: "§02 — Services",
      title: "Three disciplines, one drivetrain.",
      items: [
        {
          n: "01",
          tag: "Propulsion",
          title: "Electric & hybrid propulsion",
          body: "Motor selection and integration for inboard, saildrive and pod configurations. Regenerative drag under sail, controlled by the same throttle the captain already knows.",
          specs: [
            ["Power", "5 – 250 kW"],
            ["Topology", "Series · Parallel · Pure-EV"],
            ["Regen", "Sail + tide"],
          ],
        },
        {
          n: "02",
          tag: "Energy",
          title: "Lithium battery systems",
          body: "LFP and NMC packs engineered to marine class: IMO MSC.1/Circ.1647, BV NR320, custom BMS topology, thermal runaway containment, DC bus design.",
          specs: [
            ["Chemistry", "LFP · NMC"],
            ["Capacity", "10 – 600 kWh"],
            ["Class", "BV · RINA · LR"],
          ],
        },
        {
          n: "03",
          tag: "Conversions",
          title: "Conversions",
          body: "Full project management for diesel-to-electric conversions: structural survey, weight study, owner liaison, yard tendering, sea trials, handover and a year of post-handover support.",
          specs: [
            ["Duration", "4 – 14 months"],
            ["Yards", "Palma · Barcelona · Genova"],
            ["Handover", "Sea-trial + 12 mo"],
          ],
        },
      ],
    },
    projects: {
      lbl: "§03 — Selected work",
      title: "Six commissions on the water.",
      sub: "Names withheld at owners' request; full case files available on signed NDA.",
      items: [
        {
          n: "A·24",
          year: "2024",
          hull: "Sailing yacht · 18.4 m · 1978",
          title: "Sparkman & Stephens ketch — full diesel removal",
          desc: "120 kWh LFP pack, twin 30 kW shaft motors with regeneration. Owner reports 6.2 kt under power, silent at anchor for 36 hours.",
          stats: [["Range", "42 nm @ 5kt"], ["Pack", "120 kWh"], ["Saved", "1.1 t"]],
        },
        {
          n: "B·24",
          year: "2024",
          hull: "Day-charter cat · 14 m · 2019",
          title: "Hybrid retrofit, Bay of Palma",
          desc: "Parallel hybrid retrofit retaining existing twin diesels. 80 kWh assist pack, shore charge in 4 hours, fuel use down 58% on a typical charter day.",
          stats: [["Fuel −", "58 %"], ["Assist", "2 × 40 kW"], ["Charge", "4 h shore"]],
        },
        {
          n: "C·23",
          year: "2023",
          hull: "Motor yacht · 22 m · 1965",
          title: "Pure-electric pilot, Mediterranean coastal cruising",
          desc: "Class-A pleasure vessel converted to series hybrid with 240 kWh LFP and 60 kW range-extending genset. Quiet harbour entry, full diesel-free overnighting.",
          stats: [["Pack", "240 kWh"], ["Genset", "60 kW LFP-charge"], ["Class", "BV pleasure"]],
        },
      ],
    },
    why: {
      lbl: "§04 — Why electric",
      title: "Quieter water, lower cost of ownership, future-proof berths.",
      body: "Charter regulations across the western Mediterranean are tightening. Marine protected areas — Cabrera, Port-Cros, the Aeolian islands — already restrict combustion entry. Electric and hybrid drivetrains are no longer an aesthetic choice; they are an access strategy.",
      cards: [
        ["Operational cost", "−35 %", "vs equivalent diesel, over a five-year horizon"],
        ["Onboard noise", "< 45 dB", "at hull, under power — quieter than a fridge"],
        ["Maintenance hours", "−70 %", "no oil, no filters, no exhaust"],
        ["Resale", "+ value", "buyers increasingly screen for drivetrain"],
      ],
    },
    testimonials: {
      lbl: "§05 — Notes from owners",
      items: [
        {
          quote: "We hired Celeste expecting a sales pitch and got an engineering report. The refit ran two weeks under tender estimate.",
          who: "Owner, S&S ketch · Palma",
        },
        {
          quote: "The battery layout passed Bureau Veritas first time. Anyone who has tried this knows what that means.",
          who: "Project manager, Astilleros de Mallorca",
        },
        {
          quote: "Three days out of Cabrera, no diesel, no compromise. The boat sails better than it did with the old engine in.",
          who: "Owner, 14 m hybrid catamaran",
        },
      ],
    },
    location: {
      lbl: "§06 — Where we are",
      title: "Based in Palma. On the water of the western Mediterranean.",
      body: "We work across the Balearics, the eastern Spanish mainland, the south of France and the Ligurian coast — wherever the yards and the survey schedules take us. No permanent office; we meet on board, at the yard, or at the captain's table.",
      address: [
        ["Port", "Palma de Mallorca"],
        ["Reach", "Balearics · Côte d'Azur · Liguria"],
        ["Hours", "Tue – Fri · 09 – 18 CET"],
      ],
    },
    contact: {
      lbl: "§07 — Engage",
      title: "Start with a feasibility study.",
      body: "Tell us about the vessel. We will reply within two working days with a one-page response: whether the conversion is worth pursuing, what it will cost to investigate properly, and what we would do first.",
      form: {
        vessel: "Vessel name or class",
        length: "LOA (m)",
        year: "Year built",
        use: "Intended use",
        notes: "Anything else we should know",
        send: "Send to Celeste",
      },
      email: "studio@celestemarine.tech",
      phone: "+34 ··· ··· ···",
    },
    footer: {
      tag: "Celeste Marine Technologies S.L. — engineering consultancy for marine electric and hybrid propulsion.",
      cols: [
        ["Practice", ["About", "Services", "Why electric", "Selected work"]],
        ["Engage", ["Feasibility study", "Press", "Careers", "Contact"]],
        ["Legal", ["Privacy", "Terms", "Imprint"]],
      ],
      meta: "Palma de Mallorca · Balearic Islands · Spain",
      copy: "© 2024 — 2026 Celeste Marine Technologies S.L.",
    },
  },
  es: {
    nav: ["Estudio", "Servicios", "Por qué eléctrico", "Contacto"],
    cta: "Solicitar estudio de viabilidad",
    ctaShort: "Pedir presupuesto",
    located: "Palma de Mallorca · Islas Baleares",
    hero: {
      eyebrow: "Propulsión eléctrica marina · Sistemas de baterías de litio · Refits",
      titleA: ["Travesías", "silenciosas,", "eléctricas."],
      titleB: ["Creando una", "experiencia náutica", "más sostenible."],
      lead: "Celeste Marine Technologies es una consultoría de ingeniería que convierte embarcaciones clásicas y contemporáneas a propulsión eléctrica e híbrida. Especificamos sistemas, diseñamos packs de litio y supervisamos refits desde el primer informe hasta las pruebas de mar.",
      meta: [
        ["ESLORA", "8 – 35 m"],
        ["TIPOS", "Vela, motor, clásicos"],
        ["BASE", "Palma de Mallorca"],
      ],
    },
    about: {
      lbl: "§01 — Estudio",
      title: "Una práctica de ingeniería para embarcaciones que merecen una segunda vida, más silenciosa.",
      body: [
        "Somos una consultoría independiente. No vendemos motores ni baterías: los especificamos. Armadores, astilleros y brókers nos contratan cuando un refit hay que hacerlo bien a la primera — de veleros clásicos a barcos de chárter diario.",
        "Cada proyecto empieza por un estudio de viabilidad por escrito: peso, balance, autonomía, estrategia de carga, implicaciones de clase. Solo entonces tocamos el barco.",
      ],
      tagline: "Independiente · Sin marca · Conformidad de clase",
    },
    services: {
      lbl: "§02 — Servicios",
      title: "Tres disciplinas, una cadena de propulsión.",
      items: [
        {
          n: "01",
          tag: "Propulsión",
          title: "Propulsión eléctrica e híbrida",
          body: "Selección e integración de motores para configuraciones inboard, saildrive y pod. Regeneración a vela controlada con el mismo mando que conoce el patrón.",
          specs: [
            ["Potencia", "5 – 250 kW"],
            ["Topología", "Serie · Paralelo · 100 % EV"],
            ["Regen.", "Vela + corriente"],
          ],
        },
        {
          n: "02",
          tag: "Energía",
          title: "Sistemas de baterías de litio",
          body: "Packs LFP y NMC diseñados a normativa marina: IMO MSC.1/Circ.1647, BV NR320, BMS a medida, contención de fuga térmica, diseño de bus DC.",
          specs: [
            ["Química", "LFP · NMC"],
            ["Capacidad", "10 – 600 kWh"],
            ["Clase", "BV · RINA · LR"],
          ],
        },
        {
          n: "03",
          tag: "Conversiones",
          title: "Conversiones",
          body: "Gestión integral de conversiones diésel-eléctrico: inspección estructural, estudio de pesos, licitación de astillero, pruebas de mar, entrega y un año de soporte posterior.",
          specs: [
            ["Duración", "4 – 14 meses"],
            ["Astilleros", "Palma · Barcelona · Génova"],
            ["Entrega", "Pruebas + 12 m."],
          ],
        },
      ],
    },
    projects: {
      lbl: "§03 — Trabajos seleccionados",
      title: "Seis encargos en el agua.",
      sub: "Nombres reservados a petición de los armadores; expedientes completos bajo NDA.",
      items: [
        {
          n: "A·24",
          year: "2024",
          hull: "Velero · 18,4 m · 1978",
          title: "Ketch Sparkman & Stephens — eliminación total del diésel",
          desc: "Pack LFP de 120 kWh, dos motores de eje de 30 kW con regeneración. El armador reporta 6,2 nudos a motor, 36 horas en silencio fondeado.",
          stats: [["Autonomía", "42 mn @ 5kn"], ["Pack", "120 kWh"], ["Ahorro", "1,1 t"]],
        },
        {
          n: "B·24",
          year: "2024",
          hull: "Cat. chárter · 14 m · 2019",
          title: "Retrofit híbrido, Bahía de Palma",
          desc: "Híbrido en paralelo manteniendo los dos diésel existentes. Pack de asistencia de 80 kWh, carga a tierra en 4 horas, −58 % de consumo en chárter típico.",
          stats: [["Consumo −", "58 %"], ["Asist.", "2 × 40 kW"], ["Carga", "4 h muelle"]],
        },
        {
          n: "C·23",
          year: "2023",
          hull: "Motor · 22 m · 1965",
          title: "Piloto 100 % eléctrico, cabotaje mediterráneo",
          desc: "Embarcación clase A convertida a híbrido serie con 240 kWh LFP y grupo de 60 kW como range-extender. Entrada silenciosa a puerto, noches sin diésel.",
          stats: [["Pack", "240 kWh"], ["Grupo", "60 kW"], ["Clase", "BV recreo"]],
        },
      ],
    },
    why: {
      lbl: "§04 — Por qué eléctrico",
      title: "Aguas más silenciosas, menor coste de propiedad, amarres a prueba de futuro.",
      body: "La regulación del chárter en el Mediterráneo occidental se está endureciendo. Áreas marinas protegidas — Cabrera, Port-Cros, las Eolias — ya restringen la entrada de motores de combustión. Eléctrico e híbrido dejan de ser una opción estética: son una estrategia de acceso.",
      cards: [
        ["Coste operativo", "−35 %", "frente a un diésel equivalente, a cinco años"],
        ["Ruido a bordo", "< 45 dB", "en casco, a motor — más silencioso que una nevera"],
        ["Mantenimiento", "−70 %", "sin aceite, sin filtros, sin escape"],
        ["Reventa", "+ valor", "los compradores ya filtran por propulsión"],
      ],
    },
    testimonials: {
      lbl: "§05 — Notas de armadores",
      items: [
        {
          quote: "Esperábamos un pitch comercial y recibimos un informe de ingeniería. El refit acabó dos semanas por debajo del presupuesto.",
          who: "Armador, ketch S&S · Palma",
        },
        {
          quote: "El plano de baterías pasó Bureau Veritas a la primera. Quien lo ha intentado sabe lo que eso significa.",
          who: "Jefe de proyecto, Astilleros de Mallorca",
        },
        {
          quote: "Tres días saliendo de Cabrera, sin diésel, sin renuncias. El barco navega mejor que con el motor antiguo dentro.",
          who: "Armador, catamarán híbrido 14 m",
        },
      ],
    },
    location: {
      lbl: "§06 — Dónde estamos",
      title: "Base en Palma. Sobre las aguas del Mediterráneo occidental.",
      body: "Trabajamos en Baleares, levante peninsular, Costa Azul y costa de Liguria — donde nos llevan los astilleros y los calendarios de inspección. Sin oficina permanente; nos vemos a bordo, en el astillero o en la mesa del patrón.",
      address: [
        ["Puerto", "Palma de Mallorca"],
        ["Alcance", "Baleares · Costa Azul · Liguria"],
        ["Horario", "Mar – Vie · 09 – 18 CET"],
      ],
    },
    contact: {
      lbl: "§07 — Contacto",
      title: "Empieza por un estudio de viabilidad.",
      body: "Háblanos de la embarcación. Te contestamos en dos días laborables con una respuesta de una página: si la conversión merece la pena, qué cuesta investigarla bien y por dónde empezaríamos.",
      form: {
        vessel: "Nombre o tipo de embarcación",
        length: "Eslora (m)",
        year: "Año de construcción",
        use: "Uso previsto",
        notes: "Algo más que debamos saber",
        send: "Enviar a Celeste",
      },
      email: "estudio@celestemarine.tech",
      phone: "+34 ··· ··· ···",
    },
    footer: {
      tag: "Celeste Marine Technologies S.L. — consultoría de ingeniería para propulsión marina eléctrica e híbrida.",
      cols: [
        ["Estudio", ["Nosotros", "Servicios", "Por qué eléctrico", "Trabajos"]],
        ["Contacto", ["Estudio de viabilidad", "Prensa", "Trabajo", "Contacto"]],
        ["Legal", ["Privacidad", "Términos", "Aviso legal"]],
      ],
      meta: "Palma de Mallorca · Islas Baleares · España",
      copy: "© 2024 — 2026 Celeste Marine Technologies S.L.",
    },
  },
};

window.COPY = COPY;
