import { useState,useEffect } from "react"
import CategoryForm from '../componenets/categoryForm'
import ItemForm from '../componenets/ItemForm'
import ItemList from '../componenets/ItemList';
import CategoryList from '../componenets/CategoryList';
import EditItemModal from '../componenets/EditItemModal';

function InventoryPage(){
  const [categories,setCategories]=useState([]);
  const [editingItem, setEditingItem] = useState(null);
  
  const [items,setItem]=useState([]);
  const categoryFetch=async()=>{
    try{
    const response=await fetch('http://localhost:3000/categories');
    const data=await response.json();
    setCategories(data)
    }catch(error){
      console.error('Error fetching categories',error);
    }
  }
  const itemFetch=async()=>{
    try{
      const response=await fetch('http://localhost:3000/item');
      const data=await response.json();
      setItem(data);
    }catch(error){
      console.error('Error fetching items',error);
    }
  }
  useEffect(()=>{categoryFetch(); itemFetch();},[]);
  const handleItemUpdated = (updatedItem) => {
    const updatedItemsList = items.map(item =>
      item._id === updatedItem._id ? updatedItem : item
    );
    setItem(updatedItemsList);
  };
 
  return(
    <div>
      <h1>Inventory Management System</h1>
      <CategoryForm FetchCategory={categoryFetch}/>
      <hr />
      <ItemForm categories={categories} onItemAdded={itemFetch} />
      <hr />
      <CategoryList 
        categories={categories} categoryFetch={categoryFetch} itemFetch={itemFetch}/>
      <hr />
      <ItemList items={items} fetchItems={itemFetch} onEditClick={(item)=>setEditingItem(item)} />
      <hr />
      <EditItemModal 
        item={editingItem} 
        categories={categories}
        onClose={() => setEditingItem(null)}
        onItemUpdated={handleItemUpdated}
      />
    </div>
  )
}

export default InventoryPage;
