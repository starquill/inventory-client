function ItemList({items,fetchItems,onEditClick}){
    const handleDelete=async (ItemId)=>{
        if(!window.confirm('Are you sure you want to delete this item?')){
            return
        }
        const token = localStorage.getItem('token');
        if (!token) {
          alert('You are not logged in!');
          return;
        }
        try{
            const response=await fetch(`http://localhost:3000/item/${ItemId}`,{
                method:'DELETE',
                headers: {
                  'Authorization': `Bearer ${token}`
                }
                
            })
            if(!response.ok)
                throw new Error('failed to delete item');
            fetchItems();
        }catch(error){
            console.error('Error deleting item:', error);
        }
    }
    return(
        <div>
        <h2>Items</h2>
        <ul>
          {items.map(item => (
            <li key={item._id}>
              <strong>{item.name}</strong> - Quantity: {item.quantity}
              <em> (Category: {item.category?.name})</em>
              <button onClick={() => onEditClick(item)}>Edit</button>
              <button onClick={() => handleDelete(item._id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
}
export default ItemList;