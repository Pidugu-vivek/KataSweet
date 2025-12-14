import './SweetCard.css';

interface Sweet {
  _id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

interface SweetCardProps {
  sweet: Sweet;
  isAdmin: boolean;
  onEdit: (sweet: Sweet) => void;
  onDelete: (id: string) => void;
  onPurchase: (id: string) => void;
  onRestock: (id: string, quantity: number) => void;
}

const SweetCard = ({ sweet, isAdmin, onEdit, onDelete, onPurchase, onRestock }: SweetCardProps) => {
  const handleRestock = () => {
    const quantity = prompt('Enter quantity to restock:');
    if (quantity && parseInt(quantity) > 0) {
      onRestock(sweet._id, parseInt(quantity));
    }
  };

  return (
    <div className="sweet-card">
      <div className="sweet-card-header">
        <h3>{sweet.name}</h3>
        <span className="category-badge">{sweet.category}</span>
      </div>
      <div className="sweet-card-body">
        <div className="sweet-info">
          <div className="price">${sweet.price.toFixed(2)}</div>
          <div className={`quantity ${sweet.quantity === 0 ? 'out-of-stock' : ''}`}>
            Stock: {sweet.quantity}
          </div>
        </div>
        <div className="sweet-actions">
          <button
            onClick={() => onPurchase(sweet._id)}
            disabled={sweet.quantity === 0}
            className="btn-purchase"
          >
            {sweet.quantity === 0 ? 'Out of Stock' : 'Purchase'}
          </button>
          {isAdmin && (
            <div className="admin-actions">
              <button onClick={() => onEdit(sweet)} className="btn-edit">
                Edit
              </button>
              <button onClick={() => onDelete(sweet._id)} className="btn-delete">
                Delete
              </button>
              <button onClick={handleRestock} className="btn-restock">
                Restock
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SweetCard;

