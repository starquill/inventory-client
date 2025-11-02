import { useState,useEffect } from "react";

function ItemForm({categories,onItemAdded}){
    const [name,setName]=useState('');
    const [quantity,setQuantity]=useState(0);
    const [selectedCategory,setSelectedCategory]=useState('');
    useEffect(()=>{if(categories.length>0 && !selectedCategory) setSelectedCategory(categories[0]._id)},[categories,selectedCategory])
    const handleSubmit=async(e)=>{
        e.preventDefault()
        if(!name || quantity<=0 || !selectedCategory){
            alert("Please fill out all fields")
            return;
        }
        try{
            const response=await fetch('http://localhost:3000/item',{
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body: JSON.stringify({
                    name:name,
                    quantity:quantity,
                    category:selectedCategory
                })
            })
            if(!response.ok){
                throw new Error('Failed to create item')
            }
            setName('');
            setQuantity(0);
            onItemAdded();
        }catch(error){
            console.error('Error calling item',error)
        }
    }
    return(
        <form onSubmit={handleSubmit}>
            <h3>Create new item</h3>
            <input type="text" 
            placeholder="Item name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            />
            <input type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e)=>setQuantity(e.target.value)}
            />
            <select value={selectedCategory} onChange={(e)=>setSelectedCategory(e.target.value)}>
                    {categories.map((category)=>(
                        <option key={category._id} value={category._id}>
                            {category.name}
                        </option>
                    ))}
            </select>
            <button type="submit">Add Item</button>
        </form>
    )
}
export default ItemForm;