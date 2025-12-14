import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { sweetService } from '../services/sweetService';
import { toast } from 'react-toastify';
import SweetCard from '../components/SweetCard';
import SweetModal from '../components/SweetModal';
import SearchBar from '../components/SearchBar';
import './Dashboard.css';

interface Sweet {
  _id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [filteredSweets, setFilteredSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const [searchParams, setSearchParams] = useState({
    name: '',
    category: '',
    minPrice: '',
    maxPrice: '',
  });

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    loadSweets();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [sweets, searchParams]);

  const loadSweets = async () => {
    try {
      const data = await sweetService.getAllSweets();
      setSweets(data);
      setFilteredSweets(data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load sweets');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = async () => {
    if (!searchParams.name && !searchParams.category && !searchParams.minPrice && !searchParams.maxPrice) {
      setFilteredSweets(sweets);
      return;
    }

    try {
      const params: any = {};
      if (searchParams.name) params.name = searchParams.name;
      if (searchParams.category) params.category = searchParams.category;
      if (searchParams.minPrice) params.minPrice = parseFloat(searchParams.minPrice);
      if (searchParams.maxPrice) params.maxPrice = parseFloat(searchParams.maxPrice);

      const data = await sweetService.searchSweets(params);
      setFilteredSweets(data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Search failed');
    }
  };

  const handleCreate = () => {
    setEditingSweet(null);
    setShowModal(true);
  };

  const handleEdit = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this sweet?')) return;

    try {
      await sweetService.deleteSweet(id);
      toast.success('Sweet deleted successfully');
      loadSweets();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete sweet');
    }
  };

  const handlePurchase = async (id: string) => {
    try {
      await sweetService.purchaseSweet(id, 1);
      toast.success('Purchase successful!');
      loadSweets();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Purchase failed');
    }
  };

  const handleRestock = async (id: string, quantity: number) => {
    try {
      await sweetService.restockSweet(id, quantity);
      toast.success('Restock successful!');
      loadSweets();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Restock failed');
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingSweet(null);
    loadSweets();
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>🍬 Sweet Shop Management</h1>
          <p>Welcome, {user?.email} ({user?.role})</p>
        </div>
        <button onClick={logout} className="btn-logout">
          Logout
        </button>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-actions">
          <SearchBar searchParams={searchParams} setSearchParams={setSearchParams} />
          {isAdmin && (
            <button onClick={handleCreate} className="btn-create">
              + Add New Sweet
            </button>
          )}
        </div>

        <div className="sweets-grid">
          {filteredSweets.length === 0 ? (
            <div className="empty-state">
              <p>No sweets found. {isAdmin && 'Create your first sweet!'}</p>
            </div>
          ) : (
            filteredSweets.map((sweet) => (
              <SweetCard
                key={sweet._id}
                sweet={sweet}
                isAdmin={isAdmin}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onPurchase={handlePurchase}
                onRestock={handleRestock}
              />
            ))
          )}
        </div>
      </div>

      {showModal && (
        <SweetModal
          sweet={editingSweet}
          onClose={handleModalClose}
          onSave={handleModalClose}
        />
      )}
    </div>
  );
};

export default Dashboard;

