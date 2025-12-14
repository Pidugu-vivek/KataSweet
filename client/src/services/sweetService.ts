import axios from 'axios';

const API_URL = '/api/sweets';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const sweetService = {
  async getAllSweets() {
    const response = await axios.get(API_URL, getAuthHeaders());
    return response.data.sweets;
  },

  async searchSweets(params: { name?: string; category?: string; minPrice?: number; maxPrice?: number }) {
    const queryParams = new URLSearchParams();
    if (params.name) queryParams.append('name', params.name);
    if (params.category) queryParams.append('category', params.category);
    if (params.minPrice) queryParams.append('minPrice', params.minPrice.toString());
    if (params.maxPrice) queryParams.append('maxPrice', params.maxPrice.toString());
    
    const response = await axios.get(`${API_URL}/search?${queryParams}`, getAuthHeaders());
    return response.data.sweets;
  },

  async createSweet(sweet: { name: string; category: string; price: number; quantity: number }) {
    const response = await axios.post(API_URL, sweet, getAuthHeaders());
    return response.data.sweet;
  },

  async updateSweet(id: string, sweet: Partial<{ name: string; category: string; price: number; quantity: number }>) {
    const response = await axios.put(`${API_URL}/${id}`, sweet, getAuthHeaders());
    return response.data.sweet;
  },

  async deleteSweet(id: string) {
    const response = await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
    return response.data;
  },

  async purchaseSweet(id: string, quantity: number) {
    const response = await axios.post(`${API_URL}/${id}/purchase`, { quantity }, getAuthHeaders());
    return response.data.sweet;
  },

  async restockSweet(id: string, quantity: number) {
    const response = await axios.post(`${API_URL}/${id}/restock`, { quantity }, getAuthHeaders());
    return response.data.sweet;
  },
};

