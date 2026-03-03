// 'use client'
// import { X, Mail, Phone, MapPin, Edit, ExternalLink, MessageSquare } from 'lucide-react';
// import { useState } from 'react';
// import { supplierProducts, activityLogData } from '@/data/ordersData';
// import OrderStatusDropdown from './OrderStatusDropdown';
// import OrderStatusBadge from './OrderStatusBadge';

// export default function SupplierDetailsModal({ isOpen, onClose, order, onOpenEmail }) {
//   const [tab, setTab] = useState('Overview');
//   if (!isOpen || !order) return null;

//   return (
//     <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[700px] flex flex-col max-h-[90vh] overflow-hidden">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b border-gray-100">
//           <h2 className="text-xl font-bold text-gray-900">Supplier details</h2>
//           <div className="flex items-center gap-4">
//             <OrderStatusDropdown 
//               currentStatus={order.status} 
//               onStatusChange={() => {}} // TODO: PATCH API
//             />
//             <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
//           </div>
//         </div>

//         <div className="flex flex-1 overflow-hidden">
//           {/* Left Column - Products */}
//           <div className="w-[300px] border-r border-gray-100 p-6 overflow-y-auto bg-gray-50/30">
//             <div className="flex items-center gap-3 mb-6">
//               <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">P</div>
//               <div>
//                 <p className="text-sm font-bold text-gray-900">{order.supplierName}</p>
//                 <p className="text-xs font-medium text-gray-400">Order ID {order.supplierOrderId}</p>
//               </div>
//             </div>

//             <div className="space-y-4">
//               <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Selected Products</p>
//               {supplierProducts.map(prod => (
//                 <div key={prod.id} className="flex gap-3 pb-4 border-b border-gray-100 last:border-0">
//                   <img src={prod.image} className="w-12 h-12 rounded-lg object-cover" />
//                   <div className="flex-1">
//                     <p className="text-xs font-bold text-gray-900">{prod.name}</p>
//                     <p className="text-[10px] text-gray-400">Qty: {prod.qty}</p>
//                     <div className="flex justify-between mt-1">
//                       <p className="text-xs font-bold text-gray-900">{prod.price}</p>
//                       <p className="text-[10px] text-gray-400">Cost: {prod.cost}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-6 space-y-2">
//               <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span className="font-bold">£130.00</span></div>
//               <div className="flex justify-between text-sm"><span className="text-gray-500">Shipping</span><span className="font-bold">£0.00</span></div>
//               <div className="flex justify-between items-center bg-green-50 px-3 py-2 rounded-lg mt-4">
//                 <span className="text-sm font-bold text-green-700">Your Profit</span>
//                 <span className="text-sm font-bold text-green-700">£38.00</span>
//               </div>
//             </div>
//           </div>

//           {/* Right Column - Tabs */}
//           <div className="flex-1 flex flex-col overflow-hidden">
//             <div className="flex border-b border-gray-100">
//               {['Overview', 'Activity Log'].map(t => (
//                 <button 
//                   key={t}
//                   onClick={() => setTab(t)}
//                   className={`flex-1 py-4 text-sm font-bold transition-all ${tab === t ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'}`}
//                 >
//                   {t}
//                 </button>
//               ))}
//             </div>

//             <div className="flex-1 overflow-y-auto p-6 space-y-6">
//               {tab === 'Overview' ? (
//                 <>
//                   <section className="space-y-3">
//                     <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Order Details</h4>
//                     <div className="space-y-2">
//                       <div className="flex justify-between"><span className="text-sm text-gray-500">Order Status</span><OrderStatusBadge status={order.status} /></div>
//                       <div className="flex justify-between"><span className="text-sm text-gray-500">Payment Status</span><span className="text-sm font-bold text-orange-500">{order.paymentStatus}</span></div>
//                     </div>
//                   </section>

//                   <section className="space-y-3 border-t border-gray-50 pt-4">
//                     <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Customer</h4>
//                     <div className="space-y-3">
//                       <div className="flex items-center gap-3 text-sm"><Mail size={16} className="text-gray-400"/><span className="text-blue-600 underline">{order.customerEmail}</span></div>
//                       <div className="flex items-center gap-3 text-sm"><Phone size={16} className="text-gray-400"/><span>{order.phone}</span></div>
//                       <div className="flex items-center gap-3 text-sm"><MapPin size={16} className="text-gray-400"/><span>United Kingdom</span></div>
//                     </div>
//                   </section>

//                   {/* Tracking Card */}
//                   <div className="bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between shadow-sm">
//                     <div className="flex items-center gap-3">
//                       <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-xs">A</div>
//                       <div>
//                         <p className="text-sm font-bold">{order.trackingCarrier}</p>
//                         <p className="text-xs text-gray-400">{order.trackingNumber}</p>
//                       </div>
//                     </div>
//                     <button className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:underline">Track Package <ExternalLink size={14}/></button>
//                   </div>
//                 </>
//               ) : (
//                 <div className="space-y-6">
//                   {activityLogData.map(log => (
//                     <div key={log.id} className="flex gap-4">
//                       <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${log.type === 'note' ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'}`}>
//                         {log.type === 'note' ? <MessageSquare size={16}/> : <Edit size={16}/>}
//                       </div>
//                       <div>
//                         <p className="text-sm font-bold text-gray-800">{log.message}</p>
//                         <p className="text-xs text-gray-400 mt-1">{log.time}</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-white">
//           <span className="text-sm font-bold text-gray-700">Admin View</span>
//           <button 
//             onClick={onOpenEmail}
//             className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-100"
//           >
//             <Mail size={18} /> Send Email
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
'use client'
import { X, Mail, Phone, MapPin, ExternalLink, MessageSquare, Edit } from 'lucide-react';
import { useState } from 'react';
import { supplierProducts, activityLogData } from '@/data/ordersData';
import OrderStatusDropdown from './OrderStatusDropdown';
import OrderStatusBadge from './OrderStatusBadge';

