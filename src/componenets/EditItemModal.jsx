import { useState, useEffect } from 'react';

function EditItemModal({ item, categories,onClose,onItemUpdated }) {
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState('');
    useEffect(() => {
        if(item){
          setName(item.name);
          setQuantity(item.quantity);
          setSelectedCategory(item.category?._id || ''); 
        }
      }, [item]);
      const handleSubmit = async (e) => {
        e.preventDefault();
        const updatedData = { name, quantity, category: selectedCategory };
      try {
        const response = await fetch(`http://localhost:3000/item/${item._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedData),
        });
  
        if (!response.ok) throw new Error('Failed to update item');
        
        const updatedItem = await response.json();
        
        onItemUpdated(updatedItem); 
        onClose();
  
      } catch (error) {
        console.error('Error updating item:', error);
      }
    };

      if (!item) {
        return null;
      }
      return (
        <div className="modal-backdrop">
        <div className="modal-content">
          <h2>Edit Item: {item.name}</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)} 
            />
            <input
              type="number"
              value={quantity} 
              onChange={(e) => setQuantity(e.target.value)}
            />
            <select
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
            <button type="submit">Save Changes</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </form>
        </div>
      </div>
      );
    }
    export default EditItemModal;