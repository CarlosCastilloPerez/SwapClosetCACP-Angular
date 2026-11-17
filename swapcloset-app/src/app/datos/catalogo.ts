import { Categoria, Estilo, Opcion } from '../modelos/catalogo';

export const CATEGORIAS: Categoria[] = [
  { id: 1, nombre: 'Casual' },
  { id: 2, nombre: 'Formal' },
  { id: 3, nombre: 'Accesorios' },
  { id: 4, nombre: 'Deportivo' },
  { id: 5, nombre: 'Calzado' },
];

export const ESTILOS: Estilo[] = [
  { id: 1, nombre: 'Casual' },
  { id: 2, nombre: 'Urbano' },
  { id: 3, nombre: 'Vintage' },
  { id: 4, nombre: 'Deportivo' },
  { id: 5, nombre: 'Formal' },
  { id: 6, nombre: 'Bohemio' },
];

export const TALLAS_ROPA: string[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const TALLAS_CALZADO: string[] = ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'];

export const ESTADOS_PRENDA: Opcion[] = [
  { valor: 'NUEVO', texto: 'Nuevo con etiqueta' },
  { valor: 'COMO_NUEVO', texto: 'Como nuevo' },
  { valor: 'BUENO', texto: 'Buen estado' },
  { valor: 'USADO', texto: 'Usado' },
];

/** Traduce el código del estado al texto que se ve («COMO_NUEVO» → «Como nuevo»). */
export function textoEstadoPrenda(valor: string): string {
  return ESTADOS_PRENDA.find(e => e.valor === valor)?.texto ?? valor;
}
