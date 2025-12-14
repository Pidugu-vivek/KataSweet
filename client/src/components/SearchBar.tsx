import './SearchBar.css';

interface SearchBarProps {
  searchParams: {
    name: string;
    category: string;
    minPrice: string;
    maxPrice: string;
  };
  setSearchParams: (params: any) => void;
}

const SearchBar = ({ searchParams, setSearchParams }: SearchBarProps) => {
  const handleChange = (field: string, value: string) => {
    setSearchParams({
      ...searchParams,
      [field]: value,
    });
  };

  const handleClear = () => {
    setSearchParams({
      name: '',
      category: '',
      minPrice: '',
      maxPrice: '',
    });
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by name..."
        value={searchParams.name}
        onChange={(e) => handleChange('name', e.target.value)}
        className="search-input"
      />
      <input
        type="text"
        placeholder="Category..."
        value={searchParams.category}
        onChange={(e) => handleChange('category', e.target.value)}
        className="search-input"
      />
      <input
        type="number"
        placeholder="Min price"
        value={searchParams.minPrice}
        onChange={(e) => handleChange('minPrice', e.target.value)}
        className="search-input"
        min="0"
        step="0.01"
      />
      <input
        type="number"
        placeholder="Max price"
        value={searchParams.maxPrice}
        onChange={(e) => handleChange('maxPrice', e.target.value)}
        className="search-input"
        min="0"
        step="0.01"
      />
      <button onClick={handleClear} className="btn-clear">
        Clear
      </button>
    </div>
  );
};

export default SearchBar;

