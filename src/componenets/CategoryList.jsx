function CategoryList({categories,categoryFetch,itemFetch}){
    const handleDelete=async(CategoryId)=>{
        if(!window.confirm('Are you sure you want to delete this category?'))
            return;
        const token = localStorage.getItem('token');
        if (!token) {
        alert('You are not logged in!');
        return;
        }
        try{
            const response=await fetch(`http://localhost:3000/categories/${CategoryId}`,{
                method:'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                  }
            })
            if(!response.ok)
                throw new Error('Failed to delete category');
            categoryFetch();
            itemFetch();
        }catch(error){
            console.error('Error deleting Category:', error);
        }

    }
    return(
        <div>
        <h2>Categories</h2>
        <ul>
        {
            categories.map(category=>(
                <li key={category._id}>{category.name}
                <button onClick={()=>handleDelete(category._id)}>Delete</button>
            </li>
            ))
        }
        </ul>
        </div>
    )
}
export default CategoryList;