import React, { useState } from 'react';

function OrderForm() {

  const [order, setOrder] = useState({
    customer_reference: '',
    product_reference: '',
    order_number: '',
    order_date: '',
    quantity: '',
    amount: '',
    gstamount: '',
    billamount: ''
  });

  const handleChange = (e) => {
    setOrder({
      ...order,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(order);
  };

  return (
    <div className="container mt-4">
      <h2>Add Order</h2>

      <form onSubmit={handleSubmit}>

        <label>Customer Reference</label>
        <input
          type="text"
          name="customer_reference"
          className="form-control mb-3"
          value={order.customer_reference}
          onChange={handleChange}
        />

        <label>Product Reference</label>
        <input
          type="text"
          name="product_reference"
          className="form-control mb-3"
          value={order.product_reference}
          onChange={handleChange}
        />

        <label>Order Number</label>
        <input
          type="text"
          name="order_number"
          className="form-control mb-3"
          value={order.order_number}
          onChange={handleChange}
        />

        <label>Order Date</label>
        <input
          type="date"
          name="order_date"
          className="form-control mb-3"
          value={order.order_date}
          onChange={handleChange}
        />

        <label>Quantity</label>
        <input
          type="number"
          name="quantity"
          className="form-control mb-3"
          value={order.quantity}
          onChange={handleChange}
        />

        <label>Amount</label>
        <input
          type="number"
          name="amount"
          className="form-control mb-3"
          value={order.amount}
          onChange={handleChange}
        />

        <label>GST Amount</label>
        <input
          type="number"
          name="gstamount"
          className="form-control mb-3"
          value={order.gstamount}
          onChange={handleChange}
        />

        <label>Bill Amount</label>
        <input
          type="number"
          name="billamount"
          className="form-control mb-3"
          value={order.billamount}
          onChange={handleChange}
        />

        <button type="submit" className="btn btn-primary">
          Add Order
        </button>

      </form>
    </div>
  );
}

export default OrderForm;