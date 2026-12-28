'use client';

import { money } from '../lib/format';

export default function ProductCard({ p, admin, onEdit, onDelete, onOrder, getImage }) {
  const seed = String(p.sku || p.name || '').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const rating = p.rating ? Number(p.rating) : 4.3 + (seed % 7) / 10;
  const reviews = p.reviews ? Number(p.reviews) : 40 + (seed % 180);
  const filled = Math.max(0, Math.min(5, Math.round(rating)));
  const stars = '★★★★★'.slice(0, filled) + '☆☆☆☆☆'.slice(0, 5 - filled);

  return (
    <article className="prodCard">
      <div className="prodImgWrap">
        <img src={getImage(p)} alt={p.name} />
        <span className="badge ok prodBadge">{p.category}</span>
        {p.featured && <span className="badge prodBadge2">Featured</span>}
        {(onOrder || admin) && (
          <button
            type="button"
            className="plusBtn"
            title={onOrder ? 'Add to cart / order' : 'Edit product'}
            aria-label={onOrder ? 'Add ' + p.name + ' to cart' : 'Edit ' + p.name}
            disabled={!!onOrder && Number(p.quantity) <= 0}
            onClick={() => (onOrder ? onOrder(p) : onEdit(p))}
          >
            +
          </button>
        )}
      </div>
      <div className="prodBody">
        <h3>{p.name}</h3>
        <div className="muted">{p.brand ? p.brand + ' | ' : ''}SKU: {p.sku}</div>
        {p.description && <p className="muted prodDesc">{p.description}</p>}
        <div className="stars" aria-label={'Rated ' + rating.toFixed(1) + ' out of 5'}>
          {stars} <span>{rating.toFixed(1)} ({reviews})</span>
        </div>
        <div className="priceRow">
          <span className="price">{money(p.price)}</span>
          {Number(p.quantity) > 0 ? (
            <span className="badge ok">In stock: {p.quantity} {p.unit || 'pcs'}</span>
          ) : (
            <span className="badge">Out of stock</span>
          )}
        </div>
        {admin && (
          <div style={{ marginTop: 12 }}>
            <button className="small secondary" onClick={() => onEdit(p)}>Edit</button>
            <button className="danger" onClick={() => onDelete(p)}>Delete</button>
          </div>
        )}
      </div>
    </article>
  );
}
