// Erizo Awards — Base de datos histórica (2018–2026) y lógica interactiva
const awardsDB = [
      // 2026
      { year: 2026, name: "ZETA", cat: "Mejor Personaje de PES 2013" },
      { year: 2026, name: "RETORTITA", cat: "Mejor Streamer" },
      { year: 2026, name: "RIVER PLATE", cat: "Mejor Hatewatch (River 2 - Belgrano 3)" },
      { year: 2026, name: "COREANITO", cat: "Mejor Tiktoker" },
      { year: 2026, name: "ESCOPETA JOHNSON", cat: "Mejor artista musical" },
      { year: 2026, name: "SANTA KROOS", cat: "Peor jugador de Haxball" },
      { year: 2026, name: "JRR", cat: "Mejor jugador de Haxball" },
      { year: 2026, name: "LA PROFE SIL", cat: "Mejor integrante nuevo" },
      { year: 2026, name: "HALA", cat: "Mejor visita" },
      { year: 2026, name: "CAMIPAS", cat: "Mejor extranjero" },
      { year: 2026, name: "ZETA", cat: "Mejor Venezolano" },
      { year: 2026, name: "VICKY RABANAL", cat: "Mejor Mascota (Félix)" },
      { year: 2026, name: "LA PROFE SIL", cat: "Mejor hincha no bover" },
      { year: 2026, name: "KEV", cat: "Momento Random" },
      { year: 2026, name: "PICLES", cat: "Momento Random" },
      { year: 2026, name: "CARO LAVALLE", cat: "Momento Random" },
      { year: 2026, name: "KEV", cat: "F Moment" },
      { year: 2026, name: "RUSITO ASSAD", cat: "Momento incomodo" },
      { year: 2026, name: "CARO LAVALLE", cat: "Mensaje Random" },
      { year: 2026, name: "CARO LAVALLE", cat: "Gaga del año" },
      { year: 2026, name: "MARINA BABINA", cat: "Momento cute" },
      { year: 2026, name: "JRR", cat: "Mejor Spam" },
      { year: 2026, name: "CARO LAVALLE", cat: "Mejor rivalidad" },
      { year: 2026, name: "LOLA DOMÍNGUEZ", cat: "Mejor rivalidad" },
      { year: 2026, name: "BRUNI", cat: "Fantasma del Año" },
      { year: 2026, name: "KEV", cat: "Claudia Cardenas Day" },
      { year: 2026, name: "LOLA DOMÍNGUEZ", cat: "Mejor agresión liviana" },
      { year: 2026, name: "LUCIANA", cat: "Mejor emprendimiento" },
      { year: 2026, name: "MORRO", cat: "Mejor respuesta" },
      { year: 2026, name: "CLAUDIA CÁRDENAS", cat: "Mejor saludo de cumpleaños" },
      { year: 2026, name: "RUSITO ASSAD", cat: "ERIZO SEH" },
      { year: 2026, name: "EL EX PELADO DE LA PROFE SIL", cat: "Más odiado que no está en el grupo" },
      { year: 2026, name: "EL PADRE DE ZETA", cat: "Más querido que no está en el grupo" },
      { year: 2026, name: "JRR", cat: "Pajerazo del año" },
      { year: 2026, name: "CARO LAVALLE", cat: "Pajeraza del año" },
      { year: 2026, name: "ZETA", cat: "Más autista masculino" },
      { year: 2026, name: "CARO LAVALLE", cat: "Más autista femenino" },
      { year: 2026, name: "ZETA", cat: "Violin del año" },
      { year: 2026, name: "KEV", cat: "Mufasa del año" },
      { year: 2026, name: "ZETA", cat: "Más odiado" },
      { year: 2026, name: "WING", cat: "Más odiado" },
      { year: 2026, name: "CAMIPAS", cat: "Más odiada del grupo" },
      { year: 2026, name: "LA PROFE SIL", cat: "Mejor Flequillo" },
      { year: 2026, name: "PICLES", cat: "Mejor Peinado" },
      { year: 2026, name: "CANDE", cat: "Mejor tren inferior" },
      { year: 2026, name: "FRANCO (SAMUEL ERECTO)", cat: "Mejor gordo" },
      { year: 2026, name: "CAMIPAS", cat: "Mejor bailarina" },
      { year: 2026, name: "CANDE", cat: "Mejor deportista" },
      { year: 2026, name: "PICLES", cat: "Mejor pareja" },
      { year: 2026, name: "CARO LAVALLE", cat: "Mejor pareja" },
      { year: 2026, name: "MORRO", cat: "Más gracioso" },
      { year: 2026, name: "CANDE", cat: "Más graciosa" },
      { year: 2026, name: "LUCIANA", cat: "Más linda" },
      { year: 2026, name: "AUGUSTO", cat: "Más lindo" },
      { year: 2026, name: "DELPO", cat: "Erizo consuelo" },
      { year: 2026, name: "MACA", cat: "Erizo consolador" },
      { year: 2026, name: "CANDE", cat: "Erizo a la mejor integrante" },
      { year: 2026, name: "PICLES", cat: "Más fisura masculino" },
      { year: 2026, name: "CANDE", cat: "Más fisura femenino" },
      { year: 2026, name: "MORRO", cat: "Erizo al mejor Integrante" },
      // 2025
      { year: 2025, name: "WING", cat: "Mejor Integrante" },
      { year: 2025, name: "MACA", cat: "Mejor Integrante" },
      { year: 2025, name: "WING", cat: "Mejor Spam" },
      { year: 2025, name: "WING", cat: "Mufasa del año" },
      { year: 2025, name: "WING", cat: "Más Odiado" },
      { year: 2025, name: "JULIETA", cat: "Mejor integrante nuevo" },
      { year: 2025, name: "JULIETA", cat: "Mejor Pareja" },
      { year: 2025, name: "COREANITO", cat: "Mejor Pareja" },
      { year: 2025, name: "JULIETA", cat: "Pajeraza" },
      { year: 2025, name: "JRR", cat: "Pajerazo" },
      { year: 2025, name: "JULIETA", cat: "Más Linda" },
      { year: 2025, name: "AYOVI", cat: "Mejor Jugador PES 6" },
      { year: 2025, name: "AYOVI", cat: "Mejor Hincha NO Bover" },
      { year: 2025, name: "AYOVI", cat: "F Moment" },
      { year: 2025, name: "CARO LAVALLE", cat: "Mejor Rivalidad" },
      { year: 2025, name: "NAHIR", cat: "Mejor Rivalidad" },
      { year: 2025, name: "CARO LAVALLE", cat: "Más Autista" },
      { year: 2025, name: "MORRO", cat: "Más Autista" },
      { year: 2025, name: "CARO LAVALLE", cat: "Más Odiada" },
      { year: 2025, name: "NAHIR", cat: "Mensaje Random" },
      { year: 2025, name: "NAHIR", cat: "Más Depresiva" },
      { year: 2025, name: "MACA", cat: "Más Graciosa" },
      { year: 2025, name: "MORRO", cat: "Más Gracioso" },
      { year: 2025, name: "COREANITO", cat: "Mejor Streamer" },
      { year: 2025, name: "JRR", cat: "Mejor Jugador Haxball" },
      { year: 2025, name: "ANANÁ", cat: "Prime del año" },
      { year: 2025, name: "ANANÁ", cat: "Momento Random" },
      { year: 2025, name: "ANANÁ", cat: "Mejor Mascota (Hanna)" },
      { year: 2025, name: "KEV", cat: "Mejor Respuesta" },
      { year: 2025, name: "HECTOR", cat: "Mejor Gordo" },
      { year: 2025, name: "BRUNI", cat: "Erizo Nobel de la Paz" },
      { year: 2025, name: "AGUATERO", cat: "Peor Jugador Haxball" },
      { year: 2025, name: "CAMIPAS", cat: "Erizo del Futuro" },
      { year: 2025, name: "RETORIKO", cat: "Mejor Extranjero" },
      { year: 2025, name: "MAURIPAL", cat: "Momento Incomodo" },
      { year: 2025, name: "REXONA", cat: "Más fantasma" },
      { year: 2025, name: "NAZA", cat: "Erizo SEH al Más Homosexual" },
      { year: 2025, name: "AUGUSTO", cat: "Más Lindo" },
      { year: 2025, name: "RUSITO ASSAD", cat: "Erizo Consuelo" },
      { year: 2025, name: "PATO", cat: "Más Fisura" },
      { year: 2025, name: "CANDE", cat: "Más Fisura" },
      { year: 2025, name: "ESCOPETA JOHNSON", cat: "Mejor Evento" },
      { year: 2025, name: "JAVIERA", cat: "Visita del Año" },
      { year: 2025, name: "SEGUNDO CASTILLO", cat: "Mejor Negro" },
      { year: 2025, name: "ROJAS WALEN", cat: "Más odiado (No grupo)" },
      { year: 2025, name: "WINGSITO ASSAD", cat: "Más querido (No grupo)" },
      { year: 2025, name: "PLATO", cat: "Mejor Juego" },
      { year: 2025, name: "BOCA JUNIORS", cat: "Mejor Hatewatch" },
      { year: 2025, name: "ALIANZA LIMA", cat: "Mejor Hatewatch" },
      { year: 2025, name: "MILANESAS", cat: "Mejor Comida" },
      // 2024
      { year: 2024, name: "MORRO", cat: "Mejor Integrante" },
      { year: 2024, name: "MORRO", cat: "Mejor jugador de PES 6" },
      { year: 2024, name: "NAZA", cat: "Gasto boludo del año" },
      { year: 2024, name: "HALA", cat: "Mejor visita" },
      { year: 2024, name: "PES 6", cat: "Mejor juego" },
      { year: 2024, name: "NEUER", cat: "Mejor arquero" },
      { year: 2024, name: "EL PERRO DE NIKHO", cat: "Mejor spam" },
      { year: 2024, name: "WING", cat: "Mejor hincha no bover" },
      { year: 2024, name: "ICARDI", cat: "Erizo SEH al más homosexual" },
      { year: 2024, name: "MORRO", cat: "Mejor pareja" },
      { year: 2024, name: "AYOVI", cat: "Mejor pareja" },
      { year: 2024, name: "AUGUSTO", cat: "Más lindo" },
      { year: 2024, name: "REXONA", cat: "Más fantasma" },
      { year: 2024, name: "AUGUSTO", cat: "Momento random" },
      { year: 2024, name: "LUCIANA", cat: "Más linda" },
      { year: 2024, name: "RODRI", cat: "Mejor rivalidad" },
      { year: 2024, name: "TEFA", cat: "Mejor rivalidad" },
      { year: 2024, name: "SANTA KROOS", cat: "Peor jugador de haxball" },
      { year: 2024, name: "ANANÁ", cat: "Mejor integrante nuevo" },
      { year: 2024, name: "PES UNITED", cat: "F Moment" },
      { year: 2024, name: "CANDROXZ", cat: "Mejor streamer" },
      { year: 2024, name: "MÁGICO", cat: "Mejor jugador de Haxball" },
      { year: 2024, name: "WING", cat: "Más odiado" },
      { year: 2024, name: "RUSITO ASSAD", cat: "Mejor clip (Preso)" },
      { year: 2024, name: "RETORIKO", cat: "Mejor extranjero" },
      { year: 2024, name: "RUSITO ASSAD", cat: "Mejor personaje SAMP" },
      { year: 2024, name: "SANTA KROOS", cat: "Pajerazo" },
      { year: 2024, name: "SANTA KROOS", cat: "Más depresivo" },
      { year: 2024, name: "LIGA RS BOLIVIA", cat: "Peor evento" },
      { year: 2024, name: "MÁGICO", cat: "Mejor fichaje" },
      { year: 2024, name: "PEDRINHO", cat: "Más querido (No grupo)" },
      { year: 2024, name: "NESTORVIVE", cat: "Más querido (No grupo)" },
      { year: 2024, name: "LANZINI", cat: "Más odiado (No grupo)" },
      { year: 2024, name: "ESCOPETA JOHNSON", cat: "Mejor artista" },
      { year: 2024, name: "KEV", cat: "Mufasa" },
      { year: 2024, name: "SANGUCHE", cat: "Mejor comida" },
      { year: 2024, name: "JRR", cat: "Erizo consuelo" },
      // 2023
      { year: 2023, name: "KEV", cat: "Mejor Integrante" },
      { year: 2023, name: "ICARDI", cat: "Gasto más boludo" },
      { year: 2023, name: "MORRO", cat: "Mejor Jugador PES" },
      { year: 2023, name: "PACHANO", cat: "Visita del año" },
      { year: 2023, name: "PES 6", cat: "Juego ajeno a Haxball" },
      { year: 2023, name: "RUSITO ASSAD", cat: "Evento del año (Mundialitos)" },
      { year: 2023, name: "GONZALO CRAIG", cat: "Spam" },
      { year: 2023, name: "WING", cat: "Hincha No Bover" },
      { year: 2023, name: "RUSITO ASSAD", cat: "Erizo SEH del año" },
      { year: 2023, name: "MORRO", cat: "Pareja del año" },
      { year: 2023, name: "AYOVI", cat: "Pareja del año" },
      { year: 2023, name: "HECTOR", cat: "Más Lindo" },
      { year: 2023, name: "REXONA", cat: "Más fantasma" },
      { year: 2023, name: "QUARTA", cat: "Momento Random" },
      { year: 2023, name: "SANTA KROOS", cat: "Peor Jugador Haxball" },
      { year: 2023, name: "GISE LA DEL EMOJI", cat: "Más Linda" },
      { year: 2023, name: "OTRA GISE", cat: "Rivalidad del año" },
      { year: 2023, name: "AILEN", cat: "Rivalidad del año" },
      { year: 2023, name: "COREANITO", cat: "Mejor Integrante Nuevo" },
      { year: 2023, name: "UVITA", cat: "Más Depresivo" },
      { year: 2023, name: "BRUNI", cat: "Mufasa del año" },
      { year: 2023, name: "MARTIN ASSAD", cat: "Peor Nick" },
      { year: 2023, name: "CANADA", cat: "Más Odiado (No grupo)" },
      { year: 2023, name: "ESE EKIS", cat: "Más Querido (No grupo)" },
      { year: 2023, name: "AILEN", cat: "Deportista del año" },
      { year: 2023, name: "HECTOR", cat: "Mejor Extranjero" },
      { year: 2023, name: "ZETA", cat: "F Moment" },
      { year: 2023, name: "SANTA KROOS", cat: "Más Odiado del grupo" },
      { year: 2023, name: "MAGGIE GREENE", cat: "Personaje Histórico" },
      { year: 2023, name: "BOCA JUNIORS", cat: "Domado del año" },
      { year: 2023, name: "JRR", cat: "Mejor Jugador de Hax" },
      { year: 2023, name: "LUCIANA", cat: "Erizo Especial" },
      { year: 2023, name: "PIZZA", cat: "Comida del año" },
      { year: 2023, name: "DELPO", cat: "Erizo Consuelo" },
      // 2022
      { year: 2022, name: "HAMBURGUESA", cat: "Mejor Comida" },
      { year: 2022, name: "RUSITO ASSAD", cat: "Mejor mapa de Hax (Mundialito)" },
      { year: 2022, name: "MORRO", cat: "Mejor DT OSM" },
      { year: 2022, name: "JRR", cat: "Mejor jugador de PES 6" },
      { year: 2022, name: "UNA ANGOLEÑA", cat: "Mejor visita" },
      { year: 2022, name: "RUSITO ASSAD", cat: "F Moment" },
      { year: 2022, name: "PLATO", cat: "Mejor juego" },
      { year: 2022, name: "LEO GODOY", cat: "Gasto boludo" },
      { year: 2022, name: "BRUNI", cat: "Peor jugador de Hax" },
      { year: 2022, name: "PICLES", cat: "Mejor hincha no bover" },
      { year: 2022, name: "ICARDI", cat: "Más homosexual" },
      { year: 2022, name: "MORRO", cat: "Pareja del año" },
      { year: 2022, name: "AYOVI", cat: "Pareja del año" },
      { year: 2022, name: "REXONA", cat: "Más fantasma" },
      { year: 2022, name: "AUGUSTO", cat: "Momento random" },
      { year: 2022, name: "BARQUITO", cat: "Personalidad del año" },
      { year: 2022, name: "MACA", cat: "Más linda" },
      { year: 2022, name: "HUEVO ACUÑA", cat: "Mejor sticker" },
      { year: 2022, name: "AUGUSTO", cat: "Mejor Rivalidad" },
      { year: 2022, name: "LEO GODOY", cat: "Mejor Rivalidad" },
      { year: 2022, name: "LEO GODOY", cat: "Mejor integrante nuevo" },
      { year: 2022, name: "RAMMA", cat: "Domado del año" },
      { year: 2022, name: "BEN PENETRON", cat: "Más querido (No grupo)" },
      { year: 2022, name: "KEV", cat: "Mejor alter ego" },
      { year: 2022, name: "LOMELINO", cat: "Más odiado (No grupo)" },
      { year: 2022, name: "JRR", cat: "Mejor jugador de Hax" },
      { year: 2022, name: "REXONA", cat: "Más odiado" },
      { year: 2022, name: "JRR", cat: "Mejor Integrante" },
      // 2021
      { year: 2021, name: "RUSITO ASSAD", cat: "Mejor creador de mapas" },
      { year: 2021, name: "SAVANT", cat: "Más odiado (No grupo)" },
      { year: 2021, name: "LOMELINO", cat: "Más odiado (Grupo)" },
      { year: 2021, name: "ICARDI", cat: "F Moment" },
      { year: 2021, name: "AYOVI", cat: "Más lindo del grupo" },
      { year: 2021, name: "RUSITO ASSAD", cat: "Más depresivo" },
      { year: 2021, name: "MORRO", cat: "Mejor jugador de PES 6" },
      { year: 2021, name: "KWEENOFLOSERS", cat: "Respuesta del año" },
      { year: 2021, name: "AYOVI", cat: "Mejor pareja" },
      { year: 2021, name: "MORRO", cat: "Mejor pareja" },
      { year: 2021, name: "PICLES", cat: "Mejor integrante nuevo" },
      { year: 2021, name: "AYOVI", cat: "Mensaje random del año" },
      { year: 2021, name: "KEV", cat: "Mejor rivalidad" },
      { year: 2021, name: "LOS BRAZUCAS", cat: "Mejor rivalidad" },
      { year: 2021, name: "AILEN", cat: "Más fantasma" },
      { year: 2021, name: "KAKA", cat: "Mejor jugador de Haxball" },
      { year: 2021, name: "KEV", cat: "Mejor Integrante" },
      // 2020
      { year: 2020, name: "FOOTBALL TEAM GAME", cat: "Mejor juego/app externa" },
      { year: 2020, name: "MATEROS", cat: "Domado del año" },
      { year: 2020, name: "ZETA", cat: "Ojalá no vuelvas más" },
      { year: 2020, name: "RUSITO ASSAD", cat: "Mejor Host (Canchas raras)" },
      { year: 2020, name: "PES UNITED", cat: "Mejor equipo del año" },
      { year: 2020, name: "PHYWHY", cat: "Mejor visita del año" },
      { year: 2020, name: "AUGUSTO", cat: "Mensaje Random" },
      { year: 2020, name: "ENZO PEREZ", cat: "Peor fichaje" },
      { year: 2020, name: "EL CHOLO", cat: "Mejor fichaje" },
      { year: 2020, name: "RUSITO ASSAD", cat: "Mejor Rivalidad" },
      { year: 2020, name: "EL RUSITO", cat: "Mejor Rivalidad" },
      { year: 2020, name: "USU", cat: "F Moment" },
      { year: 2020, name: "LOMELINO", cat: "Más lindo" },
      { year: 2020, name: "EL CHOLO", cat: "Más querido (No grupo)" },
      { year: 2020, name: "RETORIKO", cat: "Mejor miembro nuevo" },
      { year: 2020, name: "KAKA", cat: "Mejor respuesta" },
      { year: 2020, name: "PATO", cat: "Más fantasma" },
      { year: 2020, name: "KAKA", cat: "Mejor jugador Futsal x7" },
      { year: 2020, name: "KEV", cat: "Mejor jugador de RS" },
      { year: 2020, name: "KEV", cat: "Pareja del año" },
      { year: 2020, name: "AUGUSTO", cat: "Pareja del año" },
      { year: 2020, name: "LOMELINO", cat: "Más odiado" },
      { year: 2020, name: "JRR", cat: "Mejor Integrante" },
      // 2019
      { year: 2019, name: "ICARDI", cat: "Gasto más boludo" },
      { year: 2019, name: "PLATO", cat: "Juego/App del año" },
      { year: 2019, name: "JRR", cat: "Mejor diseñador" },
      { year: 2019, name: "ZETA", cat: "Mejor Faceapp" },
      { year: 2019, name: "PODOLSKI", cat: "Más lindo" },
      { year: 2019, name: "ICARDI", cat: "Mejor pareja" },
      { year: 2019, name: "RUSITO ASSAD", cat: "Mejor pareja" },
      { year: 2019, name: "PATO", cat: "F Moment" },
      { year: 2019, name: "JRR", cat: "Mejor rivalidad" },
      { year: 2019, name: "ZETA", cat: "Mejor rivalidad" },
      { year: 2019, name: "MAGGIE GREENE", cat: "Agresión liviana" },
      { year: 2019, name: "RUSITO ASSAD", cat: "Mejor jugador Brawl Stars" },
      { year: 2019, name: "COCO LAMELA", cat: "Spamero del año" },
      { year: 2019, name: "REXONA", cat: "Más fantasma" },
      { year: 2019, name: "LA NOVIA DE PODO", cat: "Más querido (No grupo)" },
      { year: 2019, name: "ELECCIONES PRESIDENCIALES", cat: "Debate del año" },
      { year: 2019, name: "ZETA", cat: "Momento bizarro" },
      { year: 2019, name: "ALTO GUISO", cat: "Momento bizarro" },
      { year: 2019, name: "MORRO", cat: "Mejor jugador PES 6" },
      { year: 2019, name: "LA FIESTA DE DISFRACES", cat: "Mejor invasión" },
      { year: 2019, name: "PATO", cat: "Domado del año" },
      { year: 2019, name: "KAKA", cat: "Fichaje del año" },
      { year: 2019, name: "MAGGIE GREENE", cat: "Mejor ex miembro" },
      { year: 2019, name: "SEXO ENTRE HOMBRES", cat: "Equipo del año" },
      { year: 2019, name: "JRR", cat: "Mejor jugador de futsal" },
      { year: 2019, name: "AYOVI", cat: "Mejor jugador retirado de RS" },
      { year: 2019, name: "KEV", cat: "Mejor jugador activo de RS" },
      { year: 2019, name: "ZETA", cat: "Más odiado" },
      { year: 2019, name: "PODOLSKI", cat: "Mejor Integrante" },
      { year: 2019, name: "MORRO", cat: "Mejor Integrante" },
      // 2018
      { year: 2018, name: "RUSITO ASSAD", cat: "Mejor Erizo" },
      { year: 2018, name: "PODOLSKI", cat: "Más lindo" },
      { year: 2018, name: "KEV", cat: "Más Fantasma" },
      { year: 2018, name: "MORRO", cat: "Mejor Pareja" },
      { year: 2018, name: "AYOVI", cat: "Mejor Pareja" },
      { year: 2018, name: "PES 6", cat: "Mejor Juego" },
      { year: 2018, name: "MORRO", cat: "Mejor Paternidad" },
      { year: 2018, name: "ZETA", cat: "Mejor Rivalidad" },
      { year: 2018, name: "MAGGIE GREENE", cat: "Mejor Rivalidad" },
      { year: 2018, name: "ZETA", cat: "Mejor anécdota" },
      { year: 2018, name: "PATO", cat: "Más bizarro" },
      { year: 2018, name: "ZETA", cat: "Más odiado" },
      { year: 2018, name: "BAILEY", cat: "Más querido (No grupo)" },
      { year: 2018, name: "MAGGIE GREENE", cat: "Peor jugador de Haxball" },
      { year: 2018, name: "WILLIAN", cat: "Más depresivo" },
      { year: 2018, name: "MORRO", cat: "Mejor jugador de PES 6" },
      { year: 2018, name: "BOCA JUNIORS", cat: "Mejor debate" },
      { year: 2018, name: "RIVER PLATE", cat: "Mejor debate" },
      { year: 2018, name: "RUSITO ASSAD", cat: "Mejor sticker" },
      { year: 2018, name: "SI BUENO QUIEN TIENE HAMBRE", cat: "Mejor meme" },
      { year: 2018, name: "SEÑOR X", cat: "Mejor spamero" },
      { year: 2018, name: "KEV", cat: "Mejor jugador de Haxball (RS)" },
      { year: 2018, name: "MORRO", cat: "Mejor Integrante" }
    ];

