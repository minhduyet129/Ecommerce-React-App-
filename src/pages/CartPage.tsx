import { useAppSelector, useAppDispatch } from "../hooks/redux";
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../features/cart/slices/cartSlice";
import { Link } from "react-router-dom";

export function CartPage() {
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const dispatch = useAppDispatch();

  if (items.length === 0) {
    return (
      <div className="container-custom py-32 text-center">
        <div className="inline-flex p-8 bg-slate-50 rounded-3xl text-slate-300 mb-8">
          <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Your cart is empty</h2>
        <p className="text-slate-500 mb-10 max-w-sm mx-auto">Looks like you haven't added anything to your cart yet. Start exploring our collections!</p>
        <Link to="/products" className="btn btn-primary px-10">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      <div className="bg-white border-b border-slate-100 py-16 mb-12">
        <div className="container-custom">
           <h1 className="text-5xl font-black text-slate-900 tracking-tight">Shopping Bag</h1>
           <p className="text-slate-500 mt-2">You have {items.length} items in your cart</p>
        </div>
      </div>

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="card p-6 flex flex-col sm:flex-row gap-8 items-center animate-fade-in">
                <div className="w-32 h-40 bg-slate-50 rounded-2xl p-4 flex-shrink-0 flex items-center justify-center">
                  <img src={item.image} alt={item.title} className="max-h-full object-contain" />
                </div>
                
                <div className="flex-grow space-y-2 text-center sm:text-left">
                  <p className="text-[10px] font-black text-primary-600 uppercase tracking-widest">{item.category}</p>
                  <h3 className="text-xl font-bold text-slate-900 line-clamp-1">{item.title}</h3>
                  <p className="text-2xl font-black text-slate-900">${item.price}</p>
                </div>

                <div className="flex flex-col items-center sm:items-end gap-6">
                  <div className="flex items-center border-2 border-slate-100 rounded-xl bg-slate-50">
                    <button 
                      onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                      className="p-3 text-slate-400 hover:text-primary-600 transition-colors font-bold"
                    >
                      -
                    </button>
                    <span className="w-10 text-center font-black text-slate-900">{item.quantity}</span>
                    <button 
                      onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                      className="p-3 text-slate-400 hover:text-primary-600 transition-colors font-bold"
                    >
                      +
                    </button>
                  </div>
                  
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="text-xs font-bold text-red-500 hover:text-red-600 uppercase tracking-widest flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center pt-6">
               <Link to="/products" className="text-sm font-bold text-slate-400 hover:text-primary-600 transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Continue Shopping
               </Link>
               <button 
                onClick={() => dispatch(clearCart())}
                className="text-sm font-bold text-slate-400 hover:text-red-500 transition-colors"
               >
                 Clear Cart
               </button>
            </div>
          </div>

          {/* Summary */}
          <aside className="space-y-6">
            <div className="card p-8 space-y-8">
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Subtotal</span>
                  <span className="text-slate-900 font-bold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Shipping</span>
                  <span className="text-green-500 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Estimated Tax</span>
                  <span className="text-slate-900 font-bold">$0.00</span>
                </div>
                <div className="h-px bg-slate-100 my-4" />
                <div className="flex justify-between items-end">
                  <span className="text-slate-900 font-black text-lg">Total</span>
                  <span className="text-primary-600 font-black text-3xl">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <button className="btn btn-primary w-full h-[60px] text-lg shadow-strong">
                  Checkout Now
                </button>
                <div className="flex justify-center gap-4 grayscale opacity-30">
                   <div className="w-10 h-6 bg-slate-400 rounded" />
                   <div className="w-10 h-6 bg-slate-400 rounded" />
                   <div className="w-10 h-6 bg-slate-400 rounded" />
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-900 rounded-3xl text-white space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-sm">Secure Checkout</h4>
                  <p className="text-[10px] text-slate-400">Encrypted with 256-bit SSL</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}