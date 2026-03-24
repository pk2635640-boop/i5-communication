// import React from 'react';
// import { Link } from 'react-router-dom';
// const CreateQuote = () => {
//   return (
//     <div style={{padding: "2rem"}}>
//       <h1>Create Quote Page</h1>
//       <p>This is where you build your quote form or other content.</p>
//     </div>
//   );
// };

// export default CreateQuote;

// import React, { useState } from 'react';

// export default function CreateQuote() {
//   const [lanQty, setLanQty] = useState(0);
//   const [fiberQty, setFiberQty] = useState(0);
//   const [cctvQty, setCctvQty] = useState(0);

//   // Example unit costs – adjust to real rates
//   const LAN_COST = 20;           // per meter
//   const FIBER_COST = 50;         // per splice
//   const CCTV_COST = 1500;        // per camera

//   const total = (lanQty * LAN_COST) + (fiberQty * FIBER_COST) + (cctvQty * CCTV_COST);

//   return (
//     <div className="quote-page max-w-xl mx-auto p-6">
//       <h1 className="text-3xl font-bold mb-6 text-center">Create Your Quote</h1>

//       <div className="space-y-4">
//         <div>
//           <label>LAN Cables (meters): </label>
//           <input type="number" value={lanQty} min="0"
//                  onChange={e => setLanQty(Number(e.target.value))}
//                  className="border p-1 ml-2 w-24"/>
//         </div>

//         <div>
//           <label>Fiber Splicing (points): </label>
//           <input type="number" value={fiberQty} min="0"
//                  onChange={e => setFiberQty(Number(e.target.value))}
//                  className="border p-1 ml-2 w-24"/>
//         </div>

//         <div>
//           <label>CCTV Cameras (units): </label>
//           <input type="number" value={cctvQty} min="0"
//                  onChange={e => setCctvQty(Number(e.target.value))}
//                  className="border p-1 ml-2 w-24"/>
//         </div>
//       </div>

//       <div className="mt-6 text-xl font-semibold text-center">
//         Total Cost: ₹ {total}
//       </div>
//     </div>
//   );
// }


// import React, { useState } from 'react';
// import '../pages/CreateQuote.css';  // 👈 import the CSS below

// export default function CreateQuote() {
//   const [lanQty, setLanQty]     = useState(0);
//   const [fiberQty, setFiberQty] = useState(0);
//   const [cctvQty, setCctvQty]   = useState(0);

//   // 💰 Unit costs – adjust to your actual rates
//   const LAN_COST   = 20;    // per meter
//   const FIBER_COST = 50;    // per splice
//   const CCTV_COST  = 1500;  // per camera

//   const total = (lanQty * LAN_COST) + (fiberQty * FIBER_COST) + (cctvQty * CCTV_COST);

//   return (
//     <div className="quote-page">
//       <h1 className="quote-title">Create Your Quote</h1>

//       <div className="services-grid">

//         {/* LAN */}
//         <div className="service-card">
//           <div className="service-info">
//             <h2>LAN Cables</h2>
//             <p>High-speed Ethernet cable installation (₹{LAN_COST}/meter)</p>
//           </div>
//           <div className="service-inputs">
//             <input
//               type="number"
//               min="0"
//               value={lanQty}
//               onChange={e => setLanQty(Number(e.target.value))}
//             />
//             <span className="subtotal">₹ {lanQty * LAN_COST}</span>
//           </div>
//         </div>

//         {/* Fiber */}
//         <div className="service-card">
//           <div className="service-info">
//             <h2>Fiber Splicing</h2>
//             <p>Professional fiber optic splicing (₹{FIBER_COST}/splice)</p>
//           </div>
//           <div className="service-inputs">
//             <input
//               type="number"
//               min="0"
//               value={fiberQty}
//               onChange={e => setFiberQty(Number(e.target.value))}
//             />
//             <span className="subtotal">₹ {fiberQty * FIBER_COST}</span>
//           </div>
//         </div>

//         {/* CCTV */}
//         <div className="service-card">
//           <div className="service-info">
//             <h2>CCTV Cameras</h2>
//             <p>Camera supply & installation (₹{CCTV_COST}/camera)</p>
//           </div>
//           <div className="service-inputs">
//             <input
//               type="number"
//               min="0"
//               value={cctvQty}
//               onChange={e => setCctvQty(Number(e.target.value))}
//             />
//             <span className="subtotal">₹ {cctvQty * CCTV_COST}</span>
//           </div>
//         </div>

//       </div>

//       <div className="grand-total">
//         Grand Total: <strong>₹ {total}</strong>
//       </div>
//     </div>
//   );
// }



// import React, { useState } from 'react';
// import '../pages/CreateQuote.css';

// export default function CreateQuote() {

