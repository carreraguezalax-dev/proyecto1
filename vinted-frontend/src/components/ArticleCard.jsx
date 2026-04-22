export default function ArticleCard({ article, onOffer }) {
  return (
    <article className="card article-card">
      <div className="article-card__top">
        <div>
          <span className="badge">{article.estado_articulo || 'disponible'}</span>
          <h3>{article.titulo}</h3>
        </div>
        <div className="price">€ {Number(article.precio_base).toFixed(2)}</div>
      </div>

      <p className="article-card__description">
        {article.descripcion || 'Sin descripción. Misterioso, pero funcional.'}
      </p>

      <div className="meta-grid">
        <div>
          <span>ID</span>
          <strong>{article.id_articulo}</strong>
        </div>
        {article.id_vendedor && (
          <div>
            <span>Vendedor</span>
            <strong>{article.id_vendedor}</strong>
          </div>
        )}
      </div>

      <button className="button button--primary button--full" onClick={() => onOffer(article)}>
        Hacer oferta
      </button>
    </article>
  )
}
