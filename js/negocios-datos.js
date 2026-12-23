/* ============================================================================
   RESPALDO. La fuente principal es datos/LOGIXSC_Datos_Fichas.xlsx: el portal
   lo lee al cargar y solo usa este archivo si no puede leer el Excel.
   ----------------------------------------------------------------------------
   LOGIXSC+ · Indicadores por negocio (ficha de "Nuestros negocios")
   ----------------------------------------------------------------------------
   FUENTE: PDF de la red logística de cada empresa (assets/docs/):
     - Costos, costo unitario, flota y volumen anual: "Volúmenes" anuales.
     - Repartos (%, destinos, orígenes): diagrama de red (San Fernando: mensual;
       Chimu: anual). Las sumas se calcularon a partir de las cifras del diagrama.
   El PDF no incluye viajes, km ni GPS: se muestran como pendientes, salvo
   donde la jefatura ya validó los datos (Almacén central; viajes, km y GPS
   de Pollo bebé, Huevo incubable y Alimento balanceado SF).
   Esta copia se regenera desde el Excel (leído con js/negocios-excel.js).
   Estructura:
     kpis[]      {titulo, valor, unidad, nota, icono, def}
     flota       {unidades, composicion[{label, valor}], tipo, detalle, imagen}
     bloques[]   split (composición) · ranking (destinos) · stats (costos)
     flujo[]     etapas reales del negocio según el diagrama {icono, nombre, desc, dato}
     pendientes[] datos que faltan o deben confirmarse
     noAplica    el negocio no figura en la red de esa empresa
   "ejemplo: true" vuelve a mostrar el aviso DATOS DE EJEMPLO.
   ========================================================================== */