export default function SupplierDetailsModal({ isOpen, onClose, order, onOpenEmail }) {
  const [tab, setTab] = useState('Overview');
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center sm:p-4 backdrop-blur-sm">
      {/* 
        Mobile:  full-height bottom sheet (rounded top corners, slides up)
        sm+:     centered modal (original behaviour)
      */}
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full sm:max-w-[700px] flex flex-col max-h-[95vh] sm:max-h-[90vh] overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100 flex-shrink-0">
          <h2 className="text-base sm:text-xl font-bold text-gray-900">Supplier details</h2>
          <div className="flex items-center gap-2 sm:gap-4">
            <OrderStatusDropdown currentStatus={order.status} onStatusChange={() => {}} />
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Body: stacked on mobile, side-by-side on sm+ */}
        <div className="flex flex-col sm:flex-row flex-1 overflow-hidden">

          {/* ── Left column: products ── */}
          <div className="sm:w-[300px] sm:border-r border-gray-100 p-4 sm:p-6 overflow-y-auto bg-gray-50/30 border-b sm:border-b-0 border-gray-100">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold flex-shrink-0">P</div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">{order.supplierName}</p>
                <p className="text-xs font-medium text-gray-400">Order ID {order.supplierOrderId}</p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Selected Products</p>
              {supplierProducts.map(prod => (
                <div key={prod.id} className="flex gap-3 pb-3 sm:pb-4 border-b border-gray-100 last:border-0">
                  <img src={prod.image} className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover flex-shrink-0" alt="" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-900 truncate">{prod.name}</p>
                    <p className="text-[10px] text-gray-400">Qty: {prod.qty}</p>
                    <div className="flex justify-between mt-1">
                      <p className="text-xs font-bold text-gray-900">{prod.price}</p>
                      <p className="text-[10px] text-gray-400">Cost: {prod.cost}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 sm:mt-6 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span className="font-bold">£130.00</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-500">Shipping</span><span className="font-bold">£0.00</span></div>
              <div className="flex justify-between items-center bg-green-50 px-3 py-2 rounded-lg mt-3 sm:mt-4">
                <span className="text-sm font-bold text-green-700">Your Profit</span>
                <span className="text-sm font-bold text-green-700">£38.00</span>
              </div>
            </div>
          </div>

          {/* ── Right column: tabs ── */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex border-b border-gray-100 flex-shrink-0">
              {['Overview', 'Activity Log'].map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`flex-1 py-3 sm:py-4 text-sm font-bold transition-all ${tab === t ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'}`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6">
              {tab === 'Overview' ? (
                <>
                  <section className="space-y-3">
                    <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Order Details</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">Order Status</span>
                        <OrderStatusBadge status={order.status} />
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">Payment Status</span>
                        <span className="text-sm font-bold text-orange-500">{order.paymentStatus}</span>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-3 border-t border-gray-50 pt-4">
                    <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Customer</h4>
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-center gap-3 text-sm min-w-0">
                        <Mail size={15} className="text-gray-400 flex-shrink-0" />
                        <span className="text-blue-600 underline truncate">{order.customerEmail}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone size={15} className="text-gray-400 flex-shrink-0" />
                        <span>{order.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin size={15} className="text-gray-400 flex-shrink-0" />
                        <span>United Kingdom</span>
                      </div>
                    </div>
                  </section>

                  {/* Tracking card */}
                  <div className="bg-white border border-gray-100 rounded-xl p-3 sm:p-4 flex items-center justify-between shadow-sm gap-2">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">A</div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold truncate">{order.trackingCarrier}</p>
                        <p className="text-xs text-gray-400 truncate">{order.trackingNumber}</p>
                      </div>
                    </div>
                    <button className="text-blue-600 text-xs sm:text-sm font-bold flex items-center gap-1 hover:underline flex-shrink-0">
                      Track <ExternalLink size={12} />
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-5 sm:space-y-6">
                  {activityLogData.map(log => (
                    <div key={log.id} className="flex gap-3 sm:gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${log.type === 'note' ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'}`}>
                        {log.type === 'note' ? <MessageSquare size={15} /> : <Edit size={15} />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{log.message}</p>
                        <p className="text-xs text-gray-400 mt-1">{log.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 flex items-center justify-between bg-white flex-shrink-0">
          <span className="text-sm font-bold text-gray-700">Admin View</span>
          <button
            onClick={onOpenEmail}
            className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-100"
          >
            <Mail size={16} /> Send Email
          </button>
        </div>
      </div>
    </div>
  );
}