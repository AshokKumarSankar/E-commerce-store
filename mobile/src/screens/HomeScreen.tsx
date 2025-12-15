import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Store</Text>
      {user && <Text style={styles.subtitle}>Hello, {user.name}!</Text>}
      
      <View style={styles.featuresContainer}>
        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>🛍️</Text>
          <Text style={styles.featureTitle}>Wide Selection</Text>
          <Text style={styles.featureText}>
            Browse through our extensive catalog of quality products
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>💳</Text>
          <Text style={styles.featureTitle}>Secure Payments</Text>
          <Text style={styles.featureText}>
            Pay safely with Razorpay - UPI, Cards, and QR Code
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>🚚</Text>
          <Text style={styles.featureTitle}>Fast Delivery</Text>
          <Text style={styles.featureText}>
            Quick and reliable delivery to your doorstep
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Products')}
      >
        <Text style={styles.buttonText}>Browse Products</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5'
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 10
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30
  },
  featuresContainer: {
    marginTop: 20
  },
  featureCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  featureIcon: {
    fontSize: 40,
    marginBottom: 10
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5
  },
  featureText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center'
  },
  button: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    marginTop: 30
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center'
  }
});
