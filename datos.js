// Datos de ejemplo de Mi Negocio (noviembre de 2026). Coinciden con el prototipo:
// ventas 2.480.000 · ganancia 742.000 · por cobrar 615.000 · 9 pedidos pendientes.
// Los cambios del usuario se guardan en el navegador (localStorage), no en este archivo.
const DATOS_INICIALES = {
 "productos": [
  {
   "id": 1,
   "nombre": "Perfume Aura 100 ml",
   "categoria": "Belleza",
   "marca": "Lumina",
   "costo": 56300,
   "precio": 79900,
   "stock": 6
  },
  {
   "id": 2,
   "nombre": "Tenis Urban",
   "categoria": "Calzado",
   "marca": "Urban Step",
   "costo": 113900,
   "precio": 159900,
   "stock": 3
  },
  {
   "id": 3,
   "nombre": "Set lencería",
   "categoria": "Lencería",
   "marca": "Delicata",
   "costo": 37900,
   "precio": 54900,
   "stock": 8
  },
  {
   "id": 4,
   "nombre": "Blusa Floral",
   "categoria": "Ropa",
   "marca": "Bella Vita",
   "costo": 35000,
   "precio": 49900,
   "stock": 10
  },
  {
   "id": 5,
   "nombre": "Jean Clásico",
   "categoria": "Ropa",
   "marca": "Bella Vita",
   "costo": 63000,
   "precio": 89900,
   "stock": 7
  },
  {
   "id": 6,
   "nombre": "Crema Hidratante",
   "categoria": "Belleza",
   "marca": "Lumina",
   "costo": 28000,
   "precio": 39900,
   "stock": 12
  },
  {
   "id": 7,
   "nombre": "Pijama Satín",
   "categoria": "Lencería",
   "marca": "Delicata",
   "costo": 45500,
   "precio": 64900,
   "stock": 5
  },
  {
   "id": 8,
   "nombre": "Bolso Mini",
   "categoria": "Accesorios",
   "marca": "Bella Vita",
   "costo": 49000,
   "precio": 69900,
   "stock": 4
  },
  {
   "id": 9,
   "nombre": "Sandalias Verano",
   "categoria": "Calzado",
   "marca": "Urban Step",
   "costo": 52000,
   "precio": 74900,
   "stock": 6
  },
  {
   "id": 10,
   "nombre": "Llavero Souvenir",
   "categoria": "Souvenirs",
   "marca": "Detalles",
   "costo": 9000,
   "precio": 12900,
   "stock": 25
  },
  {
   "id": 11,
   "nombre": "Body Splash",
   "categoria": "Belleza",
   "marca": "Lumina",
   "costo": 24000,
   "precio": 34900,
   "stock": 9
  },
  {
   "id": 12,
   "nombre": "Medias pack x3",
   "categoria": "Ropa",
   "marca": "Bella Vita",
   "costo": 13000,
   "precio": 19900,
   "stock": 15
  },
  {
   "id": 13,
   "nombre": "Chaqueta Denim",
   "categoria": "Ropa",
   "marca": "Bella Vita",
   "costo": 92000,
   "precio": 129900,
   "stock": 2
  },
  {
   "id": 14,
   "nombre": "Brasier Encaje",
   "categoria": "Lencería",
   "marca": "Delicata",
   "costo": 41000,
   "precio": 59900,
   "stock": 7
  },
  {
   "id": 15,
   "nombre": "Zapatillas Casual",
   "categoria": "Calzado",
   "marca": "Urban Step",
   "costo": 84000,
   "precio": 119900,
   "stock": 3
  }
 ],
 "clientes": [
  {
   "id": 1,
   "nombre": "Marcela R.",
   "telefono": "3001112233",
   "medio": "WhatsApp"
  },
  {
   "id": 2,
   "nombre": "Paola G.",
   "telefono": "3002223344",
   "medio": "Voz a voz"
  },
  {
   "id": 3,
   "nombre": "Andrea L.",
   "telefono": "3003334455",
   "medio": "Catálogo impreso"
  },
  {
   "id": 4,
   "nombre": "Camila T.",
   "telefono": "3004445566",
   "medio": "WhatsApp"
  },
  {
   "id": 5,
   "nombre": "Luisa M.",
   "telefono": "3005556677",
   "medio": "Campaña callejera"
  },
  {
   "id": 6,
   "nombre": "Sandra P.",
   "telefono": "3006667788",
   "medio": "Voz a voz"
  },
  {
   "id": 7,
   "nombre": "Diana C.",
   "telefono": "3007778899",
   "medio": "WhatsApp"
  },
  {
   "id": 8,
   "nombre": "Juliana V.",
   "telefono": "3008889900",
   "medio": "Catálogo impreso"
  },
  {
   "id": 9,
   "nombre": "Natalia F.",
   "telefono": "3009990011",
   "medio": "Voz a voz"
  },
  {
   "id": 10,
   "nombre": "Carolina S.",
   "telefono": "3010001122",
   "medio": "WhatsApp"
  },
  {
   "id": 11,
   "nombre": "Yesenia B.",
   "telefono": "3011112233",
   "medio": "Campaña callejera"
  },
  {
   "id": 12,
   "nombre": "Lorena H.",
   "telefono": "3012223344",
   "medio": "Catálogo impreso"
  }
 ],
 "pedidos": [
  {
   "id": 1,
   "cliente_id": 1,
   "fecha": "2026-11-03",
   "vence": "2026-11-19",
   "medio": "WhatsApp",
   "estado": "entregado",
   "items": [
    {
     "producto_id": 1,
     "nombre": "Perfume Aura 100 ml",
     "cantidad": 1,
     "precio": 79900,
     "costo": 56300
    },
    {
     "producto_id": 4,
     "nombre": "Blusa Floral",
     "cantidad": 2,
     "precio": 49900,
     "costo": 35000
    },
    {
     "producto_id": 5,
     "nombre": "Jean Clásico",
     "cantidad": 1,
     "precio": 89900,
     "costo": 63000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-03",
     "valor": 100000
    },
    {
     "fecha": "2026-11-10",
     "valor": 49600
    }
   ]
  },
  {
   "id": 2,
   "cliente_id": 2,
   "fecha": "2026-11-05",
   "vence": "2026-11-24",
   "medio": "Voz a voz",
   "estado": "entregado",
   "items": [
    {
     "producto_id": 2,
     "nombre": "Tenis Urban",
     "cantidad": 1,
     "precio": 159900,
     "costo": 113900
    },
    {
     "producto_id": 6,
     "nombre": "Crema Hidratante",
     "cantidad": 1,
     "precio": 39900,
     "costo": 28000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-05",
     "valor": 80000
    },
    {
     "fecha": "2026-11-12",
     "valor": 34800
    }
   ]
  },
  {
   "id": 3,
   "cliente_id": 3,
   "fecha": "2026-11-07",
   "vence": "2026-11-27",
   "medio": "Catálogo impreso",
   "estado": "entregado",
   "items": [
    {
     "producto_id": 3,
     "nombre": "Set lencería",
     "cantidad": 1,
     "precio": 54900,
     "costo": 37900
    },
    {
     "producto_id": 7,
     "nombre": "Pijama Satín",
     "cantidad": 1,
     "precio": 64900,
     "costo": 45500
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-07",
     "valor": 59800
    }
   ]
  },
  {
   "id": 4,
   "cliente_id": 4,
   "fecha": "2026-11-09",
   "vence": "2026-11-23",
   "medio": "WhatsApp",
   "estado": "entregado",
   "items": [
    {
     "producto_id": 1,
     "nombre": "Perfume Aura 100 ml",
     "cantidad": 2,
     "precio": 79900,
     "costo": 56300
    },
    {
     "producto_id": 8,
     "nombre": "Bolso Mini",
     "cantidad": 1,
     "precio": 69900,
     "costo": 49000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-09",
     "valor": 229700
    }
   ]
  },
  {
   "id": 5,
   "cliente_id": 5,
   "fecha": "2026-11-11",
   "vence": "2026-11-25",
   "medio": "Campaña callejera",
   "estado": "entregado",
   "items": [
    {
     "producto_id": 3,
     "nombre": "Set lencería",
     "cantidad": 1,
     "precio": 54900,
     "costo": 37900
    },
    {
     "producto_id": 10,
     "nombre": "Llavero Souvenir",
     "cantidad": 3,
     "precio": 12900,
     "costo": 9000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-11",
     "valor": 93600
    }
   ]
  },
  {
   "id": 6,
   "cliente_id": 6,
   "fecha": "2026-11-12",
   "vence": "2026-11-26",
   "medio": "Voz a voz",
   "estado": "entregado",
   "items": [
    {
     "producto_id": 13,
     "nombre": "Chaqueta Denim",
     "cantidad": 1,
     "precio": 129900,
     "costo": 92000
    },
    {
     "producto_id": 4,
     "nombre": "Blusa Floral",
     "cantidad": 1,
     "precio": 49900,
     "costo": 35000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-12",
     "valor": 179800
    }
   ]
  },
  {
   "id": 7,
   "cliente_id": 7,
   "fecha": "2026-11-14",
   "vence": "2026-12-05",
   "medio": "WhatsApp",
   "estado": "pendiente",
   "items": [
    {
     "producto_id": 2,
     "nombre": "Tenis Urban",
     "cantidad": 1,
     "precio": 159900,
     "costo": 113900
    },
    {
     "producto_id": 9,
     "nombre": "Sandalias Verano",
     "cantidad": 1,
     "precio": 74900,
     "costo": 52000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-14",
     "valor": 150000
    }
   ]
  },
  {
   "id": 8,
   "cliente_id": 8,
   "fecha": "2026-11-15",
   "vence": "2026-12-01",
   "medio": "Catálogo impreso",
   "estado": "pendiente",
   "items": [
    {
     "producto_id": 1,
     "nombre": "Perfume Aura 100 ml",
     "cantidad": 1,
     "precio": 79900,
     "costo": 56300
    },
    {
     "producto_id": 3,
     "nombre": "Set lencería",
     "cantidad": 1,
     "precio": 54900,
     "costo": 37900
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-15",
     "valor": 134800
    }
   ]
  },
  {
   "id": 9,
   "cliente_id": 9,
   "fecha": "2026-11-17",
   "vence": "2026-12-08",
   "medio": "Voz a voz",
   "estado": "pendiente",
   "items": [
    {
     "producto_id": 3,
     "nombre": "Set lencería",
     "cantidad": 1,
     "precio": 54900,
     "costo": 37900
    },
    {
     "producto_id": 6,
     "nombre": "Crema Hidratante",
     "cantidad": 2,
     "precio": 39900,
     "costo": 28000
    },
    {
     "producto_id": 10,
     "nombre": "Llavero Souvenir",
     "cantidad": 2,
     "precio": 12900,
     "costo": 9000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-17",
     "valor": 100500
    }
   ]
  },
  {
   "id": 10,
   "cliente_id": 10,
   "fecha": "2026-11-18",
   "vence": "2026-12-10",
   "medio": "WhatsApp",
   "estado": "pendiente",
   "items": [
    {
     "producto_id": 1,
     "nombre": "Perfume Aura 100 ml",
     "cantidad": 1,
     "precio": 79900,
     "costo": 56300
    },
    {
     "producto_id": 8,
     "nombre": "Bolso Mini",
     "cantidad": 1,
     "precio": 69900,
     "costo": 49000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-18",
     "valor": 99800
    }
   ]
  },
  {
   "id": 11,
   "cliente_id": 5,
   "fecha": "2026-11-20",
   "vence": "2026-12-04",
   "medio": "Campaña callejera",
   "estado": "pendiente",
   "items": [
    {
     "producto_id": 14,
     "nombre": "Brasier Encaje",
     "cantidad": 2,
     "precio": 59900,
     "costo": 41000
    },
    {
     "producto_id": 7,
     "nombre": "Pijama Satín",
     "cantidad": 1,
     "precio": 64900,
     "costo": 45500
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-20",
     "valor": 184700
    }
   ]
  },
  {
   "id": 12,
   "cliente_id": 7,
   "fecha": "2026-11-21",
   "vence": "2026-12-12",
   "medio": "WhatsApp",
   "estado": "pendiente",
   "items": [
    {
     "producto_id": 15,
     "nombre": "Zapatillas Casual",
     "cantidad": 1,
     "precio": 119900,
     "costo": 84000
    },
    {
     "producto_id": 9,
     "nombre": "Sandalias Verano",
     "cantidad": 1,
     "precio": 74900,
     "costo": 52000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-21",
     "valor": 114800
    }
   ]
  },
  {
   "id": 13,
   "cliente_id": 9,
   "fecha": "2026-11-23",
   "vence": "2026-12-14",
   "medio": "Voz a voz",
   "estado": "pendiente",
   "items": [
    {
     "producto_id": 11,
     "nombre": "Body Splash",
     "cantidad": 2,
     "precio": 34900,
     "costo": 24000
    },
    {
     "producto_id": 12,
     "nombre": "Medias pack x3",
     "cantidad": 2,
     "precio": 19900,
     "costo": 13000
    },
    {
     "producto_id": 10,
     "nombre": "Llavero Souvenir",
     "cantidad": 1,
     "precio": 12900,
     "costo": 9000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-23",
     "valor": 47300
    }
   ]
  },
  {
   "id": 14,
   "cliente_id": 12,
   "fecha": "2026-11-24",
   "vence": "2026-12-08",
   "medio": "Catálogo impreso",
   "estado": "pendiente",
   "items": [
    {
     "producto_id": 14,
     "nombre": "Brasier Encaje",
     "cantidad": 1,
     "precio": 59900,
     "costo": 41000
    },
    {
     "producto_id": 4,
     "nombre": "Blusa Floral",
     "cantidad": 1,
     "precio": 49900,
     "costo": 35000
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-24",
     "valor": 109800
    }
   ]
  },
  {
   "id": 15,
   "cliente_id": 8,
   "fecha": "2026-11-26",
   "vence": "2026-12-10",
   "medio": "Catálogo impreso",
   "estado": "pendiente",
   "items": [
    {
     "producto_id": 7,
     "nombre": "Pijama Satín",
     "cantidad": 1,
     "precio": 64900,
     "costo": 45500
    },
    {
     "producto_id": 11,
     "nombre": "Body Splash",
     "cantidad": 1,
     "precio": 31100,
     "costo": 24600
    }
   ],
   "abonos": [
    {
     "fecha": "2026-11-26",
     "valor": 96000
    }
   ]
  }
 ],
 "movimientos": [
  {
   "fecha": "2026-06-15",
   "tipo": "costo",
   "concepto": "Compras a catálogo y gastos del mes",
   "valor": 850000,
   "id": 1
  },
  {
   "fecha": "2026-06-28",
   "tipo": "ingreso",
   "concepto": "Ventas cobradas del mes",
   "valor": 1250000,
   "id": 2
  },
  {
   "fecha": "2026-07-15",
   "tipo": "costo",
   "concepto": "Compras a catálogo y gastos del mes",
   "valor": 950000,
   "id": 3
  },
  {
   "fecha": "2026-07-28",
   "tipo": "ingreso",
   "concepto": "Ventas cobradas del mes",
   "valor": 1380000,
   "id": 4
  },
  {
   "fecha": "2026-08-15",
   "tipo": "costo",
   "concepto": "Compras a catálogo y gastos del mes",
   "valor": 850000,
   "id": 5
  },
  {
   "fecha": "2026-08-28",
   "tipo": "ingreso",
   "concepto": "Ventas cobradas del mes",
   "valor": 1200000,
   "id": 6
  },
  {
   "fecha": "2026-09-15",
   "tipo": "costo",
   "concepto": "Compras a catálogo y gastos del mes",
   "valor": 1000000,
   "id": 7
  },
  {
   "fecha": "2026-09-28",
   "tipo": "ingreso",
   "concepto": "Ventas cobradas del mes",
   "valor": 1650000,
   "id": 8
  },
  {
   "fecha": "2026-10-15",
   "tipo": "costo",
   "concepto": "Compras a catálogo y gastos del mes",
   "valor": 1000000,
   "id": 9
  },
  {
   "fecha": "2026-10-28",
   "tipo": "ingreso",
   "concepto": "Ventas cobradas del mes",
   "valor": 1550000,
   "id": 10
  },
  {
   "fecha": "2026-11-02",
   "tipo": "costo",
   "concepto": "Compra catálogo Lumina",
   "valor": 480000,
   "id": 11
  },
  {
   "fecha": "2026-11-03",
   "tipo": "ingreso",
   "concepto": "Abono pedido #1",
   "valor": 100000,
   "pedido_id": 1,
   "id": 12
  },
  {
   "fecha": "2026-11-04",
   "tipo": "costo",
   "concepto": "Compra catálogo Urban Step",
   "valor": 390000,
   "id": 13
  },
  {
   "fecha": "2026-11-05",
   "tipo": "ingreso",
   "concepto": "Abono pedido #2",
   "valor": 80000,
   "pedido_id": 2,
   "id": 14
  },
  {
   "fecha": "2026-11-06",
   "tipo": "costo",
   "concepto": "Compra catálogo Delicata",
   "valor": 210000,
   "id": 15
  },
  {
   "fecha": "2026-11-07",
   "tipo": "ingreso",
   "concepto": "Abono pedido #3",
   "valor": 59800,
   "pedido_id": 3,
   "id": 16
  },
  {
   "fecha": "2026-11-09",
   "tipo": "ingreso",
   "concepto": "Abono pedido #4",
   "valor": 229700,
   "pedido_id": 4,
   "id": 17
  },
  {
   "fecha": "2026-11-10",
   "tipo": "costo",
   "concepto": "Transporte de pedidos",
   "valor": 85000,
   "id": 18
  },
  {
   "fecha": "2026-11-10",
   "tipo": "ingreso",
   "concepto": "Abono pedido #1",
   "valor": 49600,
   "pedido_id": 1,
   "id": 19
  },
  {
   "fecha": "2026-11-11",
   "tipo": "ingreso",
   "concepto": "Abono pedido #5",
   "valor": 93600,
   "pedido_id": 5,
   "id": 20
  },
  {
   "fecha": "2026-11-12",
   "tipo": "ingreso",
   "concepto": "Abono pedido #2",
   "valor": 34800,
   "pedido_id": 2,
   "id": 21
  },
  {
   "fecha": "2026-11-12",
   "tipo": "ingreso",
   "concepto": "Abono pedido #6",
   "valor": 179800,
   "pedido_id": 6,
   "id": 22
  },
  {
   "fecha": "2026-11-13",
   "tipo": "costo",
   "concepto": "Publicidad por WhatsApp",
   "valor": 55000,
   "id": 23
  },
  {
   "fecha": "2026-11-14",
   "tipo": "ingreso",
   "concepto": "Abono pedido #7",
   "valor": 150000,
   "pedido_id": 7,
   "id": 24
  },
  {
   "fecha": "2026-11-15",
   "tipo": "ingreso",
   "concepto": "Abono pedido #8",
   "valor": 134800,
   "pedido_id": 8,
   "id": 25
  },
  {
   "fecha": "2026-11-17",
   "tipo": "ingreso",
   "concepto": "Abono pedido #9",
   "valor": 100500,
   "pedido_id": 9,
   "id": 26
  },
  {
   "fecha": "2026-11-18",
   "tipo": "ingreso",
   "concepto": "Abono pedido #10",
   "valor": 99800,
   "pedido_id": 10,
   "id": 27
  },
  {
   "fecha": "2026-11-20",
   "tipo": "ingreso",
   "concepto": "Abono pedido #11",
   "valor": 184700,
   "pedido_id": 11,
   "id": 28
  },
  {
   "fecha": "2026-11-21",
   "tipo": "ingreso",
   "concepto": "Abono pedido #12",
   "valor": 114800,
   "pedido_id": 12,
   "id": 29
  },
  {
   "fecha": "2026-11-23",
   "tipo": "ingreso",
   "concepto": "Abono pedido #13",
   "valor": 47300,
   "pedido_id": 13,
   "id": 30
  },
  {
   "fecha": "2026-11-24",
   "tipo": "ingreso",
   "concepto": "Abono pedido #14",
   "valor": 109800,
   "pedido_id": 14,
   "id": 31
  },
  {
   "fecha": "2026-11-26",
   "tipo": "ingreso",
   "concepto": "Abono pedido #15",
   "valor": 96000,
   "pedido_id": 15,
   "id": 32
  }
 ]
};
