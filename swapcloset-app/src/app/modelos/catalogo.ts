/** CategoriaResponse y EstilosResponse del backend. */
export interface Categoria {
  id: number;
  nombre: string;
  numeroPrendasDisponibles?: number;
}

export interface Estilo {
  id: number;
  nombre: string;
}

/** Una opción de un desplegable: lo que se guarda (valor) y lo que se ve (texto). */
export interface Opcion {
  valor: string;
  texto: string;
}
