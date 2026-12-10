import React, { useState } from 'react';
import './CustomerAddForm.css';

function CustomerAddForm() {

  const [customer, setCustomer] = useState({
    customer_name: '',
    orderyear: ''
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(customer);
  };

  return (
    <div className="customer-form-container">

      <h2>Add Customer</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="customer_name"
          placeholder="Customer Name"
          value={customer.customer_name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="orderyear"
          placeholder="Order Year"
          value={customer.orderyear}
          onChange={handleChange}
        />

        <button type="submit">Add Customer</button>

      </form>

    </div>
  );
}

export default CustomerAddForm;