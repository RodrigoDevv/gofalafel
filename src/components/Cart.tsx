import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Cart() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
      clearCart();
      setTimeout(() => {
        setCheckoutSuccess(false);
        setIsCartOpen(false);
      }, 3000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[400px] bg-white dark:bg-bg-dark z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-black/10 dark:border-white/10 flex justify-between items-center bg-brand-orange text-white">
              <div className="flex items-center gap-3">
                <ShoppingBag size={24} />
                <h2 className="font-display font-black text-2xl uppercase tracking-tight">Your Order</h2>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {checkoutSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-brand-green/20 text-brand-green rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag size={40} />
                  </div>
                  <h3 className="font-display font-black text-3xl text-brand-green uppercase tracking-tight">Order Confirmed!</h3>
                  <p className="font-sans text-lg text-text-main/70 dark:text-white/70">
                    Your fresh falafel is being prepared. We'll see you soon!
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                  <ShoppingBag size={64} />
                  <p className="font-sans text-xl font-medium">Your cart is empty</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 px-6 py-2 bg-brand-orange text-white rounded-full font-bold uppercase tracking-wide"
                  >
                    Start Ordering
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-2xl" />
                      <div className="flex-1">
                        <h4 className="font-display font-bold text-lg uppercase leading-tight dark:text-white">{item.name}</h4>
                        <p className="text-brand-orange font-bold">£{(item.price * item.quantity).toFixed(2)}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 bg-gray-100 dark:bg-white/10 rounded-full hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
                          >
                            <Minus size={16} className="dark:text-white" />
                          </button>
                          <span className="font-bold w-4 text-center dark:text-white">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 bg-gray-100 dark:bg-white/10 rounded-full hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
                          >
                            <Plus size={16} className="dark:text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {!checkoutSuccess && items.length > 0 && (
              <div className="p-6 border-t border-black/10 dark:border-white/10 bg-gray-50 dark:bg-bg-dark/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-sans text-lg font-medium dark:text-white">Total</span>
                  <span className="font-display font-black text-3xl text-brand-green">£{cartTotal.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-4 bg-brand-green text-white rounded-full font-display font-bold text-xl uppercase tracking-wide hover:bg-green-600 transition-colors disabled:opacity-70 flex justify-center items-center"
                >
                  {isCheckingOut ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    'Checkout'
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
