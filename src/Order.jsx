//onchange
import React,{useState} from 'react';
function Order() {
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState(0);
    const [address,setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('');
    const [deliveryType, setDeliveryType] = useState('');
    function handleNameChange(event) {
        setName(event.target.value);
    }
function handleQuantityChange(event) {
        setQuantity(event.target.value);
    }
function handleAddressChange(event) {
        setAddress(event.target.value);
    }
    function handlePaymentMethodChange(event) {
        setPaymentMethod(event.target.value);
    }
    function handleDeliveryTypeChange(event) {
        setDeliveryType(event.target.value);
    }
  return (
    <div>
      <input value={name} onChange={handleNameChange} placeholder="Enter your name" />
      <p>Name: {name} </p>
      <hr/>
      <input type="number" value={quantity} onChange={handleQuantityChange} placeholder="Enter quantity" />
      <p>Quantity : {quantity}</p>
      <hr/>
      <textarea value={address} onChange={handleAddressChange} placeholder="Enter your address"></textarea>
      <p>address: {address}</p>
      <hr/>
      <select value={paymentMethod} onChange={handlePaymentMethodChange}>
        <option value="">Select payment method</option>
        <option value="Credit card">Credit Card</option>
        <option value="Debit card">Debit Card</option>
        <option value="UPI">UPI</option>
        <option value="Net banking">Net Banking</option>
        <option value="Cash on delivery">Cash on Delivery</option>
        </select>
      <p>Payment Method: {paymentMethod}</p>
      <hr/>
      <label>
        <input type="radio" value="Pickup" checked={deliveryType === 'Pickup'} onChange={handleDeliveryTypeChange}/>
        Pickup
        
      </label>
      <label>
        <input type="radio" value="Home Delivery" checked={deliveryType === 'Home Delivery'} onChange={handleDeliveryTypeChange}/>
       Home Delivery
      </label>
        <p>Delivery Type: {deliveryType}</p>
    </div>
  );
}
export default Order;