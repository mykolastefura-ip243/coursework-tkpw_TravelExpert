const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/tour-requests';

export const apiRequestService = {
  async getAll() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`Помилка HTTP: ${res.status}`)
    return await res.json();
  },

  async getById(id) {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error(`Помилка HTTP: ${res.status}`)
    return await res.json();
  },

  async create(data) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`Помилка створення: ${res.status}`)
    return await res.json();
  },

  async update(id, data) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`Помилка оновлення: ${res.status}`)
    return await res.json();
  },

  async delete(id) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error(`Помилка видалення: ${res.status}`)
    return true;
  }
}