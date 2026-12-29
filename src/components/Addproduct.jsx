
import React, { useState } from 'react';
import './Addproduct.css';

const API_URL = 'https://viji-django-latest.onrender.com';

function Addproduct() {

  const [product, setProduct] = useState({
    productname: '',
    productcode: '',
    price: '',
    gst: '',
    foodproduct: false,
    image: null
  });

  const [loading, setLoading] = useState(false);

  // =====================================
  // HANDLE INPUT CHANGE
  // =====================================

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


  // =====================================
  // HANDLE FORM SUBMIT
  // =====================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {

      // STEP 1: GET CSRF TOKEN

      const csrfResponse = await fetch(
        `${API_URL}/csrf/`,
        {
          method: 'GET',
          credentials: 'include',
          headers: {
            Accept: 'application/json'
          }
        }
      );

      if (!csrfResponse.ok) {
        throw new Error('Unable to get CSRF token');
      }

      const csrfData = await csrfResponse.json();

      const csrfToken = csrfData.csrfToken;

      if (!csrfToken) {
        throw new Error('CSRF token not received');
      }


      // STEP 2: CREATE FORMDATA

      const formData = new FormData();

      formData.append(
        'productname',
        product.productname.trim()
      );

      formData.append(
        'productcode',
        product.productcode.trim()
      );

      formData.append('price', product.price);
      formData.append('gst', product.gst);
      formData.append(
        'foodproduct',
        String(product.foodproduct)
      );


      // STEP 3: ADD IMAGE

      if (product.image instanceof File) {

        formData.append(
          'image',
          product.image,
          product.image.name
        );

      }

      console.log('Selected Image:', product.image);
      console.log('FormData Image:', formData.get('image'));


      // STEP 4: SEND DATA TO DJANGO

      const response = await fetch(
        `${API_URL}/Inventory/api/product/`,
        {
          method: 'POST',

          credentials: 'include',

          headers: {
            'X-CSRFToken': csrfToken,
            Accept: 'application/json'
          },

          body: formData
        }
      );


      // STEP 5: READ RESPONSE

      const contentType = response.headers.get('content-type');

      const data = contentType?.includes('application/json')
        ? await response.json()
        : await response.text();


      // STEP 6: CHECK RESPONSE

      if (!response.ok) {

        console.error('API Error:', data);

        if (response.status === 403) {
          throw new Error(
            '403 Forbidden: CSRF token or login session problem.'
          );
        }

        if (response.status === 401) {
          throw new Error('Please login again.');
        }

        throw new Error(
          typeof data === 'object'
            ? JSON.stringify(data)
            : data
        );

      }


      // STEP 7: CHECK SAVED IMAGE

      console.log('Product Saved Response:', data);

      if (!data.image) {
        console.warn('Product saved, but image was not saved.');
      } else {
        console.log('Saved Image URL:', data.image);
      }


      alert(
        data.image
          ? 'Product and image added successfully!'
          : 'Product added, but image is missing.'
      );


      // STEP 8: RESET FORM

      setProduct({
        productname: '',
        productcode: '',
        price: '',
        gst: '',
        foodproduct: false,
        image: null
      });

      e.target.reset();

    }

    catch (error) {

      console.error('Product Add Error:', error);

      alert(error.message);

    }

    finally {

      setLoading(false);

    }

  };


  // =====================================
  // UI
  // =====================================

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


        {product.image && (
          <p>
            Selected: {product.image.name}
          </p>
        )}


        <button
          type="submit"
          disabled={loading}
        >

          {loading ? 'Adding Product...' : 'Add Product'}

        </button>

      </form>

    </div>

  );

}

export default Addproduct;
