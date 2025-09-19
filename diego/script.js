function construirEscuelas(escuelas){
    let Ecun = document.getElementById("escuelas_container")
    escuelas.forEach(escuela => {
      Ecun.innerHTML += `
      <div class="grid grid-cols-1">
        <div class=" h-28 w-28 cursor-pointer rounded-full justify-self-center " style="background-image: url('${escuela.imagen}'); background-size: cover; background-position: center;">
        </div>
        <p class="text-center text-lg">
           ${escuela.nombre}
        </p>
      </div>`
    });
};
function construirCalendario(eventos){
    let Even = document.getElementById("partidos")
    const fechas = Object.keys(eventos)
    fechas.forEach(fecha => {
      const encuentros = eventos[fecha];
      const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      };
      const formato = new Date(fecha).toLocaleDateString('es-co', options)
      Even.innerHTML += `
      <div class="grid grid-cols-6 text-center bg-emerald-700 p-6 rounded-t-xl text-white font-bold text-lg" >
              <div class="col-span-3">
                <p>${formato}</p>
              </div>
              <div class="">
                <p>Liga</p>
              </div>
              <div class="">
                <p>Hora</p>
              </div>
              <div class="">
                <p>Lugar</p>
              </div>
            </div>
      `

      encuentros.forEach(encuentro => {
        console.log(encuentro)

        let htmlInformacion;

        if(encuentro.encuentro){
          htmlInformacion = `
            <img src="holder_20.png" alt="" class="justify-self-end self-center pr-2 ">
            <p class="">${encuentro.equipo_1 || "local"} vs ${encuentro.equipo_2 || "visitante"}</p>
            <img src="holder_20.png" alt="" class="self-center pl-2 ">
          `
        }else {
          htmlInformacion = `<p class="col-span-3">${encuentro.nombre_competicion || "NO declarado"}</p>`
        }

        Even.innerHTML += `
            <div class="grid grid-cols-6 text-center min-h-14	content-center even:bg-zinc-300 " >
              <div class="col-span-6 grid grid-cols-6 p-3">
                <div class="col-span-3 grid grid-cols-3">
                  ${htmlInformacion}
                </div>
                <div class="self-center">
                  <p>${encuentro.liga}</p>
                </div>
                <div class="self-center">
                  <p>${encuentro.hora}</p>
                </div>
                <div class="self-center">
                  <p>${encuentro.lugar}</p>
                </div>
              </div>   
        `
      })
      Even.innerHTML += "</div>"
    })
};
function construirHeader(parametros){
  let contenido = `
      <div class = "bg-zinc-950 h-10 w-full hidden grid-cols-2 justify-items-center text-md sm:grid" id="nav-bar">
        <div class = "text-white flex justify-center overflow-hidden items-center ">
          <div class="bg-zinc-200 w-80">
            <ul class="list-none flex relative textSlider">
                <li class="list-none absolute self-center">
                    <div class="flex noticias_container">
                        ${generarNoticiasHeader(parametros.noticias)}
                    </div>
                </li>
            </ul>
          </div>
        </div>
        <nav class="items-center">
          <ul class="grid grid-cols-5 m-0 p-0 gap-4 ">
            <li class="m-2">
              <a href="https://x.com/?lang=es">
                <img src="logo-x.png" alt="">
              </a>
            </li>
            <li class="m-2">
              <a href="https://www.facebook.com/">
                <img src="facebook.png" alt="">
              </a>
            </li>
            <li class="m-2">
              <a href="https://www.youtube.com/">
                <img src="youtube.png" alt="">
              </a>
            </li>
            <li class="m-2">
              <a href="https://www.instagram.com/">
                <img src="instagram.png" alt="">
              </a>
            </li>
            <li class="m-2">
              <a href="https://www.tiktok.com/es/">
                <img src="tik-tok.png" alt="">
              </a>
            </li>
          </ul>  
        </nav>
      </div>
      <upper class = "p-7  bg-emerald-800 w-full top-0 sticky z-40 drop-shadow-xl flex place-content-between " id="header">
        <p class="text-white text-2xl font-bold">
          Escuelas Deportivas Girardot
        </p>
        <nav class="flex text-lg">
          ${generarMenuHeader(parametros.navegador)}
        </nav>
      </upper>`;
      let header = document.getElementById(parametros.contentReference)
      header.innerHTML = contenido;

};