//   const servicesList = [
//     { name: 'UTP Cable',            rate: 15,   unit: 'meter' },
//     { name: 'Cat 6A',               rate: 20,   unit: 'meter' },
//     { name: 'iKeyTerm', rate: 150, unit: 'piece' },
//     { name: 'Back box',             rate: 25,   unit: 'piece' },
//     { name: 'Faceplate',            rate: 25,   unit: 'piece' },
//     { name: 'Patch pannel',         rate: 1500, unit: 'piece' },
//     { name: 'Fiber cable',          rate: 35,   unit: 'meter' },
//     { name: 'Fiber core splicing',  rate: 300,  unit: 'splice' },
//     { name: 'CCTV installation',    rate: 500,  unit: 'camera' },
//   {name:'Rack installation' , rate :3000, unit:'rack'},
//    { name: 'Site visited',         rate: 1500, unit: 'visit' }
//   ];

//   // 👉 use string '' instead of 0 for empty
//   const [quantities, setQuantities] = useState(
//     servicesList.reduce((acc, _, idx) => ({ ...acc, [idx]: '' }), {})
//   );

//   const handleChange = (idx, value) => {
//     // allow only digits
//     if (/^\d*$/.test(value)) {
//       setQuantities({ ...quantities, [idx]: value });
//     }
//   };

//   // Convert each value to number safely for total
//   const total = servicesList.reduce(
//     (sum, s, idx) => sum + (parseInt(quantities[idx] || 0, 10) * s.rate),
//     0
//   );

//   return (
//     <div className="quote-page">
//       <h1 className="quote-title">Create Your Quote</h1>
//       <h2 style={{textAlign:'center'}}> Service Charges </h2>

//       <div className="services-grid">
//         {servicesList.map((service, idx) => (
//           <div key={service.name} className="service-card">
//             <div className="service-info">
//               <h2>{service.name}</h2>
//               <p>₹{service.rate} / {service.unit}</p>
//             </div>

//             <div className="service-inputs">
//               <input
//                 type="text"               // 👈 text so we can control the value
//                 inputMode="numeric"       // mobile keyboard shows numbers
//                 value={quantities[idx]}   // '' shows blank instead of 0
//                 onChange={e => handleChange(idx, e.target.value)}
//               />
//               <span className="subtotal">
//                 ₹ { (parseInt(quantities[idx] || 0, 10)) * service.rate }
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grand-total">
//         Grand Total: <strong>₹ {total}</strong>
//       </div>
//     </div>
//   );
// }






import React, { useState } from 'react';
import './CreateQuote.css';
import PaymentButton from '../PaymentButton';

export default function CreateQuote() {
  const servicesList = [
    { name: 'UTP Cable',            rate: 15,   unit: 'meter' },
    { name: 'Cat 6A',               rate: 20,   unit: 'meter' },
    { name: 'iKeyTerm',             rate: 150,  unit: 'piece' },
    { name: 'Back box',             rate: 25,   unit: 'piece' },
    { name: 'Faceplate',            rate: 25,   unit: 'piece' },
    { name: 'Patch pannel',         rate: 1500, unit: 'piece' },
    { name: 'Fiber cable',          rate: 35,   unit: 'meter' },
    { name: 'Fiber core splicing',  rate: 300,  unit: 'splice' },
    { name: 'CCTV installation',    rate: 500,  unit: 'camera' },
    { name: 'Rack installation',    rate: 3000, unit: 'rack' },
    { name: 'Site visited',         rate: 1500, unit: 'visit' }
  ];

  // Initialize quantities as empty strings
  const [quantities, setQuantities] = useState(
    servicesList.reduce((acc, _, idx) => ({ ...acc, [idx]: '' }), {})
  );

  const handleChange = (idx, value) => {
    if (/^\d*$/.test(value)) {
      setQuantities({ ...quantities, [idx]: value });
    }
  };

  // Calculate total safely
  const total = servicesList.reduce(
    (sum, s, idx) => sum + (parseInt(quantities[idx] || 0, 10) * s.rate),
    0
  );

  return (
    <div className="quote-page">
      <h1 className="quote-title">Create Your Quote</h1>
      <h2 style={{ textAlign: 'center' }}>Service Charges</h2>

      <div className="services-grid">
        {servicesList.map((service, idx) => (
          <div key={service.name} className="service-card">
            <div className="service-info">
              <h2>{service.name}</h2>
              <p>₹{service.rate} / {service.unit}</p>
            </div>

            <div className="service-inputs">
              <input
                type="text"
                inputMode="numeric"
                value={quantities[idx]}
                onChange={e => handleChange(idx, e.target.value)}
                placeholder="0"
              />
              <span className="subtotal">
                ₹ {(parseInt(quantities[idx] || 0, 10)) * service.rate}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grand-total">
        Grand Total: <strong>₹ {total}</strong>
      </div>

      {/* Payment Button */}
      {total > 0 && <PaymentButton amount={total} />}
    </div>
  );
}
