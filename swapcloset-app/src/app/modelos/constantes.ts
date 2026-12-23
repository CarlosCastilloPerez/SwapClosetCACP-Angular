import { Opcion } from './catalogo';

/** Valores fijos de la app (no vienen de la API). */
export const TALLAS_ROPA: string[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const TALLAS_PANTALON: string[] = ['34', '36', '38', '40', '42', '44', '46', '48', '50'];
export const TALLAS_CALZADO: string[] = ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'];

/** Los estados de PrendaRequest (regexp del backend). */
export const ESTADOS_PRENDA: Opcion[] = [
  { valor: 'NUEVA_CON_ETIQUETA', texto: 'Nueva con etiqueta' },
  { valor: 'COMO_NUEVA', texto: 'Como nueva' },
  { valor: 'BUEN_ESTADO', texto: 'Buen estado' },
  { valor: 'USADA', texto: 'Usada' },
];

/** «COMO_NUEVA» → «Como nueva». */
export function textoEstadoPrenda(valor: string): string {
  return ESTADOS_PRENDA.find(e => e.valor === valor)?.texto ?? valor;
}