const AWARDS_2025 = [
      // Juegos, Eventos y Transmisiones
      { cat: 'Mejor Jugador PES 6', winners: ['AYOVI'], group: 'juegos', icon: 'gamepad-2' },
      { cat: 'Mejor Jugador Haxball', winners: ['JRR'], group: 'juegos', icon: 'circle-dot' },
      { cat: 'Peor Jugador Haxball', winners: ['AGUATERO'], group: 'juegos', icon: 'alert-circle' },
      { cat: 'Mejor Streamer', winners: ['COREANITO'], group: 'juegos', icon: 'radio' },
      { cat: 'Mejor Evento', winners: ['ESCOPETA JOHNSON'], group: 'juegos', icon: 'party-popper' },
      { cat: 'Mejor Juego', winners: ['PLATO'], group: 'juegos', icon: 'joystick' },

      // Inferiores, Momentos y Demás
      { cat: 'Mejor Spam', winners: ['WING'], group: 'momentos', icon: 'message-square' },
      { cat: 'Mufasa del año', winners: ['WING'], group: 'momentos', icon: 'flame' },
      { cat: 'F Moment', winners: ['AYOVI'], group: 'momentos', icon: 'skull' },
      { cat: 'Mensaje Random', winners: ['NAHIR'], group: 'momentos', icon: 'shuffle' },
      { cat: 'Prime del año', winners: ['ANANÁ'], group: 'momentos', icon: 'zap' },
      { cat: 'Momento Random', winners: ['ANANÁ'], group: 'momentos', icon: 'sparkles' },
      { cat: 'Mejor Mascota (Hanna)', winners: ['ANANÁ'], group: 'momentos', icon: 'paw-print' },
      { cat: 'Mejor Respuesta', winners: ['KEV'], group: 'momentos', icon: 'corner-down-right' },
      { cat: 'Momento Incómodo', winners: ['MAURIPAL'], group: 'momentos', icon: 'meh' },
      { cat: 'Visita del Año', winners: ['JAVIERA'], group: 'momentos', icon: 'plane' },
      { cat: 'Mejor Comida', winners: ['MILANESAS'], group: 'momentos', icon: 'utensils' },

      // Premios Picantes, Odio y Demás
      { cat: 'Más Odiado', winners: ['WING'], group: 'picantes', icon: 'thumbs-down' },
      { cat: 'Más Odiada', winners: ['CARO LAVALLE'], group: 'picantes', icon: 'thumbs-down' },
      { cat: 'Mejor Rivalidad', winners: ['CARO LAVALLE', 'NAHIR'], group: 'picantes', icon: 'swords' },
      { cat: 'Más Autista', winners: ['CARO LAVALLE', 'MORRO'], group: 'picantes', icon: 'brain' },
      { cat: 'Pajeraza', winners: ['JULIETA'], group: 'picantes', icon: 'flame' },
      { cat: 'Pajerazo', winners: ['JRR'], group: 'picantes', icon: 'flame' },
      { cat: 'Más Depresiva', winners: ['NAHIR'], group: 'picantes', icon: 'cloud-rain' },
      { cat: 'Más Fantasma', winners: ['REXONA'], group: 'picantes', icon: 'ghost' },
      { cat: 'Más Fisura', winners: ['PATO', 'CANDE'], group: 'picantes', icon: 'zap' },
      { cat: 'Mejor Gordo', winners: ['HECTOR'], group: 'picantes', icon: 'award' },
      { cat: 'Erizo SEH al Más Homosexual', winners: ['NAZA'], group: 'picantes', icon: 'star' },
      { cat: 'Mejor Negro', winners: ['SEGUNDO CASTILLO'], group: 'picantes', icon: 'award' },
      { cat: 'Más Odiado (No grupo)', winners: ['ROJAS WALEN'], group: 'picantes', icon: 'ban' },
      { cat: 'Mejor Hatewatch', winners: ['BOCA JUNIORS', 'ALIANZA LIMA'], group: 'picantes', icon: 'eye' },

      // Amor, Cariño y Respeto
      { cat: 'Mejor Integrante', winners: ['WING', 'MACA'], group: 'amor', icon: 'crown' },
      { cat: 'Mejor integrante nuevo', winners: ['JULIETA'], group: 'amor', icon: 'user-plus' },
      { cat: 'Mejor Pareja', winners: ['JULIETA', 'COREANITO'], group: 'amor', icon: 'heart' },
      { cat: 'Más Linda', winners: ['JULIETA'], group: 'amor', icon: 'sparkles' },
      { cat: 'Más Lindo', winners: ['AUGUSTO'], group: 'amor', icon: 'sparkles' },
      { cat: 'Más Graciosa', winners: ['MACA'], group: 'amor', icon: 'laugh' },
      { cat: 'Más Gracioso', winners: ['MORRO'], group: 'amor', icon: 'laugh' },
      { cat: 'Mejor Hincha NO Bover', winners: ['AYOVI'], group: 'amor', icon: 'shield' },
      { cat: 'Erizo Nobel de la Paz', winners: ['BRUNI'], group: 'amor', icon: 'feather' },
      { cat: 'Erizo del Futuro', winners: ['CAMIPAS'], group: 'amor', icon: 'rocket' },
      { cat: 'Mejor Extranjero', winners: ['RETORIKO'], group: 'amor', icon: 'globe' },
      { cat: 'Erizo Consuelo', winners: ['RUSITO ASSAD'], group: 'amor', icon: 'medal' },
      { cat: 'Más Querido (No grupo)', winners: ['WINGSITO ASSAD'], group: 'amor', icon: 'heart-handshake' }
    ];

