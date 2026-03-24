// import React from 'react';

// export default function PaymentButton({ amount }) {
//   const handlePayment = async () => {
//     const response = await fetch('http://localhost:5000/api/payment/create-order', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ amount: amount * 100 })
//     });
//     const order = await response.json();

//     const options = {
//       key: 'YOUR_KEY_ID',
//       amount: order.amount,
//       currency: order.currency,
//       name: 'PKN Link Networks',
//       description: 'Payment for service',
//       order_id: order.id,
//       handler: function (response) {
//         alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
//       },
//       theme: { color: '#3399cc' }
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   };

//   return <button className="payment-btn" onClick={handlePayment}>Pay ₹{amount}</button>;
// }



import React from 'react';
// import './PaymentButton.css';

export default function PaymentButton({ amount }) {
  const handlePayment = async () => {
    const response = await fetch('http://localhost:5000/api/payment/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: amount * 100 }) // amount in paise
    });
    const order = await response.json();

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID, // or 'rzp_test_xxxxx'
      amount: order.amount,
      currency: order.currency,
      name: 'PKN Link Networks',
      description: 'Payment for service',
      order_id: order.id,
      handler: function (response) {
        alert(`✅ Payment successful! Payment ID: ${response.razorpay_payment_id}`);
        // TODO: optionally call your backend /verify route here
      },
      theme: { color: '#3399cc' }
    };

    const rzp = new window.Razorpay(options);

    rzp.on('payment.failed', function (response) {
      console.error('Payment failed:', response.error);
      alert('❌ Payment failed: ' + response.error.description);
    });

    rzp.open();
  };

  return (
    <button className="payment-btn" onClick={handlePayment}>
      Pay ₹{amount}
    </button>
  );
}
