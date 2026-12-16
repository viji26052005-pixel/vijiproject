
import React, { useState } from 'react';
import './Addproduct.css';

function Addproduct() {

  const [product, setProduct] = useState({
    productname: '',
    productcode: '',
    price: '',
    gst: '',
    foodproduct: false,
    image: null
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    setProduct(prev => ({
      ...prev,
      [name]:
        type === 'checkbox' ? checked :
        type === 'file' ? files[0] :
        value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      // STEP 1: Get CSRF token from Django
      const csrfResponse = await fetch(
        'https://viji-django-latest.onrender.com/csrf/',
        {
          method: 'GET',
          credentials: 'include'
        }
      );

      if (!csrfResponse.ok) {
        throw new Error('Unable to get CSRF token');
      }

      const csrfData = await csrfResponse.json();

      const csrfToken = csrfData.csrfToken;

      if (!csrfToken) {
        throw new Error('CSRF token not found');
      }

      // STEP 2: Create FormData
      const formData = new FormData();

      formData.append('productname', product.productname);
      formData.append('productcode', product.productcode);
      formData.append('price', product.price);
      formData.append('gst', product.gst);
      formData.append('foodproduct', product.foodproduct);

      if (product.image) {
        formData.append('image', product.image);
      }

      // STEP 3: Send product to Django
      const response = await fetch(
        'https://viji-django-latest.onrender.com/Inventory/api/product/',
        {
          method: 'POST',
          headers: {
            'X-CSRFToken': csrfToken
          },
          credentials: 'include',
          body: formData
        }
      );

      const data = await response.json();

      if (response.ok) {

        alert('Product added successfully!');

        setProduct({
          productname: '',
          productcode: '',
          price: '',
          gst: '',
          foodproduct: false,
          image: null
        });

        e.target.reset();

      } else {
        console.log('API Error:', data);
        alert(JSON.stringify(data));
      }

    } catch (error) {
      console.error('Error:', error);
      alert(error.message);
    }
  };

  return (
    <div className="product-container">

      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>

        <label>Product Name</label>
        <input
          type="text"
          name="productname"
          value={product.productname}
          onChange={handleChange}
          required
        />

        <label>Product Code</label>
        <input
          type="text"
          name="productcode"
          value={product.productcode}
          onChange={handleChange}
          required
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <label>GST</label>
        <input
          type="number"
          name="gst"
          value={product.gst}
          onChange={handleChange}
          required
        />

        <label>
          <input
            type="checkbox"
            name="foodproduct"
            checked={product.foodproduct}
            onChange={handleChange}
          />
          Food Product
        </label>

        <label>Product Image</label>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
        />

        <button type="submit">
          Add Product
        </button>

      </form>

    </div>
  );
}

export default Addproduct;
