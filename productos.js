const productos = [

    // ====== OFERTAS DEL INDEX ======

    {
        id: 1,
        nombre: "CÁMARA WIFI IP DE FOCO TIPO DOMO",
        precio: 20000,
        categoria: "camaras",
        marca: "Genérica",
        stock: 8,
        descuento: 10,
        oferta: true,
        fechaFinOferta: "2026-07-31",
        envioGratis: true,
        imagen: "img/CAMARA WIFI IP DE FOCO TIPO DOMO.jpg",
        descripcion: "Cámara WiFi tipo domo con control desde el celular.",
        destacado: true
    },

    {
        id: 2,
        nombre: "ANAFE ELÉCTRICO 1 HORNALLA OM",
        precio: 16000,
        categoria: "hogar",
        marca: "OM",
        stock: 6,
        descuento: 0,
        oferta: false,
        fechaFinOferta: null,
        envioGratis: false,
        imagen: "img/ANAFE ELECTRICO 1 HORNALLA OM.jpg",
        descripcion: "Anafe eléctrico de una hornalla ideal para espacios reducidos.",
        destacado: false
    },

    {
        id: 3,
        nombre: "VELADOR PROYECTOR PARLANTE GALAXIA",
        precio: 18000,
        categoria: "iluminacion",
        marca: "Genérica",
        stock: 10,
        descuento: 15,
        oferta: true,
        fechaFinOferta: "2026-07-25",
        envioGratis: true,
        imagen: "img/VELADOR PROYECTOR PARLANTE GALAXIA MX.jpg",
        descripcion: "Proyector de galaxias con parlante Bluetooth incorporado.",
        destacado: true
    },

    {
        id: 4,
        nombre: "CABLE IPHONE A TIPO C",
        precio: 3500,
        categoria: "cables",
        marca: "Genérica",
        stock: 40,
        descuento: 0,
        oferta: false,
        fechaFinOferta: null,
        envioGratis: false,
        imagen: "img/CABLE TIPO C A IPHONE (REPLICA DE EXCELENTE CALIDAD).jpg",
        descripcion: "Cable compatible con iPhone y cargadores USB-C.",
        destacado: false
    },

    // ====== PRODUCTOS ======

    {
        id: 5,
        nombre: "AURICULAR JBL ORIGINAL MODELO 520BT",
        precio: 60000,
        categoria: "auriculares",
        marca: "JBL",
        stock: 12,
        descuento: 20,
        oferta: true,
        fechaFinOferta: "2026-07-30",
        envioGratis: true,
        imagen: "img/325935dc2787addfd46ecb5339933356c2e216333ee00a291d0843052788b962130095.jpg",
        descripcion: "Auriculares Bluetooth JBL con excelente autonomía.",
        destacado: true
    },

    {
        id: 6,
        nombre: "MICRO SD KINGSTON 64GB",
        precio: 20000,
        categoria: "memorias-pendrives",
        marca: "Kingston",
        stock: 20,
        descuento: 0,
        oferta: false,
        fechaFinOferta: null,
        envioGratis: false,
        imagen: "img/MICRO SD KINGSTON 64GB CANVAS GO 170mbs.jpg",
        descripcion: "Memoria Micro SD de alta velocidad.",
        destacado: false
    },

    {
        id: 7,
        nombre: "CABEZAL CARGADOR 25W",
        precio: 2000,
        categoria: "cargadores",
        marca: "Genérica",
        stock: 30,
        descuento: 5,
        oferta: true,
        fechaFinOferta: "2026-07-20",
        envioGratis: false,
        imagen: "img/CABEZAL CARGADOR 25W.jpg",
        descripcion: "Cargador rápido de 25W.",
        destacado: false
    },

    {
        id: 8,
        nombre: "ROKU EXPRESS LE 3930S4",
        precio: 47000,
        categoria: "computacion",
        marca: "Roku",
        stock: 7,
        descuento: 10,
        oferta: true,
        fechaFinOferta: "2026-08-01",
        envioGratis: true,
        imagen: "img/roku.jpg",
        descripcion: "Convierte cualquier TV en Smart TV.",
        destacado: true
    },

    {
        id: 9,
        nombre: "ZAPATILLA CON 3 USB Y 8 TOMAS",
        precio: 28000,
        categoria: "varios",
        marca: "Genérica",
        stock: 15,
        descuento: 0,
        oferta: false,
        fechaFinOferta: null,
        envioGratis: true,
        imagen: "img/ZAPATILLA CON 3 ENTRADAS USB Y 8 ENTRADAS 220V.jpg",
        descripcion: "Zapatilla eléctrica con múltiples conexiones.",
        destacado: false
    },

    {
        id: 10,
        nombre: "CEPILLO SECADOR GIRATORIO 1000W",
        precio: 15000,
        categoria: "hogar",
        marca: "Genérica",
        stock: 9,
        descuento: 15,
        oferta: true,
        fechaFinOferta: "2026-07-28",
        envioGratis: false,
        imagen: "img/CEPILLO SECADOR CCABLE GIRATORIO 1000W.jpg",
        descripcion: "Cepillo secador profesional de 1000W.",
        destacado: false
    },

    {
        id: 11,
        nombre: "CARGADOR PARA AUTO 48W",
        precio: 8000,
        categoria: "cargadores",
        marca: "Genérica",
        stock: 18,
        descuento: 0,
        oferta: false,
        fechaFinOferta: null,
        envioGratis: false,
        imagen: "img/CARGADOR PARA AUTO 48W 2 PUERTOS USB 1 USB C 3 EN 1 (MX).jpg",
        descripcion: "Cargador rápido para automóvil.",
        destacado: false
    },

    {
        id: 12,
        nombre: "CABLE HDMI 20 METROS MALLADO",
        precio: 18000,
        categoria: "cables",
        marca: "Genérica",
        stock: 12,
        descuento: 10,
        oferta: true,
        fechaFinOferta: "2026-07-27",
        envioGratis: true,
        imagen: "img/CABLE HDMI 10M MALLADO.jpg",
        descripcion: "Cable HDMI mallado de larga distancia.",
        destacado: false
    },

    {
        id: 13,
        nombre: "PARLANTE PORTÁTIL BLUETOOTH WS-887",
        precio: 6000,
        categoria: "parlantes-radios",
        marca: "Genérica",
        stock: 25,
        descuento: 0,
        oferta: false,
        fechaFinOferta: null,
        envioGratis: false,
        imagen: "img/PARLANTE PORTÁTIL BLUETOOTH WS-887.jpg",
        descripcion: "Parlante Bluetooth portátil.",
        destacado: false
    },

    {
        id: 14,
        nombre: "PROYECTOR ASTRONAUTA CON PARLANTE",
        precio: 17000,
        categoria: "iluminacion",
        marca: "Genérica",
        stock: 10,
        descuento: 20,
        oferta: true,
        fechaFinOferta: "2026-08-05",
        envioGratis: true,
        imagen: "img/PROYECTOR ASTRONAUTA CON PARLANTE BT.jpg",
        descripcion: "Proyector de estrellas con parlante Bluetooth.",
        destacado: true
    },

    {
        id: 15,
        nombre: "CABLE USB TYPE C 6A",
        precio: 4500,
        categoria: "cables",
        marca: "Genérica",
        stock: 40,
        descuento: 0,
        oferta: false,
        fechaFinOferta: null,
        envioGratis: false,
        imagen: "img/CABLE USB TYPE C 6A 1M ENGOMADO (MX).jpg",
        descripcion: "Cable USB-C de carga rápida 6A.",
        destacado: false
    },

    {
        id: 16,
        nombre: "MOUSE INALÁMBRICO BT T16",
        precio: 9000,
        categoria: "computacion",
        marca: "Genérica",
        stock: 14,
        descuento: 5,
        oferta: true,
        fechaFinOferta: "2026-07-22",
        envioGratis: false,
        imagen: "img/MOUSE INALÁMBRICO BT T16 COLORES SURTIDOS (MX).jpg",
        descripcion: "Mouse inalámbrico Bluetooth ergonómico.",
        destacado: false
    }

];