const negociosIndicadores = {
  "ejemplo": false,
  "periodo": "Anual",
  "fuentes": {
    "SAN FERNANDO": "PDF \"Red Logística San Fernando\" · costos y volúmenes anuales + diagrama de volúmenes mensuales",
    "CHIMU": "PDF \"Red Logística Chimu\" · costos y volúmenes anuales + diagrama de volúmenes anuales"
  },
  "meses": [],
  "empresas": {
    "SAN FERNANDO": {
      "Pollo vivo": {
        "responsable": "Por confirmar",
        "kpis": [
          {
            "label": "Pollos movilizados",
            "titulo": "Pollos movilizados",
            "valor": 105000000,
            "unidad": "pollos",
            "nota": "Anual (PDF).",
            "icono": "bird",
            "def": "Pollos vivos transportados de las granjas de engorde a clientes y plantas de beneficio en el año."
          },
          {
            "label": "Pollos por mes",
            "titulo": "Pollos por mes",
            "valor": 9071000,
            "unidad": "pollos",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "calendar",
            "def": "Suma de los flujos mensuales del diagrama: granjas de engorde → clientes y plantas de beneficio."
          }
        ],
        "bloques": [
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿A dónde va el pollo vivo?",
            "titulo": "Venta a clientes vs. plantas de beneficio",
            "unidad": "pollos",
            "partes": [
              {
                "label": "Clientes (venta)",
                "valor": 5920000
              },
              {
                "label": "Plantas de beneficio (CBA)",
                "valor": 3151000
              }
            ],
            "nota": "Volumen mensual del diagrama de red."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Desde qué granjas sale?",
            "titulo": "Origen por zona de engorde",
            "unidad": "pollos",
            "partes": [
              {
                "label": "Granjas de engorde Norte",
                "valor": 6947000
              },
              {
                "label": "Granjas de engorde Centro",
                "valor": 1051000
              },
              {
                "label": "Granjas de engorde Sur",
                "valor": 1073000
              }
            ],
            "nota": "Volumen mensual del diagrama de red."
          },
          {
            "tipo": "ranking",
            "capitulo": "canales",
            "pregunta": "¿A qué destinos atendemos?",
            "titulo": "Destinos del pollo vivo",
            "unidad": "pollos",
            "partes": [
              {
                "label": "Clientes Lima",
                "valor": 4457000
              },
              {
                "label": "CBA Huaral",
                "valor": 3059000
              },
              {
                "label": "Clientes Sur",
                "valor": 1032000
              },
              {
                "label": "Clientes Provincia",
                "valor": 431000
              },
              {
                "label": "CBA Chincha",
                "valor": 92000
              }
            ],
            "sustantivo": "destino",
            "nota": "Volumen mensual del diagrama de red."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 21300000,
                "moneda": true
              },
              {
                "label": "Costo por pollo",
                "valor": 0.2,
                "moneda": true,
                "decimales": 2
              },
              {
                "label": "Costo por kg",
                "valor": 0.07,
                "moneda": true,
                "decimales": 2
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 17,
                "unidad": "%",
                "nota": "Según el PDF"
              }
            ]
          }
        ],
        "pendientes": [
          "Viajes y kilómetros recorridos: no figuran en el PDF.",
          "Cobertura GPS / Segurtrack de la flota: no figura en el PDF."
        ],
        "area": "AVES VIVAS",
        "flota": {
          "unidades": 69,
          "composicion": [
            {
              "label": "Flota tercera (FT)",
              "valor": 69
            }
          ],
          "tipo": "Semitrailer y camión",
          "detalle": "58 semitrailers y 11 camiones · flota tercera",
          "imagen": "assets/img/flota/pollo-vivo-semitrailer.jpg"
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "warehouse",
            "nombre": "Granjas de engorde",
            "desc": "Granjas Norte, Centro y Sur donde se cría el pollo.",
            "dato": "Norte 77% · Centro 12% · Sur 12%"
          },
          {
            "orden": 2,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Flota tercera de semitrailers y camiones.",
            "dato": "69 unidades"
          },
          {
            "orden": 3,
            "icono": "store",
            "nombre": "Clientes",
            "desc": "Venta de pollo vivo a clientes de Lima, Sur y Provincia.",
            "dato": "65% del volumen"
          },
          {
            "orden": 4,
            "icono": "factory",
            "nombre": "Plantas de beneficio",
            "desc": "Centros de beneficio avícola (CBA) Huaral y Chincha.",
            "dato": "35% del volumen"
          }
        ]
      },
      "Cerdo vivo": {
        "responsable": "Por confirmar",
        "kpis": [
          {
            "label": "Cerdos al camal",
            "titulo": "Cerdos al camal",
            "valor": 7020,
            "unidad": "cerdos",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "paw-print",
            "def": "Cerdos trasladados al Camal Chorrillos en un mes, desde granjas de engorde y reproductoras."
          },
          {
            "label": "Toneladas al camal",
            "titulo": "Toneladas al camal",
            "valor": 418,
            "unidad": "t",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "weight",
            "def": "Peso de los cerdos trasladados al camal en un mes."
          },
          {
            "label": "Alimento recibido",
            "titulo": "Alimento recibido",
            "valor": 1055,
            "unidad": "t",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "package",
            "def": "Alimento balanceado enviado a granjas de cerdo en un mes."
          }
        ],
        "bloques": [
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿De dónde llegan los cerdos al camal?",
            "titulo": "Origen de los cerdos trasladados al camal",
            "unidad": "cerdos",
            "partes": [
              {
                "label": "Granjas de engorde",
                "valor": 6100
              },
              {
                "label": "Granjas reproductoras",
                "valor": 920
              }
            ],
            "nota": "Volumen mensual del diagrama de red."
          }
        ],
        "pendientes": [
          "Viajes y kilómetros recorridos: no figuran en el PDF.",
          "Cobertura GPS / Segurtrack de la flota: no figura en el PDF.",
          "Flota y costo logístico del negocio: no figuran en el PDF."
        ],
        "flujo": [
          {
            "orden": 1,
            "icono": "warehouse",
            "nombre": "Granjas reproductoras",
            "desc": "GR Cerdos.",
            "dato": "70 cerdos a engorde"
          },
          {
            "orden": 2,
            "icono": "warehouse",
            "nombre": "Granjas de engorde",
            "desc": "Granjas de engorde de cerdo.",
            "dato": "903 t de alimento/mes"
          },
          {
            "orden": 3,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Traslado de cerdos vivos.",
            "dato": ""
          },
          {
            "orden": 4,
            "icono": "factory",
            "nombre": "Camal Chorrillos",
            "desc": "Destino de los cerdos para beneficio.",
            "dato": "7,020 cerdos/mes"
          }
        ]
      },
      "Pavo vivo": {
        "responsable": "Por confirmar",
        "kpis": [
          {
            "label": "Pavos a beneficio",
            "titulo": "Pavos a beneficio",
            "valor": 148000,
            "unidad": "pavos",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "bird",
            "def": "Pavos trasladados de granjas de engorde a planta de beneficio en un mes."
          },
          {
            "label": "Toneladas a beneficio",
            "titulo": "Toneladas a beneficio",
            "valor": 1542,
            "unidad": "t",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "weight",
            "def": "Peso de los pavos trasladados a beneficio en un mes."
          },
          {
            "label": "Pavitos (pavo bb)",
            "titulo": "Pavitos (pavo bb)",
            "valor": 276000,
            "unidad": "pavitos",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "bird",
            "def": "Pavitos que salen de la planta de incubación Chorrillos en un mes."
          },
          {
            "label": "Alimento recibido",
            "titulo": "Alimento recibido",
            "valor": 3406,
            "unidad": "t",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "package",
            "def": "Alimento balanceado enviado a granjas de pavo en un mes."
          }
        ],
        "bloques": [
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿A dónde van los pavitos?",
            "titulo": "Pavitos a granja propia vs. venta",
            "unidad": "pavitos",
            "partes": [
              {
                "label": "Granja propia",
                "valor": 169000
              },
              {
                "label": "Venta",
                "valor": 107000
              }
            ],
            "nota": "Volumen mensual del diagrama de red."
          }
        ],
        "pendientes": [
          "Viajes y kilómetros recorridos: no figuran en el PDF.",
          "Cobertura GPS / Segurtrack de la flota: no figura en el PDF.",
          "Flota y costo logístico del negocio: no figuran en el PDF."
        ],
        "flujo": [
          {
            "orden": 1,
            "icono": "map-pin",
            "nombre": "Importación",
            "desc": "Ingreso de pavos reproductores.",
            "dato": "37K pavos reproductores"
          },
          {
            "orden": 2,
            "icono": "warehouse",
            "nombre": "GR Pavo Cañete",
            "desc": "Granja reproductora de pavo.",
            "dato": "4.5M huevos · 315 t"
          },
          {
            "orden": 3,
            "icono": "factory",
            "nombre": "PI Chorrillos",
            "desc": "Planta de incubación de pavo.",
            "dato": "276K pavitos"
          },
          {
            "orden": 4,
            "icono": "warehouse",
            "nombre": "Granjas de engorde",
            "desc": "Crianza del pavo.",
            "dato": "169K pavitos"
          },
          {
            "orden": 5,
            "icono": "flag",
            "nombre": "Planta de beneficio",
            "desc": "Destino del pavo vivo.",
            "dato": "148K pavos · 1,542 t"
          }
        ]
      },
      "Pollo bebé": {
        "responsable": "Hilmer Pinedo",
        "kpis": [
          {
            "label": "Pollitos movilizados",
            "titulo": "Pollitos movilizados",
            "valor": 163000000,
            "unidad": "pollitos",
            "nota": "Anual (PDF).",
            "icono": "bird",
            "def": "Pollitos bebé transportados de las plantas de incubación a las granjas en el año."
          },
          {
            "label": "Pollitos por mes",
            "titulo": "Pollitos por mes",
            "valor": 13745000,
            "unidad": "pollitos",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "calendar",
            "def": "Suma de los flujos mensuales del diagrama: plantas de incubación → granjas de engorde y venta."
          },
          {
            "label": "Viajes realizados",
            "titulo": "Viajes realizados",
            "valor": 384,
            "unidad": "viajes",
            "nota": "Promedio mensual",
            "icono": "truck",
            "def": "Promedio de viajes realizados por mes."
          },
          {
            "label": "Km recorridos",
            "titulo": "Km recorridos",
            "valor": 119571,
            "unidad": "km",
            "nota": "Promedio mensual",
            "icono": "route",
            "def": "Promedio de kilómetros recorridos por mes."
          }
        ],
        "bloques": [
          {
            "tipo": "monitoreo",
            "capitulo": "calidad",
            "pregunta": "¿Cómo cuidamos a los pollitos en el viaje?",
            "titulo": "Temperatura que se monitorea en cada viaje",
            "items": [
              {
                "label": "Temperatura cloacal",
                "valor": 39.9,
                "unidad": "°C",
                "min": 39.5,
                "max": 40.5,
                "decimales": 1
              },
              {
                "label": "Cumplimiento de temperatura cloacal",
                "valor": 90,
                "unidad": "%",
                "meta": 98
              },
              {
                "label": "Temperatura de viaje",
                "valor": 27.4,
                "unidad": "°C",
                "min": 24,
                "max": 27,
                "decimales": 1
              },
              {
                "label": "Cumplimiento de temperatura de viaje",
                "valor": 59,
                "unidad": "%",
                "meta": 98
              }
            ],
            "nota": "Monitoreo de temperatura · dashboard de Pollo bebé."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿A dónde va la producción?",
            "titulo": "Pollitos a granja propia vs. venta",
            "unidad": "pollitos",
            "partes": [
              {
                "label": "Granja propia",
                "valor": 13577000
              },
              {
                "label": "Venta",
                "valor": 168000
              }
            ],
            "nota": "Volumen mensual del diagrama de red."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Desde qué planta sale?",
            "titulo": "Participación por planta de incubación",
            "unidad": "%",
            "partes": [
              {
                "label": "P.I Norte",
                "valor": 36
              },
              {
                "label": "P.I Tercera",
                "valor": 35
              },
              {
                "label": "P.I Sur",
                "valor": 29
              }
            ],
            "nota": "Porcentajes del PDF."
          },
          {
            "tipo": "ranking",
            "capitulo": "canales",
            "pregunta": "¿A qué zonas atendemos?",
            "titulo": "Pollitos por zona de engorde",
            "unidad": "pollitos",
            "partes": [
              {
                "label": "Zona Norte",
                "valor": 9900000
              },
              {
                "label": "Zona Sur",
                "valor": 3530000
              },
              {
                "label": "Zona Centro",
                "valor": 147000
              }
            ],
            "sustantivo": "zona",
            "nota": "Volumen mensual del diagrama de red."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 6700000,
                "moneda": true
              },
              {
                "label": "Costo por pollito",
                "valor": 0.042,
                "moneda": true,
                "decimales": 3
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 6,
                "unidad": "%",
                "nota": "Según el PDF"
              }
            ]
          }
        ],
        "pendientes": [],
        "area": "POLLO BB & HI",
        "flota": {
          "unidades": 22,
          "composicion": [
            {
              "label": "Renting",
              "valor": 22
            }
          ],
          "tipo": "Furgón",
          "detalle": "22 unidades en renting",
          "imagen": "assets/img/flota/pollo-bebe.jpg",
          "gps": 22
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "factory",
            "nombre": "Plantas de incubación",
            "desc": "P.I Norte, P.I Tercera y P.I Sur.",
            "dato": "36% · 35% · 29%"
          },
          {
            "orden": 2,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Flota en renting.",
            "dato": "22 unidades"
          },
          {
            "orden": 3,
            "icono": "warehouse",
            "nombre": "Granjas de engorde",
            "desc": "Zonas Norte, Centro y Sur.",
            "dato": "98.8% del volumen"
          },
          {
            "orden": 4,
            "icono": "store",
            "nombre": "Venta",
            "desc": "Venta de pollo bebé.",
            "dato": "1.2% del volumen"
          }
        ]
      },
      "Huevo incubable": {
        "responsable": "Hilmer Pinedo",
        "kpis": [
          {
            "label": "Huevos incubables movilizados",
            "titulo": "Huevos incubables movilizados",
            "valor": 383000000,
            "unidad": "huevos",
            "nota": "Anual (PDF).",
            "icono": "egg",
            "def": "Huevos incubables transportados de las granjas reproductoras a las plantas de incubación en el año."
          },
          {
            "label": "Huevos por mes",
            "titulo": "Huevos por mes",
            "valor": 21563000,
            "unidad": "huevos",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "calendar",
            "def": "Suma de los flujos mensuales del diagrama: granjas reproductoras → plantas de incubación."
          },
          {
            "label": "Viajes realizados",
            "titulo": "Viajes realizados",
            "valor": 710,
            "unidad": "viajes",
            "nota": "Promedio mensual",
            "icono": "truck",
            "def": "Promedio de viajes realizados por mes."
          },
          {
            "label": "Km recorridos",
            "titulo": "Km recorridos",
            "valor": 174219,
            "unidad": "km",
            "nota": "Promedio mensual",
            "icono": "route",
            "def": "Promedio de kilómetros recorridos por mes."
          }
        ],
        "bloques": [
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Desde qué granja sale?",
            "titulo": "Participación por granja reproductora",
            "unidad": "%",
            "partes": [
              {
                "label": "GR Norte",
                "valor": 60
              },
              {
                "label": "GR Sur",
                "valor": 40
              }
            ],
            "nota": "Porcentajes del PDF."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿A qué planta de incubación va?",
            "titulo": "Huevos por planta de destino",
            "unidad": "huevos",
            "partes": [
              {
                "label": "P.I Norte",
                "valor": 10963000
              },
              {
                "label": "P.I Sur",
                "valor": 10600000
              }
            ],
            "nota": "Volumen mensual del diagrama de red."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 4200000,
                "moneda": true
              },
              {
                "label": "Costo por huevo incubable",
                "valor": 0.011,
                "moneda": true,
                "decimales": 3
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 3,
                "unidad": "%",
                "nota": "Según el PDF"
              }
            ]
          }
        ],
        "pendientes": [],
        "area": "POLLO BB & HI",
        "flota": {
          "unidades": 17,
          "composicion": [
            {
              "label": "Flota tercera (FT)",
              "valor": 17
            }
          ],
          "tipo": "Camión",
          "detalle": "17 unidades · flota tercera",
          "imagen": "assets/img/flota/huevo-incubable.jpg",
          "gps": 17
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "warehouse",
            "nombre": "Granjas reproductoras",
            "desc": "GR Norte y GR Sur.",
            "dato": "60% · 40%"
          },
          {
            "orden": 2,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Flota tercera.",
            "dato": "17 unidades"
          },
          {
            "orden": 3,
            "icono": "factory",
            "nombre": "Plantas de incubación",
            "desc": "P.I Norte y P.I Sur.",
            "dato": "51% · 49%"
          }
        ]
      },
      "Alimento balanceado": {
        "responsable": "Gustavo Zegarra",
        "kpis": [
          {
            "label": "Toneladas transportadas",
            "titulo": "Toneladas transportadas",
            "valor": 872000,
            "unidad": "t",
            "nota": "Anual (PDF).",
            "icono": "weight",
            "def": "Alimento balanceado transportado desde las plantas de alimento en el año."
          },
          {
            "label": "Toneladas por mes",
            "titulo": "Toneladas por mes",
            "valor": 71534,
            "unidad": "t",
            "nota": "Volumen mensual del diagrama de red (PDF).",
            "icono": "calendar",
            "def": "Suma de los flujos mensuales del diagrama: plantas de alimento → granjas y venta."
          },
          {
            "label": "Viajes realizados",
            "titulo": "Viajes realizados",
            "valor": 33638,
            "unidad": "viajes",
            "nota": "Anual · suma de los 12 meses (dashboard).",
            "icono": "truck",
            "def": "Viajes de la flota de alimento balanceado en el año."
          },
          {
            "label": "Km recorridos",
            "titulo": "Km recorridos",
            "valor": 5966332,
            "unidad": "km",
            "nota": "Anual · suma de los 12 meses (dashboard).",
            "icono": "route",
            "def": "Kilómetros de la flota de alimento balanceado en el año."
          }
        ],
        "bloques": [
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Desde qué planta despachamos?",
            "titulo": "Participación por planta de alimento",
            "unidad": "%",
            "partes": [
              {
                "label": "Planta Chancay",
                "valor": 59
              },
              {
                "label": "Planta Lurín",
                "valor": 41
              }
            ],
            "nota": "Porcentajes del PDF."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Granja o venta?",
            "titulo": "Alimento a granjas propias vs. venta",
            "unidad": "t",
            "partes": [
              {
                "label": "Granjas propias",
                "valor": 70764
              },
              {
                "label": "Venta",
                "valor": 770
              }
            ],
            "nota": "Volumen mensual del diagrama de red."
          },
          {
            "tipo": "ranking",
            "capitulo": "canales",
            "pregunta": "¿A dónde va el alimento?",
            "titulo": "Destinos del alimento balanceado",
            "unidad": "t",
            "partes": [
              {
                "label": "Pollo · zona Norte",
                "valor": 46301
              },
              {
                "label": "Pollo · zona Sur",
                "valor": 17533
              },
              {
                "label": "Pavo · granjas de engorde",
                "valor": 3023
              },
              {
                "label": "Granja ponedora",
                "valor": 1951
              },
              {
                "label": "Cerdo · granjas de engorde",
                "valor": 903
              },
              {
                "label": "Venta de alimento (AABB)",
                "valor": 770
              },
              {
                "label": "Pollo · zona Centro",
                "valor": 518
              },
              {
                "label": "Pavo · granjas reproductoras",
                "valor": 383
              },
              {
                "label": "Cerdo · granjas reproductoras",
                "valor": 152
              }
            ],
            "sustantivo": "destino",
            "nota": "Volumen mensual del diagrama de red."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 32500000,
                "moneda": true
              },
              {
                "label": "Costo por tonelada",
                "valor": 37.28,
                "moneda": true,
                "decimales": 2
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 27,
                "unidad": "%",
                "nota": "Según el PDF"
              }
            ]
          }
        ],
        "pendientes": [],
        "area": "ALIMENTO BALANCEADO",
        "flota": {
          "unidades": 65,
          "composicion": [
            {
              "label": "Flota propia (FP)",
              "valor": 33
            },
            {
              "label": "Flota tercera (FT)",
              "valor": 32
            }
          ],
          "tipo": "Tracto + tolva granelera",
          "detalle": "65 unidades: 33 propias y 32 de terceros",
          "imagen": "assets/img/flota/sf-alimento-lurin.jpg",
          "gps": 65
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "map-pin",
            "nombre": "Puertos y almacén",
            "desc": "Llegan los macroinsumos.",
            "dato": ""
          },
          {
            "orden": 2,
            "icono": "factory",
            "nombre": "Plantas de alimento",
            "desc": "Plantas Chancay y Lurín.",
            "dato": "59% · 41%"
          },
          {
            "orden": 3,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Tractos con tolva granelera, propios y de terceros.",
            "dato": "65 unidades"
          },
          {
            "orden": 4,
            "icono": "warehouse",
            "nombre": "Granjas",
            "desc": "Pollo, pavo, cerdo y ponedora.",
            "dato": "98.9% del volumen"
          },
          {
            "orden": 5,
            "icono": "store",
            "nombre": "Venta de alimento",
            "desc": "Venta AABB a terceros.",
            "dato": "1.1% del volumen"
          }
        ]
      },
      "Macroinsumos": {
        "responsable": "Por confirmar",
        "kpis": [
          {
            "label": "Toneladas ejecutadas",
            "titulo": "Toneladas ejecutadas",
            "valor": 883128,
            "unidad": "t",
            "nota": "Anual · dashboard de Macroinsumos.",
            "icono": "weight",
            "def": "Toneladas de macroinsumos descargadas y ejecutadas en el año (Callao y Chancay)."
          },
          {
            "label": "Toneladas por mes",
            "titulo": "Toneladas por mes",
            "valor": 73594,
            "unidad": "t",
            "nota": "Promedio mensual: toneladas del año ÷ 12.",
            "icono": "calendar",
            "def": "Toneladas ejecutadas en el año divididas entre 12 meses."
          }
        ],
        "bloques": [
          {
            "tipo": "split",
            "capitulo": "volumen",
            "pregunta": "¿Qué movemos?",
            "titulo": "Toneladas ejecutadas por producto",
            "unidad": "t",
            "partes": [
              {
                "label": "Maíz",
                "valor": 617316,
                "imagen": "assets/img/macroinsumos/maiz.jpg"
              },
              {
                "label": "Torta",
                "valor": 202091,
                "imagen": "assets/img/macroinsumos/soya.jpg"
              },
              {
                "label": "Fréjol",
                "valor": 64971,
                "imagen": "assets/img/macroinsumos/frejol.jpg"
              }
            ],
            "nota": "Toneladas ejecutadas al año · dashboard de Macroinsumos. Fotos de referencia (Wikimedia Commons): maíz, Danielgrad, CC BY-SA 3.0; soya y fréjol, USDA, dominio público."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Por dónde ingresa?",
            "titulo": "Toneladas manifestadas por puerto",
            "unidad": "t",
            "partes": [
              {
                "label": "Puerto Callao",
                "valor": 469453
              },
              {
                "label": "Puerto Chancay",
                "valor": 414925
              }
            ],
            "nota": "Toneladas al año · dashboard de Macroinsumos."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Pasa por almacén tercero?",
            "titulo": "Directo a planta vs. almacén tercero",
            "unidad": "t",
            "partes": [
              {
                "label": "Directo a planta",
                "valor": 53292
              },
              {
                "label": "Almacén tercero",
                "valor": 10866
              }
            ],
            "nota": "Volumen mensual del diagrama de red."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿A qué planta va?",
            "titulo": "Participación por planta de alimento",
            "unidad": "%",
            "partes": [
              {
                "label": "Planta Chancay",
                "valor": 59
              },
              {
                "label": "Planta Lurín",
                "valor": 41
              }
            ],
            "nota": "Porcentajes del PDF."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 22100000,
                "moneda": true
              },
              {
                "label": "Costo por tonelada",
                "valor": 21.05,
                "moneda": true,
                "decimales": 2
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 18,
                "unidad": "%",
                "nota": "Según el PDF"
              }
            ]
          }
        ],
        "pendientes": [
          "Viajes y kilómetros recorridos: no figuran en el PDF.",
          "Cobertura GPS / Segurtrack de la flota: no figura en el PDF."
        ],
        "area": "MACRO INSUMOS",
        "flota": {
          "unidades": 150,
          "composicion": [
            {
              "label": "Flota tercera (FT)",
              "valor": 150
            }
          ],
          "tipo": "Volquete / granelero",
          "detalle": "150 unidades · flota tercera",
          "imagen": "assets/img/flota/tolva-macroinsumos.jpg"
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "map-pin",
            "nombre": "Puertos Callao y Chancay",
            "desc": "Ingreso de macroinsumos por puerto.",
            "dato": "Callao 53% · Chancay 47%"
          },
          {
            "orden": 2,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Flota tercera.",
            "dato": "150 unidades"
          },
          {
            "orden": 3,
            "icono": "arrow-right",
            "nombre": "Directo a planta",
            "desc": "Del puerto a la planta, sin almacenaje intermedio.",
            "dato": "83% del volumen"
          },
          {
            "orden": 3,
            "icono": "warehouse",
            "nombre": "Almacén tercero",
            "desc": "Se almacena y luego se traslada a planta.",
            "dato": "17% del volumen"
          },
          {
            "orden": 4,
            "icono": "factory",
            "nombre": "Plantas de alimento",
            "desc": "Plantas Chancay y Lurín.",
            "dato": "Chancay 59% · Lurín 41%"
          }
        ]
      },
      "Almacén central": {
        "responsable": "Supervisores: Miguel Burgos / Eduardo Trujillo",
        "kpis": [
          {
            "label": "Toneladas despachadas",
            "titulo": "Toneladas despachadas",
            "valor": 5425,
            "unidad": "t",
            "nota": "Anual · dato validado por la jefatura.",
            "icono": "weight",
            "def": "Materiales e insumos despachados desde el almacén central en el año."
          },
          {
            "label": "Toneladas por mes",
            "titulo": "Toneladas por mes",
            "valor": 452.1,
            "unidad": "t",
            "nota": "Promedio mensual: toneladas del año ÷ 12.",
            "icono": "calendar",
            "def": "Toneladas despachadas en el año divididas entre 12 meses."
          },
          {
            "label": "Viajes realizados",
            "titulo": "Viajes realizados",
            "valor": 666,
            "unidad": "viajes",
            "nota": "Anual · dato validado por la jefatura.",
            "icono": "truck",
            "def": "Viajes realizados por la flota del almacén central en el año."
          },
          {
            "label": "Km recorridos",
            "titulo": "Km recorridos",
            "valor": 216533,
            "unidad": "km",
            "nota": "Anual · dato validado por la jefatura.",
            "icono": "route",
            "def": "Kilómetros recorridos por la flota del almacén central en el año."
          }
        ],
        "bloques": [
          {
            "tipo": "ranking",
            "capitulo": "canales",
            "pregunta": "¿A qué destinos atendemos?",
            "titulo": "Despachos por destino",
            "unidad": "t",
            "partes": [
              {
                "label": "Granjas reproductoras Norte",
                "valor": 870.5
              },
              {
                "label": "Granjas reproductoras Sur",
                "valor": 520.9
              },
              {
                "label": "Granjas de engorde Sur",
                "valor": 456.1
              },
              {
                "label": "Planta beneficio Huaral",
                "valor": 1221.8
              },
              {
                "label": "Planta beneficio Chincha",
                "valor": 508
              },
              {
                "label": "Almacenes y CDs",
                "valor": 133.2
              },
              {
                "label": "Granjas de engorde Norte",
                "valor": 539.8
              },
              {
                "label": "Granjas de engorde pavo",
                "valor": 221.4
              },
              {
                "label": "Granja ponedora",
                "valor": 289.9
              },
              {
                "label": "Planta procesados",
                "valor": 238.7
              },
              {
                "label": "Granjas reproductoras pavo",
                "valor": 92.1
              },
              {
                "label": "Planta incubación Norte",
                "valor": 103.4
              },
              {
                "label": "Planta alimento Lurín",
                "valor": 52.7
              },
              {
                "label": "Planta incubación Sur",
                "valor": 65.4
              },
              {
                "label": "Planta incubación Centro",
                "valor": 42
              },
              {
                "label": "Granjas de engorde cerdo",
                "valor": 44.8
              },
              {
                "label": "Planta alimento Chancay",
                "valor": 48.7
              },
              {
                "label": "Planta incubación pavo",
                "valor": 26.3
              },
              {
                "label": "Planta beneficio Cerdo",
                "valor": 2.4
              },
              {
                "label": "Centros Agris",
                "valor": 5.5
              },
              {
                "label": "Centro Productivo",
                "valor": 54
              }
            ],
            "sustantivo": "destino",
            "nota": "Toneladas despachadas por destino en el año (dato de la jefatura)."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 2987055,
                "moneda": true,
                "nota": "Incluye S/ 350 mil de INDECI"
              },
              {
                "label": "Costo por tonelada",
                "valor": 178,
                "moneda": true
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 1,
                "unidad": "%"
              }
            ]
          }
        ],
        "pendientes": [],
        "area": "ALMACEN CENTRAL",
        "flota": {
          "unidades": 7,
          "composicion": [
            {
              "label": "Flota propia (FP)",
              "valor": 2
            },
            {
              "label": "Alquilada",
              "valor": 5
            }
          ],
          "tipo": "Camión",
          "detalle": "7 unidades: 2 propias y 5 alquiladas",
          "imagen": "assets/img/flota/sf-almacen-central.jpg",
          "gps": 7
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "warehouse",
            "nombre": "Almacén central",
            "desc": "Recepción y almacenamiento de materiales e insumos.",
            "dato": ""
          },
          {
            "orden": 2,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Flota propia y alquilada.",
            "dato": "7 unidades · 666 viajes"
          },
          {
            "orden": 3,
            "icono": "flag",
            "nombre": "Destinos",
            "desc": "Granjas, plantas, almacenes y CDs.",
            "dato": "21 destinos"
          }
        ]
      }
    },
    "CHIMU": {
      "Pollo vivo": {
        "responsable": "José Obregoso / Clevex",
        "kpis": [
          {
            "label": "Pollos movilizados",
            "titulo": "Pollos movilizados",
            "valor": 32500000,
            "unidad": "pollos",
            "nota": "Anual (PDF).",
            "icono": "bird",
            "def": "Pollos vivos transportados de las ruedas (granjas de engorde) a clientes y planta de beneficio en el año."
          },
          {
            "label": "Toneladas transportadas",
            "titulo": "Toneladas transportadas",
            "valor": 91257,
            "unidad": "t",
            "nota": "Anual · dashboard de Chimu Aves vivas.",
            "icono": "weight",
            "def": "Peso de pollo vivo transportado a las zonas de venta y CBA en el año."
          },
          {
            "label": "Viajes realizados",
            "titulo": "Viajes realizados",
            "valor": 11798,
            "unidad": "viajes",
            "nota": "Anual · dashboard de Chimu Aves vivas.",
            "icono": "truck",
            "def": "Viajes de distribución de pollo vivo en el año."
          },
          {
            "label": "Km recorridos",
            "titulo": "Km recorridos",
            "valor": 5691030,
            "unidad": "km",
            "nota": "Anual · dashboard de Chimu Aves vivas.",
            "icono": "route",
            "def": "Kilómetros recorridos por la flota de pollo vivo en el año."
          }
        ],
        "bloques": [
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿A dónde va el pollo vivo?",
            "titulo": "Venta a clientes vs. planta de beneficio",
            "unidad": "pollos",
            "partes": [
              {
                "label": "Clientes (venta)",
                "valor": 24400000
              },
              {
                "label": "Plantas de beneficio (CBA)",
                "valor": 7749000
              }
            ],
            "nota": "Volumen anual del diagrama de red (PDF)."
          },
          {
            "tipo": "ranking",
            "capitulo": "canales",
            "pregunta": "¿A qué zonas llevamos el pollo vivo?",
            "titulo": "Toneladas por zona de venta",
            "unidad": "t",
            "partes": [
              {
                "label": "Piura",
                "valor": 21670.9
              },
              {
                "label": "CBA Trujillo",
                "valor": 18719.9
              },
              {
                "label": "Chiclayo",
                "valor": 18183.6
              },
              {
                "label": "Huaraz",
                "valor": 14473.8
              },
              {
                "label": "Tumbes",
                "valor": 7631.7
              },
              {
                "label": "Tarapoto",
                "valor": 6591.9
              },
              {
                "label": "Cajamarca",
                "valor": 3899.7
              },
              {
                "label": "Lima",
                "valor": 64.4
              }
            ],
            "sustantivo": "zona",
            "nota": "Toneladas al año · dashboard de Chimu Aves vivas."
          },
          {
            "tipo": "ranking",
            "capitulo": "canales",
            "pregunta": "¿Desde qué ruedas sale?",
            "titulo": "Pollos por rueda de engorde",
            "unidad": "pollos",
            "partes": [
              {
                "label": "Rueda Centro",
                "valor": 14100000
              },
              {
                "label": "Rueda Norte",
                "valor": 10749000
              },
              {
                "label": "Rueda Sur",
                "valor": 7300000
              }
            ],
            "sustantivo": "origen",
            "nota": "Volumen anual del diagrama de red (PDF)."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 20265683,
                "moneda": true,
                "nota": "Flete de distribución"
              },
              {
                "label": "Costo por km",
                "valor": 3.56,
                "moneda": true,
                "decimales": 2
              },
              {
                "label": "Costo por kg",
                "valor": 0.22,
                "moneda": true,
                "decimales": 2
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 47,
                "unidad": "%",
                "nota": "Según el PDF"
              }
            ]
          }
        ],
        "pendientes": [
          "Cobertura GPS / Segurtrack de la flota: no figura en el PDF."
        ],
        "area": "AVES VIVAS",
        "flota": {
          "unidades": 51,
          "composicion": [
            {
              "label": "Flota tercera (FT)",
              "valor": 51
            }
          ],
          "tipo": "Camión, semitrailer y trailer",
          "detalle": "33 camiones, 11 semitrailers y 7 trailers · flota tercera",
          "imagen": "assets/img/flota/pollo-vivo-trailer.jpg"
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "warehouse",
            "nombre": "Ruedas de engorde",
            "desc": "Rueda Norte, Centro y Sur.",
            "dato": "33% · 44% · 23%"
          },
          {
            "orden": 2,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Flota tercera.",
            "dato": "51 unidades · 11,798 viajes"
          },
          {
            "orden": 3,
            "icono": "store",
            "nombre": "Clientes",
            "desc": "Venta de pollo vivo.",
            "dato": "76% del volumen"
          },
          {
            "orden": 4,
            "icono": "factory",
            "nombre": "CBA Trujillo",
            "desc": "Centro de beneficio avícola.",
            "dato": "24% del volumen"
          }
        ]
      },
      "Pollo bebé": {
        "responsable": "José Obregoso / Clevex",
        "kpis": [
          {
            "label": "Pollitos movilizados",
            "titulo": "Pollitos movilizados",
            "valor": 64130720,
            "unidad": "pollitos",
            "nota": "Anual · dashboard de Chimu Pollo bebé.",
            "icono": "bird",
            "def": "Pollitos bebé transportados de las plantas de incubación a las ruedas en el año."
          },
          {
            "label": "Viajes realizados",
            "titulo": "Viajes realizados",
            "valor": 1371,
            "unidad": "viajes",
            "nota": "Anual · dashboard de Chimu Pollo bebé.",
            "icono": "truck",
            "def": "Viajes de pollitos desde las plantas de incubación en el año (1.11 viajes por día)."
          },
          {
            "label": "Km recorridos",
            "titulo": "Km recorridos",
            "valor": 300080,
            "unidad": "km",
            "nota": "Anual · dashboard de Chimu Pollo bebé.",
            "icono": "route",
            "def": "Kilómetros recorridos por la flota de pollo bebé en el año."
          }
        ],
        "bloques": [
          {
            "tipo": "monitoreo",
            "capitulo": "calidad",
            "pregunta": "¿Cómo cuidamos a los pollitos en el viaje?",
            "titulo": "Indicadores que se monitorean en cada viaje",
            "items": [
              {
                "label": "Entrega a tiempo (OTD)",
                "valor": 71,
                "unidad": "%",
                "meta": 90
              },
              {
                "label": "Uso de capacidad",
                "valor": 64,
                "unidad": "%",
                "meta": 72
              },
              {
                "label": "Temperatura de viaje",
                "valor": 0,
                "unidad": "°C",
                "min": 24,
                "max": 27
              },
              {
                "label": "Cumplimiento de temperatura de viaje",
                "valor": 0,
                "unidad": "%",
                "meta": 95
              }
            ],
            "nota": "Metas y rangos del dashboard de Chimu Pollo bebé."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Desde qué planta sale?",
            "titulo": "Participación por planta de incubación",
            "unidad": "pollitos",
            "partes": [
              {
                "label": "PI Trujillo",
                "valor": 53630962
              },
              {
                "label": "PI Chiclayo",
                "valor": 10499758
              }
            ],
            "nota": "Pollitos al año · dashboard de Chimu Pollo bebé."
          },
          {
            "tipo": "ranking",
            "capitulo": "canales",
            "pregunta": "¿A qué ruedas atendemos?",
            "titulo": "Pollitos por rueda de destino",
            "unidad": "pollitos",
            "partes": [
              {
                "label": "Rueda Norte",
                "valor": 26376000
              },
              {
                "label": "Rueda Sur",
                "valor": 19000000
              },
              {
                "label": "Rueda Centro",
                "valor": 16900000
              }
            ],
            "sustantivo": "rueda",
            "nota": "Volumen anual del diagrama de red (PDF)."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 2100000,
                "moneda": true
              },
              {
                "label": "Costo por pollito",
                "valor": 0.034,
                "moneda": true,
                "decimales": 3
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 5,
                "unidad": "%",
                "nota": "Según el PDF"
              }
            ]
          }
        ],
        "pendientes": [
          "Cobertura GPS / Segurtrack de la flota: no figura en el PDF."
        ],
        "area": "POLLO BB & HI",
        "flota": {
          "unidades": 6,
          "composicion": [
            {
              "label": "Flota propia (FP)",
              "valor": 3
            },
            {
              "label": "Renting",
              "valor": 3
            }
          ],
          "tipo": "Furgón",
          "detalle": "6 unidades: 3 propias y 3 en renting",
          "imagen": "assets/img/flota/pollo-bebe.jpg"
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "factory",
            "nombre": "Plantas de incubación",
            "desc": "PI Trujillo y PI Chiclayo.",
            "dato": "Trujillo 84% · Chiclayo 16%"
          },
          {
            "orden": 2,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Renting y flota propia.",
            "dato": "6 unidades · 1,371 viajes"
          },
          {
            "orden": 3,
            "icono": "warehouse",
            "nombre": "Ruedas de engorde",
            "desc": "Rueda Norte, Sur y Centro.",
            "dato": ""
          }
        ]
      },
      "Huevo incubable": {
        "responsable": "José Obregoso / Clevex",
        "kpis": [
          {
            "label": "Huevos incubables movilizados",
            "titulo": "Huevos incubables movilizados",
            "valor": 78000000,
            "unidad": "huevos",
            "nota": "Anual (PDF).",
            "icono": "egg",
            "def": "Huevos incubables transportados de las granjas reproductoras a las plantas de incubación en el año."
          }
        ],
        "bloques": [
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Desde qué granja sale?",
            "titulo": "Participación por granja reproductora",
            "unidad": "huevos",
            "partes": [
              {
                "label": "GR Sausal",
                "valor": 71100000
              },
              {
                "label": "GR Mocan",
                "valor": 6785000
              }
            ],
            "nota": "Volumen anual del diagrama de red (PDF)."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿A qué planta de incubación va?",
            "titulo": "Huevos por planta de destino",
            "unidad": "huevos",
            "partes": [
              {
                "label": "PI Trujillo",
                "valor": 77100000
              },
              {
                "label": "PI Chiclayo",
                "valor": 785000
              }
            ],
            "nota": "Volumen anual del diagrama de red (PDF)."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 611000,
                "moneda": true
              },
              {
                "label": "Costo por huevo incubable",
                "valor": 0.008,
                "moneda": true,
                "decimales": 3
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 2,
                "unidad": "%",
                "nota": "Según el PDF"
              }
            ]
          }
        ],
        "pendientes": [
          "Viajes y kilómetros recorridos: no figuran en el PDF.",
          "Cobertura GPS / Segurtrack de la flota: no figura en el PDF."
        ],
        "area": "POLLO BB & HI",
        "flota": {
          "unidades": 3,
          "composicion": [
            {
              "label": "Flota tercera (FT)",
              "valor": 3
            }
          ],
          "tipo": "Camión",
          "detalle": "3 unidades · flota tercera",
          "imagen": "assets/img/flota/huevo-incubable.jpg"
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "warehouse",
            "nombre": "Granjas reproductoras",
            "desc": "GR Sausal y GR Mocan.",
            "dato": "91% · 9%"
          },
          {
            "orden": 2,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Flota tercera.",
            "dato": "3 unidades"
          },
          {
            "orden": 3,
            "icono": "factory",
            "nombre": "Plantas de incubación",
            "desc": "PI Trujillo y PI Chiclayo.",
            "dato": ""
          }
        ]
      },
      "Alimento balanceado": {
        "responsable": "José Obregoso / Clevex",
        "kpis": [
          {
            "label": "Toneladas transportadas",
            "titulo": "Toneladas transportadas",
            "valor": 268000,
            "unidad": "t",
            "nota": "Anual (PDF).",
            "icono": "weight",
            "def": "Alimento balanceado transportado desde los molinos en el año."
          },
          {
            "label": "Viajes realizados",
            "titulo": "Viajes realizados",
            "valor": 10999,
            "unidad": "viajes",
            "nota": "Anual · dashboard de Chimu Alimento balanceado.",
            "icono": "truck",
            "def": "Viajes de la flota de alimento en el año: molino Trujillo 4,976, Milagro 3,306 y Sullana 2,717."
          },
          {
            "label": "Km recorridos",
            "titulo": "Km recorridos",
            "valor": 2160882,
            "unidad": "km",
            "nota": "Anual · dashboard de Chimu Alimento balanceado.",
            "icono": "route",
            "def": "Kilómetros recorridos por la flota de alimento en el año: molino Trujillo 57%, Sullana 25% y Milagro 18%."
          }
        ],
        "bloques": [
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Desde qué molino despachamos?",
            "titulo": "Participación por molino",
            "unidad": "%",
            "partes": [
              {
                "label": "Molino Trujillo",
                "valor": 49
              },
              {
                "label": "Molino Sullana",
                "valor": 32
              },
              {
                "label": "Molino Milagro",
                "valor": 19
              }
            ],
            "nota": "Porcentajes del PDF."
          },
          {
            "tipo": "ranking",
            "capitulo": "canales",
            "pregunta": "¿A dónde va el alimento?",
            "titulo": "Destinos del alimento balanceado",
            "unidad": "t",
            "partes": [
              {
                "label": "Rueda Sur",
                "valor": 117000
              },
              {
                "label": "Rueda Centro",
                "valor": 78000
              },
              {
                "label": "Rueda Norte",
                "valor": 46000
              },
              {
                "label": "GR Sausal",
                "valor": 18000
              },
              {
                "label": "GR Levante Facala",
                "valor": 4900
              },
              {
                "label": "GR Mocan",
                "valor": 1900
              }
            ],
            "sustantivo": "destino",
            "nota": "Volumen anual del diagrama de red (PDF)."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 13200000,
                "moneda": true
              },
              {
                "label": "Costo por tonelada",
                "valor": 49.31,
                "moneda": true,
                "decimales": 2
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 32,
                "unidad": "%",
                "nota": "Según el PDF"
              }
            ]
          }
        ],
        "pendientes": [
          "Cobertura GPS / Segurtrack de la flota: no figura en el PDF.",
          "Confirmar la composición de la flota de alimento (camiones, tractos y semitrailers)."
        ],
        "area": "ALIMENTO BALANCEADO",
        "flota": {
          "unidades": 30,
          "composicion": [
            {
              "label": "Semitrailer · flota propia (FP)",
              "valor": 23
            },
            {
              "label": "Semitrailer · flota tercera (FT)",
              "valor": 4
            },
            {
              "label": "Camión",
              "valor": 3
            }
          ],
          "tipo": "Tracto + semitrailer",
          "detalle": "3 camiones y 27 semitrailers (23 propios, 4 terceros); 27 tractos de flota tercera",
          "imagen": "assets/img/flota/granelera-alimento.jpg"
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "map-pin",
            "nombre": "Puertos y almacén tercero",
            "desc": "Paita y Salaverry.",
            "dato": ""
          },
          {
            "orden": 2,
            "icono": "factory",
            "nombre": "Molinos",
            "desc": "Milagro, Trujillo y Sullana.",
            "dato": "19% · 49% · 32%"
          },
          {
            "orden": 3,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Camiones y semitrailers.",
            "dato": "30 unidades · 10,999 viajes"
          },
          {
            "orden": 4,
            "icono": "warehouse",
            "nombre": "Granjas",
            "desc": "Ruedas de engorde y granjas reproductoras.",
            "dato": "6 destinos"
          }
        ]
      },
      "Macroinsumos": {
        "responsable": "José Obregoso / Clevex",
        "kpis": [
          {
            "label": "Toneladas ejecutadas",
            "titulo": "Toneladas ejecutadas",
            "valor": 254657,
            "unidad": "t",
            "nota": "Anual · dashboard de Chimu Macroinsumos.",
            "icono": "weight",
            "def": "Toneladas de macroinsumos recepcionadas en el año (Salaverry y Paita); 99.8% de lo manifestado."
          }
        ],
        "bloques": [
          {
            "tipo": "split",
            "capitulo": "volumen",
            "pregunta": "¿Qué movemos?",
            "titulo": "Toneladas ejecutadas por producto",
            "unidad": "t",
            "partes": [
              {
                "label": "Maíz",
                "valor": 191536,
                "imagen": "assets/img/macroinsumos/maiz.jpg"
              },
              {
                "label": "Soya",
                "valor": 63122,
                "imagen": "assets/img/macroinsumos/soya.jpg"
              }
            ],
            "nota": "Toneladas ejecutadas al año · dashboard de Chimu Macroinsumos. Fotos de referencia (Wikimedia Commons): maíz, Danielgrad, CC BY-SA 3.0; soya, USDA, dominio público."
          },
          {
            "tipo": "monitoreo",
            "capitulo": "calidad",
            "pregunta": "¿Cómo cuidamos la carga?",
            "titulo": "Merma máxima permitida por etapa",
            "items": [
              {
                "label": "Merma en travesía",
                "valor": 0,
                "unidad": "%",
                "max": 0.5
              },
              {
                "label": "Merma en almacén",
                "valor": 0,
                "unidad": "%",
                "max": 0.2
              },
              {
                "label": "Merma en transporte",
                "valor": 0,
                "unidad": "%",
                "max": 0.17
              }
            ],
            "nota": "Valores máximos permitidos · dashboard de Chimu Macroinsumos."
          },
          {
            "tipo": "split",
            "capitulo": "entregas",
            "pregunta": "¿Por qué puerto ingresa?",
            "titulo": "Toneladas manifestadas por puerto",
            "unidad": "t",
            "partes": [
              {
                "label": "Puerto Salaverry",
                "valor": 181189
              },
              {
                "label": "Puerto Paita",
                "valor": 73900
              }
            ],
            "nota": "Toneladas al año · dashboard de Chimu Macroinsumos."
          },
          {
            "tipo": "ranking",
            "capitulo": "canales",
            "pregunta": "¿En qué almacenes se recibe?",
            "titulo": "Ingresos por almacén",
            "unidad": "%",
            "partes": [
              {
                "label": "SATI",
                "valor": 29.97
              },
              {
                "label": "Transwat",
                "valor": 29.82
              },
              {
                "label": "ATSAC Paita",
                "valor": 28.76
              },
              {
                "label": "Altra",
                "valor": 11.45
              }
            ],
            "sustantivo": "almacén",
            "nota": "Participación en las toneladas ingresadas al año · dashboard de Chimu Macroinsumos."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 2279747,
                "moneda": true,
                "nota": "Transporte + almacenaje (descarga S/ 0)"
              },
              {
                "label": "Costo por tonelada",
                "valor": 8.95,
                "moneda": true,
                "decimales": 2
              },
              {
                "label": "Transporte",
                "valor": 1467481,
                "moneda": true
              },
              {
                "label": "Almacenaje",
                "valor": 812266,
                "moneda": true
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 12,
                "unidad": "%",
                "nota": "Según el PDF"
              }
            ]
          }
        ],
        "pendientes": [
          "Viajes y kilómetros recorridos: no figuran en el PDF.",
          "Cobertura GPS / Segurtrack de la flota: no figura en el PDF."
        ],
        "area": "MACRO INSUMOS",
        "flota": {
          "unidades": 18,
          "composicion": [
            {
              "label": "Flota tercera (FT)",
              "valor": 18
            }
          ],
          "tipo": "Volquete / granelero",
          "detalle": "18 unidades · flota tercera",
          "imagen": "assets/img/flota/tolva-macroinsumos.jpg"
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "map-pin",
            "nombre": "Puertos Salaverry y Paita",
            "desc": "Ingreso de macroinsumos por puerto.",
            "dato": "Salaverry 71% · Paita 29%"
          },
          {
            "orden": 2,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "Flota tercera.",
            "dato": "18 unidades"
          },
          {
            "orden": 3,
            "icono": "arrow-right",
            "nombre": "Directo a molino",
            "desc": "Del puerto al molino, sin almacenaje intermedio.",
            "dato": ""
          },
          {
            "orden": 3,
            "icono": "warehouse",
            "nombre": "Almacén tercero",
            "desc": "SATI, Transwat, ATSAC Paita y Altra; luego se traslada al molino.",
            "dato": ""
          },
          {
            "orden": 4,
            "icono": "factory",
            "nombre": "Molinos",
            "desc": "Milagro, Trujillo y Sullana.",
            "dato": ""
          }
        ]
      },
      "Almacén central": {
        "responsable": "Supervisor: Rolando Alvarado",
        "kpis": [
          {
            "label": "Toneladas despachadas",
            "titulo": "Toneladas despachadas",
            "valor": 1529,
            "unidad": "t",
            "nota": "Anual · dato validado por la jefatura.",
            "icono": "weight",
            "def": "Materiales e insumos despachados desde el almacén central en el año."
          },
          {
            "label": "Viajes realizados",
            "titulo": "Viajes realizados",
            "valor": 170,
            "unidad": "viajes",
            "nota": "Anual · dato validado por la jefatura.",
            "icono": "truck",
            "def": "Viajes realizados por la flota del almacén central en el año."
          },
          {
            "label": "Km recorridos",
            "titulo": "Km recorridos",
            "valor": 61733,
            "unidad": "km",
            "nota": "Anual · dato validado por la jefatura.",
            "icono": "route",
            "def": "Kilómetros recorridos por la flota del almacén central en el año."
          }
        ],
        "bloques": [
          {
            "tipo": "ranking",
            "capitulo": "canales",
            "pregunta": "¿A qué destinos atendemos?",
            "titulo": "Despachos por destino",
            "unidad": "t",
            "partes": [
              {
                "label": "Rueda Centro",
                "valor": 27.5
              },
              {
                "label": "Rueda Norte",
                "valor": 21.1
              },
              {
                "label": "PI Trujillo",
                "valor": 8.6
              },
              {
                "label": "GR Sausal",
                "valor": 7.9
              },
              {
                "label": "Rueda Sur",
                "valor": 6.5
              },
              {
                "label": "GR Levante Facala",
                "valor": 5.8
              },
              {
                "label": "GR Mocan",
                "valor": 3.4
              },
              {
                "label": "PI Chiclayo",
                "valor": 0.6
              },
              {
                "label": "Molino Sullana",
                "valor": 0.3
              },
              {
                "label": "Molino Trujillo",
                "valor": 0.2
              },
              {
                "label": "Molino Milagro",
                "valor": 0.1
              }
            ],
            "sustantivo": "destino",
            "nota": "Toneladas por destino al año (dato de la jefatura)."
          },
          {
            "tipo": "stats",
            "capitulo": "resultados",
            "pregunta": "¿Cuánto cuesta la operación?",
            "titulo": "Costo logístico anual",
            "items": [
              {
                "label": "Costo logístico anual",
                "valor": 210000,
                "moneda": true
              },
              {
                "label": "Costo por tonelada",
                "valor": 220,
                "moneda": true,
                "decimales": 1
              },
              {
                "label": "Peso en el costo logístico total",
                "valor": 1,
                "unidad": "%"
              }
            ]
          }
        ],
        "pendientes": [
          "Confirmar el tipo de flota de la unidad (la jefatura indica que no es flota tercera)."
        ],
        "area": "ALMACEN CENTRAL",
        "flota": {
          "unidades": 1,
          "composicion": [],
          "tipo": "Camión",
          "detalle": "1 unidad con GPS (4GFlota)",
          "imagen": "assets/img/flota/almacen-central.jpg",
          "gps": 1
        },
        "flujo": [
          {
            "orden": 1,
            "icono": "warehouse",
            "nombre": "Almacén central",
            "desc": "Recepción y almacenamiento.",
            "dato": ""
          },
          {
            "orden": 2,
            "icono": "truck",
            "nombre": "Transporte",
            "desc": "1 unidad con GPS (4GFlota).",
            "dato": "1 unidad · 170 viajes"
          },
          {
            "orden": 3,
            "icono": "flag",
            "nombre": "Destinos",
            "desc": "Ruedas, plantas, molinos y granjas.",
            "dato": "11 destinos"
          }
        ]
      },
      "Cerdo vivo": {
        "noAplica": true
      },
      "Pavo vivo": {
        "noAplica": true
      }
    }
  }
};
