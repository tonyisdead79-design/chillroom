// Simple coin utilities stored in localStorage
export const getCoins = () => {
  const saved = localStorage.getItem('coins');
  return saved ? parseInt(saved, 10) : 0;
};

export const setCoins = (amount) => {
  localStorage.setItem('coins', String(Math.max(0, Math.floor(amount))));
};

export const addCoins = (amount) => {
  if (!amount || amount <= 0) return getCoins();
  const current = getCoins();
  const next = current + Math.floor(amount);
  setCoins(next);
  return next;
};

export const spendCoins = (amount) => {
  const current = getCoins();
  const cost = Math.floor(amount);
  if (cost <= 0 || cost > current) return null;
  const next = current - cost;
  setCoins(next);
  return next;
};

export default { getCoins, setCoins, addCoins, spendCoins };
