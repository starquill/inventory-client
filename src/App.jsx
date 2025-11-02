import { useState,useEffect } from "react"
import CategoryForm from './componenets/categoryForm'
import ItemForm from './componenets/ItemForm'

function App(){
  const [categories,setCategories]=useState([]);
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
  return(
    <div>
      <h1>Inventory Management System</h1>
      <CategoryForm FetchCategory={categoryFetch}/>
      <hr />
      <ItemForm categories={categories} onItemAdded={itemFetch} />
      <h2>categories</h2>
      <ul>{ 
      categories.map(category=>(
        <li key={category._id}>{category.name}</li>
      ))}</ul>
      <h2>Items</h2>
      <ul>
        {
          items.map(item=>(
            <li key={item._id}>
              <strong>{item.name}</strong> - Quantity: {item.quantity}
              <em> (Category: {item.category?.name})</em>
            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default App;
