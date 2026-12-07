/* Organigramas de los líderes (reverso de las tarjetas de "Quiénes somos").
   Fuente: Microsoft Teams, pestaña Organización ("Personas que informan a…").
   Para agregar el equipo de otro líder: copia el bloque, cambia la clave y
   pon esa misma clave en data-org="..." de su tarjeta en index.html.
   - sede: se usa para agrupar al equipo en el organigrama. */
const organigramas = {
  'edgard-vasquez': {
    lider: { nombre: 'Edgard Vasquez Daza', cargo: 'Jefe de Operaciones Logísticas', area: 'Gerencia de Logística' },
    fuente: 'Microsoft Teams · noviembre 2026',
    equipo: [
      { nombre: 'Miguel Alejandro Burgos Urquiza',   cargo: 'Supervisor de Operaciones Logísticas', sede: 'Almacén Central · Chorrillos' },
      { nombre: 'Jimmy Martin Trinidad Hernandez',   cargo: 'Asistente de Operaciones Logísticas',  sede: 'Almacén Central · Chorrillos' },
      { nombre: 'Edith Génesis Betsabe Lara Muñante', cargo: 'Asistente de Control Administrativo',  sede: 'Almacén Central · Chorrillos' },
      { nombre: 'Cristhian Daniel Ortiz Carrascal',  cargo: 'Asistente de Gestión Documentaria 1',  sede: 'Almacén Central · Chorrillos' },
      { nombre: 'Eddy Raul Rojas Ayquipa',           cargo: 'Asistente de Almacén 3',               sede: 'Almacén Central · Chorrillos' },
      { nombre: 'Ysaac Vera Usaqui',                 cargo: 'Asistente de Almacén 3',               sede: 'Almacén Central · Chorrillos' },
      { nombre: 'Eduardo Rafael Trujillo Coronel',   cargo: 'Supervisor de Operaciones Logísticas', sede: 'Almacén Plantel 1 · Lurín' },
      { nombre: 'German Toscano Gonzales',           cargo: 'Almacenero',                           sede: 'Almacén Sachilsa' },
      { nombre: 'Jesus Alberto Talla Pachas',        cargo: 'Asistente de Almacén',                 sede: 'Cabeza de Toro' }
    ]
  },
  'luis-gallo': {
    lider: { nombre: 'Luis Miguel Gallo Villar', cargo: 'Jefe de Operaciones Logísticas', area: 'Gerencia de Logística' },
    fuente: 'Microsoft Teams · noviembre 2026',
    equipo: [
      { nombre: 'Gustavo David Zegarra Jimenez',  cargo: 'Coordinador de Operaciones Logísticas', sede: 'Planta Alimentos · Lurín' },
      { nombre: 'Juan Jose Salazar Canales',      cargo: 'Asistente de Operaciones Logísticas',   sede: 'Planta Alimentos · Lurín' },
      { nombre: 'Alcides Mendoza Cantorin',       cargo: 'Coordinador de Flota',                  sede: 'Planta Alimentos · Lurín' },
      { nombre: 'Luis Marcelo Picho Huacre',      cargo: 'Coordinador de Flota',                  sede: 'Planta Alimentos · Lurín' },
      { nombre: 'Ruben Pedro Rios Canales',       cargo: 'Coordinador de Flota',                  sede: 'Planta Alimentos · Lurín' },
      { nombre: 'Alex Bruno Pacheco Estrada',     cargo: 'Coordinador de Flota',                  sede: 'Planta Alimentos · Chancay' },
      { nombre: 'David Nemesio Conroy Gargate',   cargo: 'Coordinador de Flota',                  sede: 'Planta Alimentos · Chancay' },
      { nombre: 'Jorge Luis Uriarte Cruz',        cargo: 'Coordinador de Flota',                  sede: 'Planta Alimentos · Chancay' },
      { nombre: 'Deyvi Jacinto Remigio Ventura',  cargo: 'Coordinador de Flota',                  sede: 'Planta Incubación · Chancay' },
      { nombre: 'Miguel Serapio Gotia Enciso',    cargo: 'Coordinador de Flota',                  sede: 'Planta Incubación · Chancay' },
      { nombre: 'Junior Javier Camillo Bedon',    cargo: 'Asistente de Despacho 3',               sede: 'Planta Incubación · Chancay' },
      { nombre: 'Robert Joan Garcia Alarcon',     cargo: 'Coordinador de Operaciones',            sede: 'Planta Incubación · Mala' },
      { nombre: 'Frank Jose Espinoza Quillama',   cargo: 'Coordinador de Flota',                  sede: 'Planta Incubación · Mala' },
      { nombre: 'Segundo Jesus Paredes Cruz',     cargo: 'Coordinador de Flota',                  sede: 'Planta Incubación · Mala' }
    ]
  },
  'luis-segovia': {
    lider: { nombre: 'Luis Efrain Segovia Vasquez', cargo: 'Líder de Operaciones Logísticas', area: 'Gerencia de Logística' },
    fuente: 'Microsoft Teams · diciembre 2026',
    agruparPor: 'area',            // casi todo el equipo está en una sede: se agrupa por función
    sedePrincipal: 'C.D Aucallama',
    equipo: [
      { nombre: 'Cecilio Vargas Espinoza',          cargo: 'Supervisor de Operaciones Logísticas', area: 'Supervisión', sede: 'C.D Aucallama' },
      { nombre: 'Ricardo Jesus Huaman Quispe',      cargo: 'Supervisor de Información Logística',  area: 'Supervisión', sede: 'C.D Aucallama' },
      { nombre: 'Benji Omar Morales Muñoz',         cargo: 'Coordinador de Despacho',              area: 'Despacho',    sede: 'C.D Aucallama' },
      { nombre: 'Jhonatan Miguel Rengifo Fernandez', cargo: 'Coordinador de Despacho',             area: 'Despacho',    sede: 'C.D Aucallama' },
      { nombre: 'Eduardo Ivan Torres Palomino',     cargo: 'Asistente de Almacén 3',               area: 'Almacén',     sede: 'C.D Aucallama' },
      { nombre: 'Elee Castillo Palomino',           cargo: 'Asistente de Almacén 3',               area: 'Almacén',     sede: 'C.D Aucallama' },
      { nombre: 'Jhonathan Adan Soplopuco Añi',     cargo: 'Asistente de Almacén 3',               area: 'Almacén',     sede: 'C.D Aucallama' },
      { nombre: 'Jose Eladio Ramos Yarleque',       cargo: 'Asistente de Almacén 3',               area: 'Almacén',     sede: 'C.D Aucallama' },
      { nombre: 'Juan Carlos Llanos Castilla',      cargo: 'Asistente de Almacén 3',               area: 'Almacén',     sede: 'C.D Aucallama' },
      { nombre: 'Julio Cesar Cuadros Arias',        cargo: 'Asistente de Almacén 3',               area: 'Almacén',     sede: 'C.D Aucallama' },
      { nombre: 'Modesto Añanca Cahuana',           cargo: 'Asistente de Almacén 3',               area: 'Almacén',     sede: 'C.D Aucallama' },
      { nombre: 'Roberto Carlos Aldaz Abarca',      cargo: 'Asistente de Almacén 3',               area: 'Almacén',     sede: 'C.D Aucallama' },
      { nombre: 'Graciela Isabel Roman Rejas',      cargo: 'Asistente de Almacén 3',               area: 'Almacén',     sede: 'C.D Pisco' },
      { nombre: 'Jhonatan Flores Pedroza',          cargo: 'Operador de Balanza 1',                area: 'Balanza',     sede: 'C.D Aucallama' },
      { nombre: 'Julio Javier Meza Montalvo',       cargo: 'Operador de Balanza 1',                area: 'Balanza',     sede: 'C.D Aucallama' },
      { nombre: 'Luis Augusto Izanotegui Inga',     cargo: 'Operador de Balanza 1',                area: 'Balanza',     sede: 'C.D Aucallama' },
      { nombre: 'Nilton Eduardo Rodriguez Miranda', cargo: 'Operador de Balanza 1',                area: 'Balanza',     sede: 'C.D Aucallama' },
      { nombre: 'Juan Manuel Castro Acaro',         cargo: 'Controlador de Seguridad',             area: 'Seguridad',   sede: 'C.D Aucallama' }
    ]
  }
};
