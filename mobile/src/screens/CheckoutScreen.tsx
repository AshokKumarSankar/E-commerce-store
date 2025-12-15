import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { ordersAPI, paymentAPI } from '../services/api';

export default function CheckoutScreen() {
  const { cart, clearCart } = useCart();
  const navigation = useNavigation<any>();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [loading, setLoading] = useState(false);
  const [qrCode, setQrCode] = useState('');

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleGenerateQR = async () => {
    try {
      const response = await paymentAPI.generateQR({
        amount: total,
        orderId: 'temp-order-' + Date.now()
      });
      setQrCode(response.data.qrCode);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate QR code');
    }
  };

  const handlePlaceOrder = async () => {
    if (!name || !phone || !email || !address) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        customerName: name,
        customerPhone: phone,
        customerEmail: email,
        items: cart.map((item) => ({
          product: item.product._id,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price
        })),
        totalAmount: total,
        paymentMethod,
        shippingAddress: address
      };

      const orderResponse = await ordersAPI.create(orderData);

      if (paymentMethod === 'razorpay') {
        // In a real app, integrate with Razorpay SDK here
        Alert.alert('Payment', 'Opening Razorpay payment gateway...');
        // For now, just mark as completed
        await paymentAPI.verify({
          razorpayOrderId: 'demo_order_id',
          razorpayPaymentId: 'demo_payment_id',
          orderId: orderResponse.data.order._id
        });
      }

      clearCart();
      Alert.alert(
        'Success', 
        'Order placed successfully! Thank you for your purchase.',
        [{ text: 'OK', onPress: () => navigation.navigate('Products') }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Customer Information</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Full Name *"
        />
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          placeholder="Phone Number *"
          keyboardType="phone-pad"
        />
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Email Address *"
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Shipping Address</Text>
        <TextInput
          style={styles.textArea}
          multiline
          numberOfLines={4}
          value={address}
          onChangeText={setAddress}
          placeholder="Enter your complete shipping address *"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <TouchableOpacity
          style={styles.paymentOption}
          onPress={() => setPaymentMethod('razorpay')}
        >
          <View style={styles.radio}>
            {paymentMethod === 'razorpay' && <View style={styles.radioSelected} />}
          </View>
          <Text style={styles.paymentText}>Razorpay (UPI, Cards, Net Banking)</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.paymentOption}
          onPress={() => setPaymentMethod('cod')}
        >
          <View style={styles.radio}>
            {paymentMethod === 'cod' && <View style={styles.radioSelected} />}
          </View>
          <Text style={styles.paymentText}>Cash on Delivery</Text>
        </TouchableOpacity>

        {paymentMethod === 'razorpay' && (
          <>
            <TouchableOpacity style={styles.qrButton} onPress={handleGenerateQR}>
              <Text style={styles.qrButtonText}>Generate QR Code</Text>
            </TouchableOpacity>
            {qrCode && (
              <View style={styles.qrContainer}>
                <Image source={{ uri: qrCode }} style={styles.qrCode} />
                <Text style={styles.qrText}>Scan with any UPI app to pay</Text>
              </View>
            )}
          </>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Summary</Text>
        {cart.map((item) => (
          <View key={item.product._id} style={styles.summaryItem}>
            <Text style={styles.summaryItemText}>
              {item.product.name} x {item.quantity}
            </Text>
            <Text style={styles.summaryItemPrice}>
              ₹{item.product.price * item.quantity}
            </Text>
          </View>
        ))}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalValue}>₹{total}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.placeOrderButton, loading && styles.buttonDisabled]}
        onPress={handlePlaceOrder}
        disabled={loading}
      >
        <Text style={styles.placeOrderButtonText}>
          {loading ? 'Processing...' : 'Place Order'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  section: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 15
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top'
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007bff',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  radioSelected: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#007bff'
  },
  paymentText: {
    fontSize: 16
  },
  qrButton: {
    backgroundColor: '#6c757d',
    padding: 12,
    borderRadius: 8,
    marginTop: 15
  },
  qrButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  qrContainer: {
    alignItems: 'center',
    marginTop: 15,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8
  },
  qrCode: {
    width: 200,
    height: 200
  },
  qrText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
    textAlign: 'center'
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8
  },
  summaryItemText: {
    fontSize: 16
  },
  summaryItemPrice: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 15,
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#ddd'
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007bff'
  },
  placeOrderButton: {
    backgroundColor: '#007bff',
    padding: 15,
    margin: 20,
    borderRadius: 10
  },
  buttonDisabled: {
    backgroundColor: '#ccc'
  },
  placeOrderButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center'
  }
});