const GROUP_LABELS = {
      juegos: 'Juegos y Eventos',
      momentos: 'Momentos y Demás',
      picantes: 'Premios Picantes',
      amor: 'Amor y Respeto'
    };

// ---------- Renderizado de Ranking Histórico (ranking.html) ----------
(function initRankingPage() {
  const podiumGrid = document.getElementById('podiumGrid');
  if (!podiumGrid) return;

  let rankMode = 'all';
  let rankQuery = '';
  let showAllRank = false;
  let rankingChart = null;
  const LIMIT = 12;

  function buildRankingData(mode) {
    const map = new Map();
    const subset = mode === 'all' ? awardsDB : awardsDB.filter(a => String(a.year) === String(mode));
    subset.forEach(a => {
      const key = a.name.trim().toUpperCase();
      if (!map.has(key)) map.set(key, { name: key, count: 0, items: [] });
      const entry = map.get(key);
      entry.count += 1;
      entry.items.push(`${a.year} · ${a.cat}`);
    });
    const list = Array.from(map.values()).sort((a, b) => b.count !== a.count ? b.count - a.count : a.name.localeCompare(b.name, 'es'));
    let lastCount = null, rank = 0;
    return list.map((e, i) => {
      if (e.count !== lastCount) { rank = i + 1; lastCount = e.count; }
      return { ...e, rank };
    });
  }

  function render() {
    const fullList = buildRankingData(rankMode);
    const top3 = fullList.slice(0, 3);
    const podiumLabels = ['1.º LUGAR', '2.º LUGAR', '3.º LUGAR'];
    const podiumColors = [
      'from-amber-100 via-amber-400 to-amber-700',
      'from-zinc-200 via-zinc-400 to-zinc-600',
      'from-orange-200 via-amber-500 to-amber-800'
    ];

    podiumGrid.innerHTML = top3.map((p, i) => `
      <button type="button" data-person="${escapeHtml(p.name)}" class="view-person-btn gold-card rounded-3xl p-6 text-left flex items-center gap-4 group">
        <div class="w-16 h-16 rounded-2xl bg-gradient-to-br ${podiumColors[i]} text-neutral-950 font-display font-black text-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform">
          #${p.rank}
        </div>
        <div class="min-w-0">
          <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 block">${podiumLabels[i]}</span>
          <h3 class="font-display text-xl font-extrabold text-white truncate">${escapeHtml(p.name)}</h3>
          <span class="text-xs text-zinc-400">${p.count} ${p.count === 1 ? 'premio' : 'premios'}</span>
        </div>
      </button>
    `).join('');

    const chartData = fullList.slice(0, 8);
    document.getElementById('rankChartTitle').textContent = rankMode === 'all' ? 'Top Histórico (2018–2026)' : `Top Ganadores ${rankMode}`;
    const ctx = document.getElementById('rankingChart').getContext('2d');
    const labels = chartData.map(x => x.name);
    const values = chartData.map(x => x.count);
    const bg = chartData.map((_, i) => i === 0 ? 'rgba(255, 239, 187, 0.92)' : 'rgba(191, 149, 63, 0.55)');

    if (rankingChart) {
      rankingChart.data.labels = labels;
      rankingChart.data.datasets[0].data = values;
      rankingChart.data.datasets[0].backgroundColor = bg;
      rankingChart.update();
    } else if (typeof Chart !== 'undefined') {
      rankingChart = new Chart(ctx, {
        type: 'bar',
        data: { labels, datasets: [{ label: 'Premios', data: values, backgroundColor: bg, borderColor: '#cf9d3e', borderWidth: 1, borderRadius: 8 }] },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { beginAtZero: true, ticks: { stepSize: 1, color: '#a1a1aa' }, grid: { color: 'rgba(255,255,255,0.06)' } },
            y: { ticks: { color: '#f4f4f5', font: { size: 11, weight: '600' } }, grid: { display: false } }
          }
        }
      });
    }

    const q = normalizeText(rankQuery);
    const filtered = fullList.filter(p => !q || normalizeText(p.name).includes(q) || p.items.some(it => normalizeText(it).includes(q)));
    const visible = showAllRank || q ? filtered : filtered.slice(0, LIMIT);

    document.getElementById('rankingList').innerHTML = visible.map(p => `
      <details class="rounded-2xl bg-neutral-900/90 border border-white/10 hover:border-amber-500/40 transition-colors overflow-hidden">
        <summary class="cursor-pointer px-4 py-3 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <span class="w-8 h-8 rounded-lg ${p.rank === 1 ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-800 text-amber-300'} font-bold text-xs flex items-center justify-center shrink-0">#${p.rank}</span>
            <span class="font-display font-bold text-sm text-white truncate">${escapeHtml(p.name)}</span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-200 border border-amber-500/30">${p.count} ${p.count === 1 ? 'premio' : 'premios'}</span>
            <i data-lucide="chevron-down" class="chevron-icon w-4 h-4 text-zinc-400 transition-transform"></i>
          </div>
        </summary>
        <div class="px-4 pb-3 pt-1 border-t border-white/5 flex flex-wrap gap-1.5">
          ${p.items.map(it => `<span class="text-[11px] px-2.5 py-1 rounded-lg bg-neutral-800 text-zinc-300 border border-white/5">${escapeHtml(it)}</span>`).join('')}
        </div>
      </details>
    `).join('');

    document.getElementById('rankCounter').textContent = `Mostrando ${visible.length} de ${filtered.length} ganadores`;
    const moreBtn = document.getElementById('toggleMoreRankBtn');
    if (filtered.length > LIMIT && !q) {
      moreBtn.classList.remove('hidden');
      moreBtn.textContent = showAllRank ? 'Mostrar menos' : `Mostrar los ${filtered.length - LIMIT} restantes`;
    } else {
      moreBtn.classList.add('hidden');
    }

    if (typeof lucide !== 'undefined') lucide.createIcons();
    podiumGrid.querySelectorAll('.view-person-btn').forEach(btn => btn.addEventListener('click', () => openPersonModal(btn.dataset.person)));
  }

  window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.rank-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        rankMode = btn.dataset.mode;
        showAllRank = false;
        document.querySelectorAll('.rank-mode-btn').forEach(b => {
          b.className = b.dataset.mode === rankMode
            ? 'rank-mode-btn px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-amber-500 text-neutral-950 transition-all'
            : 'rank-mode-btn px-3 py-2 rounded-xl text-xs font-bold text-zinc-400 hover:text-white transition-all';
        });
        render();
      });
    });
    document.getElementById('rankSearch').addEventListener('input', e => { rankQuery = e.target.value; render(); });
    document.getElementById('toggleMoreRankBtn').addEventListener('click', () => { showAllRank = !showAllRank; render(); });
    render();
  });
})();

