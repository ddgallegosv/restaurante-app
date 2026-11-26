function PlatoItem({ plato, categorias = [], onEditar, onEliminar }) {
  // Si tu backend ya incluye la categoría (plato.categoria?.nombre), la usa; 
  // si solo viene el id (plato.categoriaId), la busca en la lista de categorias:
  const nombreCategoria =
    plato.categoria?.nombre ||
    categorias.find((c) => c.id === plato.categoriaId)?.nombre ||
    "Sin categoría";

  return (
    <article>
      <div className="plato-header">
        <div>
          <h3 className="plato-nombre">{plato.nombre}</h3>
          <span style={{ fontSize: "0.8rem", color: "#78716c", fontWeight: 500 }}>
            {nombreCategoria}
          </span>
        </div>
        <span className="plato-precio">{Number(plato.precio).toFixed(2)}€</span>
      </div>

      {plato.descripcion && <p className="plato-desc">{plato.descripcion}</p>}

      <div className="plato-footer">
        <span className={`badge-estado ${plato.disponible ? "badge-disponible" : "badge-agotado"}`}>
          {plato.disponible ? "Disponible" : "Agotado"}
        </span>

        <div className="plato-acciones">
          <button type="button" className="btn-toggle" onClick={() => onEditar(plato)}>
            {plato.disponible ? "Marcar agotado" : "Poner disponible"}
          </button>
          <button type="button" className="btn-eliminar" onClick={() => onEliminar(plato.id)}>
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}

export default PlatoItem;