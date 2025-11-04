import { useState } from "react";

function CategoryForm({ FetchCategory }) {
  const [name, setName] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) {
      console.log("Enter category name");
    }

    const token = localStorage.getItem('token');
    if (!token) {
      alert('You are not logged in!');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name: name })
      })
      if (!response.ok) {
        throw new Error('Failed to create category');
      }
      setName('')
      FetchCategory();

    } catch (error) {
      console.error("Error creating category", error);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
    </form>
  )
}
export default CategoryForm;