// ---------- Renderizado de Ganadores 2025 (2025.html) ----------
(function init2025Page() {
  const grid = document.getElementById('winners2025Grid');
  if (!grid) return;
  let activeGroup = 'all';
  let query = '';

  function render() {
    const q = normalizeText(query);
    const filtered = AWARDS_2025.filter(a => {
      if (activeGroup !== 'all' && a.group !== activeGroup) return false;
      if (!q) return true;
      return normalizeText(a.cat).includes(q) || a.winners.some(w => normalizeText(w).includes(q));
    });
    grid.innerHTML = filtered.length
      ? filtered.map(item => `
          <article class="gold-card rounded-2xl p-4 flex flex-col justify-between">
            <div class="flex items-start justify-between gap-2 mb-3">
              <div class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
                <i data-lucide="${escapeHtml(item.icon)}" class="w-4 h-4"></i>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-neutral-900 text-zinc-400 border border-white/10">${escapeHtml(GROUP_LABELS[item.group])}</span>
            </div>
            <div>
              <h3 class="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5 leading-snug">${escapeHtml(item.cat)}</h3>
              <div class="flex flex-wrap gap-1.5">
                ${item.winners.map(w => `<button type="button" data-person="${escapeHtml(w)}" class="view-person-btn font-display text-sm font-bold text-amber-100 hover:text-amber-300 transition-colors text-left">${escapeHtml(w)}</button>`).join('<span class="text-amber-500/50 text-sm">&amp;</span>')}
              </div>
            </div>
          </article>
        `).join('')
      : `<div class="col-span-full p-10 text-center rounded-3xl bg-neutral-900 border border-white/10"><p class="text-zinc-300 font-semibold">No hay coincidencias para "${escapeHtml(query)}"</p></div>`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    grid.querySelectorAll('.view-person-btn').forEach(btn => btn.addEventListener('click', () => openPersonModal(btn.dataset.person)));
  }

  window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.view-person-btn').forEach(btn => btn.addEventListener('click', () => openPersonModal(btn.dataset.person)));
    document.querySelectorAll('.cat-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        activeGroup = pill.dataset.group;
        document.querySelectorAll('.cat-pill').forEach(p => {
          p.className = p.dataset.group === activeGroup
            ? 'cat-pill px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500 text-neutral-950 transition-all'
            : 'cat-pill px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-neutral-900 text-zinc-300 border border-white/10 hover:border-amber-400/60 transition-all';
        });
        render();
      });
    });
    document.getElementById('winnerSearch').addEventListener('input', e => { query = e.target.value; render(); });
    render();
  });
})();


