import { CategoriaReceta, NivelDificultad, type Receta } from "../Type/type";

export const recetasEjemplo: Receta[] = [
  {
    id: "rec001",
    nombre: "Pasta Carbonara",
    ingredientes: [
      "400g de espagueti",
      "200g de panceta o tocino",
      "3 huevos grandes",
      "100g de queso parmesano rallado",
      "Sal y pimienta negra al gusto",
      "2 dientes de ajo"
    ],
    pasos: [
      "Cocinar la pasta en agua con sal hasta que esté al dente",
      "Cortar la panceta en cubitos pequeños",
      "Freír la panceta hasta que esté dorada y crujiente",
      "Batir los huevos con el queso parmesano",
      "Escurrir la pasta y mezclar con la panceta",
      "Agregar la mezcla de huevo y remover rápidamente",
      "Servir con más queso y pimienta negra"
    ],
    dificultad: NivelDificultad.Facil,
    tiempoPreparacionMinutos: 30,
    esPublica: true,
    usuarioIdCreador: "user123",
    fechaCreacion: "2024-11-10T10:30:00Z",
    emoji: "🍝",
    categoria: CategoriaReceta.Italiana
  },
  {
    id: "rec002",
    nombre: "Tacos al Pastor",
    ingredientes: [
      "1kg de carne de cerdo",
      "3 chiles guajillo",
      "1 piña mediana",
      "1 cebolla grande",
      "Cilantro fresco",
      "Tortillas de maíz",
      "Jugo de 2 naranjas",
      "Achiote y especias"
    ],
    pasos: [
      "Marinar la carne con chiles, achiote y jugo de naranja por 4 horas",
      "Cortar la piña en rodajas",
      "Asar la carne marinada a fuego alto",
      "Picar la carne finamente",
      "Calentar las tortillas",
      "Servir con cebolla, cilantro y piña"
    ],
    dificultad: NivelDificultad.Media,
    tiempoPreparacionMinutos: 300,
    esPublica: true,
    usuarioIdCreador: "user456",
    fechaCreacion: "2024-11-12T15:20:00Z",
    emoji: "🌮",
    categoria: CategoriaReceta.Mexicana
  },
  {
    id: "rec003",
    nombre: "Tiramisú",
    ingredientes: [
      "500g de queso mascarpone",
      "6 huevos",
      "300ml de café expreso",
      "200g de bizcochos de soletilla",
      "100g de azúcar",
      "Cacao en polvo",
      "Licor amaretto (opcional)"
    ],
    pasos: [
      "Separar las yemas de las claras de huevo",
      "Batir las yemas con el azúcar hasta que estén cremosas",
      "Agregar el mascarpone a las yemas y mezclar",
      "Batir las claras a punto de nieve",
      "Incorporar las claras a la mezcla con movimientos envolventes",
      "Preparar café expreso y dejarlo enfriar",
      "Mojar los bizcochos en el café",
      "Montar capas alternadas de bizcocho y crema",
      "Refrigerar por 4 horas",
      "Espolvorear cacao antes de servir"
    ],
    dificultad: NivelDificultad.Media,
    tiempoPreparacionMinutos: 45,
    esPublica: true,
    usuarioIdCreador: "user789",
    fechaCreacion: "2024-11-13T09:15:00Z",
    emoji: "🍰",
    categoria: CategoriaReceta.Postres
  },
  {
    id: "rec004",
    nombre: "Paella Valenciana",
    ingredientes: [
      "400g de arroz bomba",
      "1 pollo troceado",
      "300g de conejo",
      "200g de judías verdes",
      "150g de garrofón",
      "2 tomates maduros",
      "Azafrán",
      "Aceite de oliva",
      "Sal y pimentón",
      "1 litro de caldo"
    ],
    pasos: [
      "Sofreír el pollo y el conejo en aceite de oliva",
      "Añadir las judías verdes y el garrofón",
      "Agregar el tomate rallado y el pimentón",
      "Incorporar el caldo caliente y el azafrán",
      "Cuando hierva, añadir el arroz",
      "Cocinar a fuego fuerte 10 minutos",
      "Bajar el fuego y cocinar 8 minutos más",
      "Dejar reposar 5 minutos antes de servir"
    ],
    dificultad: NivelDificultad.Dificil,
    tiempoPreparacionMinutos: 90,
    esPublica: true,
    usuarioIdCreador: "user101",
    fechaCreacion: "2024-11-08T18:45:00Z",
    emoji: "🥘",
    categoria: CategoriaReceta.Española
  },
  {
    id: "rec005",
    nombre: "Sushi Roll California",
    ingredientes: [
      "300g de arroz para sushi",
      "4 láminas de alga nori",
      "200g de surimi",
      "1 aguacate maduro",
      "1 pepino",
      "Semillas de sésamo",
      "Vinagre de arroz",
      "Salsa de soja",
      "Wasabi y jengibre"
    ],
    pasos: [
      "Cocinar el arroz y mezclarlo con vinagre de arroz",
      "Dejar enfriar el arroz",
      "Cortar el aguacate, pepino y surimi en tiras",
      "Colocar alga nori sobre esterilla de bambú",
      "Extender arroz sobre el alga",
      "Colocar relleno en el centro",
      "Enrollar firmemente con la esterilla",
      "Cortar en 8 piezas",
      "Decorar con sésamo",
      "Servir con soja, wasabi y jengibre"
    ],
    dificultad: NivelDificultad.Media,
    tiempoPreparacionMinutos: 60,
    esPublica: true,
    usuarioIdCreador: "user202",
    fechaCreacion: "2024-11-14T12:00:00Z",
    emoji: "🍣",
    categoria: CategoriaReceta.Japonesa
  },
  {
    id: "rec006",
    nombre: "Hamburguesa Gourmet",
    ingredientes: [
      "500g de carne molida de res",
      "4 panes de hamburguesa artesanales",
      "4 lonchas de queso cheddar",
      "Lechuga fresca",
      "Tomate en rodajas",
      "Cebolla caramelizada",
      "Pepinillos",
      "Salsa especial (mayonesa, ketchup, mostaza)",
      "Tocino crujiente"
    ],
    pasos: [
      "Formar 4 hamburguesas con la carne, sal y pimienta",
      "Caramelizar la cebolla en sartén con un poco de azúcar",
      "Cocinar el tocino hasta que esté crujiente",
      "Asar las hamburguesas 4 minutos por lado",
      "Agregar queso en el último minuto",
      "Tostar los panes",
      "Preparar la salsa mezclando mayonesa, ketchup y mostaza",
      "Montar: pan, salsa, lechuga, hamburguesa, queso, cebolla, tocino, tomate",
      "Servir con papas fritas"
    ],
    dificultad: NivelDificultad.Facil,
    tiempoPreparacionMinutos: 35,
    esPublica: true,
    usuarioIdCreador: "user303",
    fechaCreacion: "2024-11-11T14:30:00Z",
    emoji: "🍔",
    categoria: CategoriaReceta.Americana
  },
  {
    id: "rec007",
    nombre: "Ramen Japonés",
    ingredientes: [
      "200g de fideos ramen",
      "1 litro de caldo de pollo",
      "2 pechugas de pollo",
      "2 huevos",
      "Cebollín picado",
      "Brotes de bambú",
      "Alga nori",
      "Pasta de miso",
      "Salsa de soja",
      "Aceite de sésamo"
    ],
    pasos: [
      "Preparar el caldo de pollo con miso y soja",
      "Cocinar las pechugas y cortarlas en láminas",
      "Hervir los huevos 6 minutos para que queden semi-blandos",
      "Cocinar los fideos según instrucciones",
      "Calentar el caldo hasta hervir",
      "Colocar fideos en bowl hondo",
      "Verter el caldo caliente",
      "Decorar con pollo, huevo, cebollín, bambú y alga",
      "Servir inmediatamente bien caliente"
    ],
    dificultad: NivelDificultad.Media,
    tiempoPreparacionMinutos: 50,
    esPublica: true,
    usuarioIdCreador: "user404",
    fechaCreacion: "2024-11-09T19:00:00Z",
    emoji: "🍜",
    categoria: CategoriaReceta.Japonesa
  },
  {
    id: "rec008",
    nombre: "Brownie de Chocolate",
    ingredientes: [
      "200g de chocolate negro",
      "150g de mantequilla",
      "200g de azúcar",
      "3 huevos",
      "100g de harina",
      "50g de nueces picadas",
      "1 cucharadita de vainilla",
      "Una pizca de sal"
    ],
    pasos: [
      "Precalentar el horno a 180°C",
      "Derretir el chocolate con la mantequilla a baño maría",
      "Batir los huevos con el azúcar hasta que estén espumosos",
      "Mezclar el chocolate derretido con los huevos",
      "Agregar la harina tamizada y la sal",
      "Incorporar las nueces y la vainilla",
      "Verter en molde engrasado",
      "Hornear 25-30 minutos",
      "Dejar enfriar antes de cortar"
    ],
    dificultad: NivelDificultad.Facil,
    tiempoPreparacionMinutos: 45,
    esPublica: false,
    usuarioIdCreador: "user123",
    fechaCreacion: "2024-11-15T16:20:00Z",
    emoji: "🍫",
    categoria: CategoriaReceta.Postres
  },
  {
    id: "rec009",
    nombre: "Ceviche Peruano",
    ingredientes: [
      "500g de pescado blanco fresco",
      "Jugo de 10 limones",
      "1 cebolla morada",
      "1 ají limo",
      "Cilantro fresco",
      "Sal y pimienta",
      "Camote cocido",
      "Choclo desgranado",
      "Lechuga"
    ],
    pasos: [
      "Cortar el pescado en cubos pequeños",
      "Cortar la cebolla en juliana fina",
      "Picar el ají y el cilantro finamente",
      "Mezclar el pescado con jugo de limón",
      "Agregar sal, cebolla, ají y cilantro",
      "Dejar marinar 10-15 minutos en refrigerador",
      "Servir sobre hojas de lechuga",
      "Acompañar con camote y choclo"
    ],
    dificultad: NivelDificultad.Facil,
    tiempoPreparacionMinutos: 25,
    esPublica: true,
    usuarioIdCreador: "user505",
    fechaCreacion: "2024-11-07T11:45:00Z",
    emoji: "🐟",
    categoria: CategoriaReceta.Peruana
  },
  {
    id: "rec010",
    nombre: "Pizza Margarita",
    ingredientes: [
      "500g de harina de trigo",
      "300ml de agua tibia",
      "10g de levadura fresca",
      "Sal y aceite de oliva",
      "400g de salsa de tomate",
      "300g de mozzarella",
      "Hojas de albahaca fresca",
      "Orégano"
    ],
    pasos: [
      "Disolver la levadura en agua tibia",
      "Mezclar harina, sal, agua con levadura y aceite",
      "Amasar 10 minutos hasta obtener masa elástica",
      "Dejar reposar cubierta por 1 hora",
      "Estirar la masa en forma circular",
      "Extender la salsa de tomate",
      "Agregar mozzarella en trozos",
      "Hornear a 250°C por 10-12 minutos",
      "Decorar con albahaca fresca al salir",
      "Servir caliente"
    ],
    dificultad: NivelDificultad.Media,
    tiempoPreparacionMinutos: 120,
    esPublica: true,
    usuarioIdCreador: "user606",
    fechaCreacion: "2024-11-06T13:30:00Z",
    emoji: "🍕",
    categoria: CategoriaReceta.Italiana
  }
];