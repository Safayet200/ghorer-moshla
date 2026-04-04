import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const STORAGE_KEY = 'ghorer-moshla-cart';

function loadCart() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function cartReducer(state, action) {
  let newState;
  switch (action.type) {
    case 'ADD': {
      const key = `${action.payload.productId}-${action.payload.variantIdx}`;
      const existing = state.find(item => item.key === key);
      if (existing) {
        newState = state.map(item =>
          item.key === key ? { ...item, qty: item.qty + (action.payload.qty || 1) } : item
        );
      } else {
        newState = [...state, {
          key,
          productId: action.payload.productId,
          variantIdx: action.payload.variantIdx,
          qty: action.payload.qty || 1,
          name_en: action.payload.name_en,
          name_bn: action.payload.name_bn,
          size: action.payload.size,
          unit: action.payload.unit,
          price: action.payload.price,
          image: action.payload.image,
        }];
      }
      break;
    }
    case 'REMOVE':
      newState = state.filter(item => item.key !== action.payload);
      break;
    case 'UPDATE_QTY':
      newState = state.map(item =>
        item.key === action.payload.key
          ? { ...item, qty: Math.max(1, action.payload.qty) }
          : item
      );
      break;
    case 'CLEAR':
      newState = [];
      break;
    default:
      return state;
  }
  saveCart(newState);
  return newState;
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  const addToCart = (product, variantIdx, qty = 1) => {
    const variant = product.variants[variantIdx];
    dispatch({
      type: 'ADD',
      payload: {
        productId: product.id,
        variantIdx,
        qty,
        name_en: product.name_en,
        name_bn: product.name_bn,
        size: variant.size,
        unit: variant.unit,
        price: variant.price,
        image: variant.image,
      },
    });
  };

  const removeFromCart = (key) => dispatch({ type: 'REMOVE', payload: key });
  const updateQty = (key, qty) => dispatch({ type: 'UPDATE_QTY', payload: { key, qty } });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