// ---------- Filtro histórico por categoría (ranking.html) ----------
(function initCategoryHistory() {
  window.addEventListener('DOMContentLoaded', () => {
    const selectEl = document.getElementById('categoryHistorySelect');
    const gridEl = document.getElementById('categoryHistoryGrid');
    if (!selectEl || !gridEl || typeof awardsDB === 'undefined') return;

    const normLocal = (str) => (typeof normalizeText === 'function')
      ? normalizeText(str)
      : String(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

    const escLocal = (str) => (typeof escapeHtml === 'function')
      ? escapeHtml(str)
      : String(str).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));

    function getCategoryFamily(cat) {
      const c = normLocal(cat);
      if (c.includes('mejor integrante nuevo') || c.includes('mejor miembro nuevo')) return 'Mejor Integrante Nuevo';
      if (c.includes('mejor integrante')) return 'Mejor Integrante';
      if (c.includes('mas linda')) return 'Más Linda';
      if (c.includes('mas lindo')) return 'Más Lindo';
      if (c.includes('mejor pareja') || c.includes('pareja del ano')) return 'Mejor Pareja';
      if ((c.includes('mas odiado') || c.includes('mas odiada')) && (c.includes('no grupo') || c.includes('no esta en el grupo'))) return 'Más Odiado (no grupo)';
      if (c.includes('mas odiado') || c.includes('mas odiada')) return 'Más Odiados del Grupo';
      if (c.includes('mas querido')) return 'Más Querido (no grupo)';
      if (c.includes('fantasma')) return 'Más Fantasma';
      if (c.includes('pes 6') || c.includes('jugador pes') || c.includes('pes 2013')) return 'Mejor Jugador / Personaje PES';
      if (c.includes('peor jugador') && c.includes('hax')) return 'Peor Jugador de Haxball';
      if (c.includes('mejor jugador') && (c.includes('hax') || c.includes('futsal'))) return 'Mejor Jugador de Haxball';
      if (c.includes('rivalidad')) return 'Mejor Rivalidad';
      if (c.includes('f moment')) return 'F Moment';
      if (c.includes('momento random')) return 'Momento Random';
      if (c.includes('mensaje random')) return 'Mensaje Random';
      if (c.includes('spam')) return 'Mejor Spam';
      if (c.includes('depresiv')) return 'Más Depresivo/a';
      if (c.includes('mas graciosa') || c.includes('mas gracioso')) return 'Más Graciosos';
      if (c.includes('pajeraza')) return 'Pajeraza del año';
      if (c.includes('pajerazo')) return 'Pajerazo del año';
      if (c.includes('autista')) return 'Más Autista';
      if (c.includes('mufasa')) return 'Mufasa del año';
      if (c.includes('erizo consuelo')) return 'Erizo Consuelo';
      if (c.includes('comida')) return 'Mejor Comida';
      if (c.includes('streamer')) return 'Mejor Streamer';
      if (c.includes('visita')) return 'Mejor Visita';
      if (c.includes('extranjero')) return 'Mejor Extranjero';
      if (c.includes('hincha no bover')) return 'Mejor Hincha NO Bover';
      if (c.includes('fisura')) return 'Más Fisura';
      if (c.includes('respuesta')) return 'Mejor Respuesta';
      if (c.includes('erizo seh') || c.includes('mas homosexual')) return 'Erizo SEH';
      if (c.includes('hatewatch')) return 'Mejor Hatewatch';
      if (c.includes('mascota')) return 'Mejor Mascota';
      if (c.includes('gasto')) return 'Gasto boludo';
      if (c.includes('domado')) return 'Domado del año';
      if (c.includes('mejor juego') || c.includes('juego/app') || c.includes('juego ajeno')) return 'Mejor Juego';
      return cat;
    }

    const familyMap = new Map();
    awardsDB.forEach(a => {
      const fam = getCategoryFamily(a.cat);
      if (!familyMap.has(fam)) familyMap.set(fam, []);
      familyMap.get(fam).push(a);
    });

    const recurring = Array.from(familyMap.entries())
      .map(([name, items]) => ({ name, items, years: new Set(items.map(i => i.year)).size }))
      .filter(f => f.years >= 2)
      .sort((a, b) => b.years - a.years || a.name.localeCompare(b.name, 'es'));

    let activeCat = 'Mejor Integrante';

    function syncQuickPills() {
      document.querySelectorAll('.cat-hist-pill').forEach(btn => {
        const isAct = btn.dataset.catfam === activeCat;
        btn.className = isAct
          ? 'cat-hist-pill px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500 text-neutral-950 transition-all'
          : 'cat-hist-pill px-3.5 py-1.5 rounded-full text-xs font-bold bg-neutral-900 text-zinc-300 border border-white/10 hover:border-amber-400/60 transition-all';
      });
    }

    function renderCategory(famName) {
      activeCat = famName;
      selectEl.value = famName;
      syncQuickPills();

      const items = (familyMap.get(famName) || []).slice().sort((a, b) => b.year - a.year);
      const byYear = new Map();
      items.forEach(it => {
        if (!byYear.has(it.year)) byYear.set(it.year, []);
        byYear.get(it.year).push(it);
      });

      gridEl.innerHTML = Array.from(byYear.entries()).map(([year, list]) => {
        const winnersHtml = list.map(it => {
          const displayName = (it.name === 'JRR') ? 'H (JRR)' : it.name;
          return `<button type="button" data-person="${escLocal(it.name)}" class="view-person-btn inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-500/35 text-xs sm:text-sm font-display font-bold text-amber-100 hover:bg-amber-500/25 hover:text-white transition-colors">${escLocal(displayName)}</button>`;
        }).join(' ');
        const subCats = Array.from(new Set(list.map(i => i.cat))).join(' · ');
        return `
          <article class="gold-card rounded-2xl p-5 flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between gap-2">
              <span class="font-display text-2xl font-black gold-text">${year}</span>
              <a href="${year}.html" class="text-[11px] font-semibold text-zinc-400 hover:text-amber-200 transition-colors">Ver gala →</a>
            </div>
            <div class="flex flex-wrap gap-2">${winnersHtml}</div>
            <p class="text-[11px] text-zinc-500 leading-snug">${escLocal(subCats)}</p>
          </article>
        `;
      }).join('');

      if (typeof lucide !== 'undefined') lucide.createIcons();
      gridEl.querySelectorAll('.view-person-btn').forEach(btn => btn.addEventListener('click', () => {
        if (typeof openPersonModal === 'function') openPersonModal(btn.dataset.person);
      }));
    }

    selectEl.innerHTML = recurring.map(f =>
      `<option value="${escLocal(f.name)}">${escLocal(f.name)} (${f.years} ediciones)</option>`
    ).join('');
    selectEl.addEventListener('change', e => renderCategory(e.target.value));
    document.querySelectorAll('.cat-hist-pill').forEach(btn => {
      btn.addEventListener('click', () => renderCategory(btn.dataset.catfam));
    });
    renderCategory(activeCat);
  });
})();
