import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator
} from 'react-native';
import { ordersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function OrdersScreen() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await ordersAPI.getMyOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: '#ffc107',
      processing: '#17a2b8',
      shipped: '#007bff',
      delivered: '#28a745',
      cancelled: '#dc3545'
    };
    return colors[status] || '#6c757d';
  };

  const renderOrder = ({ item }: { item: any }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>Order #{item._id.slice(-8)}</Text>
          <Text style={styles.orderDate}>
            {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
        <View style={styles.orderRight}>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.orderStatus) }]}>
            <Text style={styles.statusText}>
              {item.orderStatus.charAt(0).toUpperCase() + item.orderStatus.slice(1)}
            </Text>
          </View>
          <Text style={styles.orderTotal}>₹{item.totalAmount}</Text>
        </View>
      </View>
      
      <View style={styles.orderItems}>
        <Text style={styles.itemsTitle}>Items:</Text>
        {item.items.map((orderItem: any, index: number) => (
          <Text key={index} style={styles.itemText}>
            {orderItem.name} x {orderItem.quantity} - ₹{orderItem.price * orderItem.quantity}
          </Text>
        ))}
      </View>
      
      <View style={styles.orderFooter}>
        <Text style={styles.addressLabel}>Shipping Address:</Text>
        <Text style={styles.addressText}>{item.shippingAddress}</Text>
      </View>
      
      <View style={styles.paymentInfo}>
        <Text style={styles.paymentText}>
          Payment: {item.paymentMethod.toUpperCase()} - 
          <Text style={{ color: item.paymentStatus === 'completed' ? '#28a745' : '#ffc107' }}>
            {' '}{item.paymentStatus.charAt(0).toUpperCase() + item.paymentStatus.slice(1)}
          </Text>
        </Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>Please login to view your orders</Text>
      </View>
    );
  }

  if (orders.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>No orders yet</Text>
        <Text style={styles.emptySubtext}>Start shopping to see your orders here</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        renderItem={renderOrder}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  emptyText: {
    fontSize: 20,
    color: '#666',
    marginBottom: 10
  },
  emptySubtext: {
    fontSize: 16,
    color: '#999'
  },
  listContainer: {
    padding: 15
  },
  orderCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5
  },
  orderDate: {
    fontSize: 14,
    color: '#666'
  },
  orderRight: {
    alignItems: 'flex-end'
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginBottom: 8
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  },
  orderTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007bff'
  },
  orderItems: {
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  itemsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8
  },
  itemText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4
  },
  orderFooter: {
    marginBottom: 10
  },
  addressLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5
  },
  addressText: {
    fontSize: 14,
    color: '#666'
  },
  paymentInfo: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0'
  },
  paymentText: {
    fontSize: 14,
    fontWeight: 'bold'
  }
});