function generarMenuHeader(menus){
  let contentMenus = "";
  menus.forEach((menu, index) => {
    contentMenus += `
    <a class="text-white p-1 hover:bg-emerald-700 hover:rounded-lg" href="${menu.url}">
    ${menu.displayName}
    </a>`
    if(index !== menus.length - 1){
      contentMenus += `<div class="text-white p-1 select-none">|</div>`
    }
  });
  return contentMenus
};

function generarNoticiasHeader(noticias){
  let contentNoticias = "";
  noticias.forEach((noticia, index) => {
    contentNoticias += `
    <div class="text-lg mx-5 select-none text-nowrap">${noticia.noticia}</div>`
    if(index !== noticias.length - 1){
      contentNoticias += `<div class="text-lg mx-5 select-none">-</div>`
    }
  });
  return contentNoticias
}

let parametrosHeader = {
  "contentReference" : "box-header",
  "noticias": [
    {
      "noticia" : "Quiero dormir"
    },
    {
      "noticia" : "necesito plata"
    },
    {
      "noticia" : "Tengo sueñooo"
    },
    {
      "noticia" : "ayudaaaaaa"
    },
  ],
  "navegador": [
    {
      "displayName": "Deportes",
      "url": "/deportes"
    },
    {
      "displayName": "Contacto",
      "url": "/contacto"
    },
    {
      "displayName": "Eventos",
      "url": "/eventos"
    }
  ]
};

let escuela = [
    {
      "nombre" : "Santa maria",
      "imagen" : "escudo_defecto.png"
    },
    {
      "nombre" : "Normal Superior",
      "imagen" : "escudo_defecto.png"
    },
    {
      "nombre" : "Americano",
      "imagen" : "escudo_defecto.png"
    },
    {
      "nombre" : "CESMA",
      "imagen" : "escudo_defecto.png"
    },
    {
      "nombre" : "Depar",
      "imagen" : "escudo_defecto.png"
    },
    {
      "nombre" : "Andres Bello",
      "imagen" : "escudo_defecto.png"
    },
    {
      "nombre" : "Fundemag",
      "imagen" : "escudo_defecto.png"
    },
    {
      "nombre" : "La presentacion",
      "imagen" : "escudo_defecto.png"
    },
    {
      "nombre" : "La presentacion",
      "imagen" : "escudo_defecto.png"
    },
  ]

let calendarioEventos = {
  "09/11/2001" : [
    {
      "encuentro": true,
      "equipo_1" : "Alqaeda",
      "equipo_2" : "Torres Gemelas",
      "liga" : "amistoso",
      "hora" : "08:00",
      "lugar" : "New York"
    },
    {
      "encuentro": false,
      "nombre_competicion"  : "XV Juegos para discapacitados sin brazos",
      "liga" : "Sub-23",
      "hora" : "18:30",
      "lugar" : "piscina de pelotas"
    }
  ],
  "11/28/2016" : [
    {
      "encuentro": true,
      "equipo_1" : "chapecoense :v",
      "equipo_2" : "el avion",
      "liga" : "amistoso",
      "hora" : "21:58",
      "lugar" : "el cielo"
    },
    {
      "encuentro": false,
      "nombre_competicion"  : "XV Juegos para discapacitados sin brazos",
      "liga" : "Sub-23",
      "hora" : "18:30",
      "lugar" : "piscina de pelotas"
    },
    {
      "encuentro": true,
      "equipo_1" : "Canserbero",
      "equipo_2" : "La secretaria",
      "liga" : "agresiva",
      "hora" : "20:20",
      "lugar" : "edificio de 20 pisos"
    },
    {
      "encuentro": true,
      "liga" : "agresiva",
      "hora" : "20:20",
      "lugar" : "edificio de 20 pisos"
    },
    {
      "encuentro": false,
      "nombre_competicion" : "Canserbero",
      "liga" : "agresiva",
      "hora" : "20:20",
      "lugar" : "edificio de 20 pisos"
    },
  ]
} 

construirHeader(parametrosHeader);
construirCalendario(calendarioEventos);
construirEscuelas(escuela);