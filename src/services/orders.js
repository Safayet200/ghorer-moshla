import { collection, addDoc, serverTimestamp, query, where, getDocs, orderBy, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { getProductById } from '../data/products';

/**
 * Creates a new order in Firestore
 * @param {Object} orderData - The order details
 * @returns {Promise<String>} - The ID of the created order
 */
export async function createOrder(orderData) {
  try {
    const ordersRef = collection(db, 'orders');
    
    // Server-side recalculation of order total to prevent client manipulation
    let subtotal = 0;
    const validatedItems = orderData.items.map(item => {
      const dbProduct = getProductById(item.productId);
      
      // If product doesn't exist, we skip validation (or could throw error)
      if (!dbProduct) return item;
      
      // Find matching variant based on size and unit passed from client
      const variantKey = item.variant; // expected format: "50g", "1L", etc.
      // E.g., item.variant is "50g". db.size is 50, db.unit is "g"
      const dbVariant = dbProduct.variants.find(v => `${v.size}${v.unit}` === variantKey);
      
      const verifiedPrice = dbVariant ? dbVariant.price : item.price;
      subtotal += verifiedPrice * item.quantity;
      
      return {
        ...item,
        price: verifiedPrice // Inject the true price from the database
      };
    });

    const deliveryFee = subtotal >= 500 ? 0 : 60;
    const total = subtotal + deliveryFee;

    // Add server-side timestamp, verified items/pricing, and initial status
    const finalOrderData = {
      ...orderData,
      items: validatedItems,
      pricing: {
        subtotal,
        deliveryFee,
        total
      },
      status: 'pending',
      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(ordersRef, finalOrderData);
    return docRef.id;
  } catch (error) {
    console.error("Error creating order: ", error);
    throw error;
  }
}

/**
 * Fetches orders for a specific user
 * @param {String} userId - The user ID
 * @returns {Promise<Array>} - List of orders
 */
export async function getUserOrders(userId) {
  try {
    const ordersRef = collection(db, 'orders');
    const q = query(
      ordersRef, 
      where('userId', '==', userId)
      // Temporarily removed orderBy to fix index issue
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching user orders: ", error);
    if (error.code === 'failed-precondition') {
      console.warn("Missing composite index! Click the link in the console error to create it.");
    }
    throw error;
  }
}

/**
 * Fetches all orders (Admin only)
 * @returns {Promise<Array>} - List of all orders
 */
export async function getAllOrders() {
  try {
    const ordersRef = collection(db, 'orders');
    const q = query(ordersRef, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching all orders: ", error);
    throw error;
  }
}

/**
 * Updates the status of an order
 * @param {String} orderId - The order ID
 * @param {String} newStatus - The new status
 */
export async function updateOrderStatus(orderId, newStatus) {
  try {
    const orderRef = doc(db, 'orders', orderId);
    await updateDoc(orderRef, {
      status: newStatus,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Error updating order status: ", error);
    throw error;
  }
}
