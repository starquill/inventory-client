import { useState,useEffect } from "react"
import CategoryForm from './componenets/categoryForm'

function App(){
  const [categories,setCategories]=useState([]);
  const categoryFetch=async()=>{
    try{
    const response=await fetch('http://localhost:3000/categories');
    const data=await response.json();
    setCategories(data)
    }catch(error){
      console.error('Error fetching categories',error);
    }
  }
  useEffect(()=>{categoryFetch()},[]);
  return(
    <div>
      <h1>Inventory Management System</h1>
      <CategoryForm FetchCategory={categoryFetch}/>
      <h2>categories</h2>
      <ul>{ 
      categories.map(category=>(
        <li key={category._id}>{category.name}</li>
      ))}</ul>
    </div>
  )
}

export default App;
