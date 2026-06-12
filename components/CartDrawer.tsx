'use client';

import { useCart } from './CartContext';
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';

export default function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    totalItems,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-earth-50 shadow-2xl z-[70] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-earth-200">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-tibetan-dark" />
            <h2 className="font-serif text-xl font-bold text-tibetan-dark">
              Your Bag
            </h2>
            <span className="bg-tibetan-gold text-tibetan-dark text-xs font-bold px-2 py-0.5 rounded-full">
              {totalItems}
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-earth-200 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-earth-600" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-earth-300 mb-4" />
              <p className="text-earth-500 font-medium mb-1">Your bag is empty</p>
              <p className="text-sm text-earth-400">
                Fill it with sacred energy
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-white rounded-xl p-3 border border-earth-100"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-tibetan-dark text-sm truncate">
                      {item.name}
                    </h4>
                    <p className="text-tibetan-red font-bold mt-1">
                      ${item.price}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-earth-200 rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="p-1.5 hover:bg-earth-100 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5 text-earth-600" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-1.5 hover:bg-earth-100 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5 text-earth-600" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 text-earth-400 hover:text-tibetan-red transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-earth-200 p-6 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-earth-500">Subtotal</span>
              <span className="font-bold text-tibetan-dark">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-earth-500">Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-earth-200">
              <span className="font-bold text-tibetan-dark">Total</span>
              <span className="font-serif text-2xl font-bold text-tibetan-red">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <button className="w-full bg-tibetan-dark text-earth-50 py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-tibetan-red transition-colors">
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-center text-xs text-earth-400">
              Shipping & taxes calculated at checkout
            </p>
          </div>
        )}
      </div>
    </>
  );
}
