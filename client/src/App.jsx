import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');

  const loadItems = async () => {
    const res = await axios.get('http://localhost:3001/items');
    setItems(res.data);
  };

  const addItem = async () => {
    if (name.trim() === '') return;
    await axios.post('http://localhost:3001/items', { name });
    setName('');
    loadItems();
  };

  const removeItem = async (id) => {
    await axios.delete(`http://localhost:3001/items/${id}`);
    loadItems();
  };

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Lista de Compras</h1>
      <input
        type="text"
        placeholder="Adicionar item"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addItem}>Adicionar</button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name}{' '}
            <button onClick={() => removeItem(item.id)}>Remover</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
