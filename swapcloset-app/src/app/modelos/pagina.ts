/**
 * Página de Spring Data. Sin @EnableSpringDataWebSupport(VIA_DTO) llega así (todo al mismo nivel);
 * con VIA_DTO llega dentro de «page». La interfaz admite las dos y las funciones de abajo las unifican.
 */
export interface Pagina<T> {
  content: T[];
  totalElements?: number;
  totalPages?: number;
  number?: number;
  size?: number;
  last?: boolean;
  page?: { size: number; number: number; totalElements: number; totalPages: number };
}

export function esUltimaPagina(p: Pagina<unknown>): boolean {
  if (p.last !== undefined) {
    return p.last;
  }
  if (p.page) {
    return p.page.number + 1 >= p.page.totalPages;
  }
  return true;
}
