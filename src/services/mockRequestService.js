const STORAGE_KEY = 'tourism_expert_requests_v1';
const DELAY_MS = 600;

const defaultRequests = [
  {
    id: 'req-101',
    tourId: 'tour-001',
    destination: 'Карпатський трекінг: Говерла та Петрос',
    tripType: 'active',
    days: 4,
    touristsCount: 3,
    budget: 20000,
    needGuide: true,
    notes: 'Потрібне спорядження для трекінгу та трансфер із вокзалу Івано-Франківська.'
  },
  {
    id: 'req-102',
    tourId: 'tour-002',
    destination: 'Термальні джерела та виноробні Закарпаття',
    tripType: 'wellness',
    days: 5,
    touristsCount: 2,
    budget: 25000,
    needGuide: false,
    notes: 'Сімейний відпочинок, бажано готель із басейном та сніданками.'
  }
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let shouldFailNext = false;
export const triggerNextFail = () => {
  shouldFailNext = true;
};

const getCollection = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultRequests));
    return defaultRequests;
  }
  return JSON.parse(raw);
};
  const saveCollection = (items) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  export const mockRequestService = {
    async getAll() {
      await wait(DELAY_MS);
      if (shouldFailNext) {
      shouldFailNext = false;
      throw new Error('Імітація збою з’єднання із сервером експертної системи.');
    }
    return getCollection();
    },

    async getById(id){
      await wait(DELAY_MS);
      const item = getCollection().find((r) => r.id === id);
      if (!item) throw new Error('Заявку не знайдено (404)');
      return item;
    },

    async create(data) {
      await wait(DELAY_MS);
      const newItem = { id: `req-${Date.now()}`, ...data };
      const collection = getCollection();
      saveCollection([...collection, newItem]);
      return newItem;
    },

    async update(id, data) {
      await wait(DELAY_MS);
      const collection = getCollection();
      const index = collection.findIndex((r) => r.id === id);
      if (index === -1) throw new Error('Заявку для оновлення не знайдено');

      const updated = { ...collection[index], ...data };
      collection[index] = updated;
      saveCollection(collection);
      return updated;
    },

    async delete(id) {
      await wait(DELAY_MS);
      const collection = getCollection();
      saveCollection(collection.filter((r) => r.id !== id));
      return true;
    }
  };