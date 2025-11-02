import { useState } from "react";

function CategoryForm({FetchCategory}){
    const [name,setName]=useState('');
    const handleSubmit = async(e)=>{
        e.preventDefault();
        if(!name){
            console.log("Enter category name");
        }

        try{
            const response=await fetch('http://localhost:3000/categories',{
                method:'POST',
                headers:{
                    'Content-Type':'Application/json'
                },
                body:JSON.stringify({name:name})
            })
            if(!response.ok){
                throw new Error('Failed to create category')
            }
            setName('')
            FetchCategory();

        }catch(error){
            console.error("Error creating category",error);
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <h3>Create a new category</h3>
            <input type="text"
            placeholder="Category Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            />
            <button>Add new category</button>
        </form>
    )
}
export default CategoryForm