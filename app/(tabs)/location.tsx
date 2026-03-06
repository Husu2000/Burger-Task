import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { useCart } from '../context/CartContext';

export default function CartScreen() {
    const router = useRouter();
    const { items, updateQuantity, totalPrice, totalItems } = useCart();

    const deliveryFee = items.length > 0 ? 50 : 0;
    const finalTotal = totalPrice + deliveryFee;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Pressable onPress={() => router.back()} hitSlop={15} style={styles.backButton}>
                        <Ionicons name="chevron-back" size={28} color="white" />
                    </Pressable>
                    <Text style={styles.headerTitle}>My Cart</Text>
                    <View style={{ width: 28 }} />
                </View>

                {items.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Ionicons name="cart-outline" size={80} color="#444" />
                        <Text style={styles.emptyText}>Your cart is empty.</Text>
                        <Pressable style={styles.browseButton} onPress={() => router.push('/')}>
                            <Text style={styles.browseText}>Browse Menu</Text>
                        </Pressable>
                    </View>
                ) : (
                    <>
                        <ScrollView
                            style={styles.cartList}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        >
                            {items.map((item) => (
                                <View key={item.id} style={styles.cartItem}>
                                    <Image source={item.image} style={styles.itemImage} contentFit="contain" />
                                    <View style={styles.itemDetails}>
                                        <Text style={styles.itemName}>{item.name}</Text>
                                        <Text style={styles.itemPrice}>{item.price}</Text>
                                    </View>
                                    <View style={styles.quantityControl}>
                                        <Pressable
                                            style={styles.qtyBtn}
                                            onPress={() => updateQuantity(item.id, -1)}
                                        >
                                            <Ionicons name="remove" size={18} color="white" />
                                        </Pressable>
                                        <Text style={styles.qtyText}>{item.quantity}</Text>
                                        <Pressable
                                            style={styles.qtyBtn}
                                            onPress={() => updateQuantity(item.id, 1)}
                                        >
                                            <Ionicons name="add" size={18} color="white" />
                                        </Pressable>
                                    </View>
                                </View>
                            ))}
                        </ScrollView>

                        <View style={styles.summaryContainer}>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Subtotal</Text>
                                <Text style={styles.summaryValue}>Rs {totalPrice.toFixed(2)}</Text>
                            </View>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Delivery Fee</Text>
                                <Text style={styles.summaryValue}>Rs {deliveryFee.toFixed(2)}</Text>
                            </View>
                            <View style={[styles.summaryRow, styles.totalRow]}>
                                <Text style={styles.totalLabel}>Total</Text>
                                <Text style={styles.totalValue}>Rs {finalTotal.toFixed(2)}</Text>
                            </View>

                            <Pressable style={styles.checkoutButton}>
                                <Text style={styles.checkoutText}>Checkout ({totalItems})</Text>
                            </Pressable>
                        </View>
                    </>
                )}
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#111111',
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginTop: 10,
        marginBottom: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'white',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 50,
    },
    emptyText: {
        color: '#888',
        fontSize: 18,
        marginTop: 20,
        marginBottom: 30,
    },
    browseButton: {
        backgroundColor: '#FF8A00',
        paddingHorizontal: 30,
        paddingVertical: 14,
        borderRadius: 25,
    },
    browseText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    cartList: {
        flex: 1,
        paddingHorizontal: 20,
    },
    cartItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1A1A1A',
        borderRadius: 20,
        padding: 12,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#333',
    },
    itemImage: {
        width: 65,
        height: 65,
        borderRadius: 12,
        backgroundColor: '#222',
    },
    itemDetails: {
        flex: 1,
        marginLeft: 15,
    },
    itemName: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 6,
    },
    itemPrice: {
        color: '#E58A13',
        fontSize: 14,
        fontWeight: 'bold',
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#2D2D2D',
        borderRadius: 20,
        paddingHorizontal: 8,
        paddingVertical: 6,
    },
    qtyBtn: {
        padding: 4,
    },
    qtyText: {
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold',
        marginHorizontal: 12,
    },
    summaryContainer: {
        backgroundColor: '#1A1A1A',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingHorizontal: 25,
        paddingTop: 25,
        paddingBottom: 100, // accommodate custom bottom tab bar
        borderTopWidth: 1,
        borderTopColor: '#333',
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    summaryLabel: {
        color: '#888',
        fontSize: 15,
    },
    summaryValue: {
        color: 'white',
        fontSize: 15,
        fontWeight: '600',
    },
    totalRow: {
        marginTop: 10,
        marginBottom: 25,
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#333',
    },
    totalLabel: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    totalValue: {
        color: '#E58A13',
        fontSize: 20,
        fontWeight: 'bold',
    },
    checkoutButton: {
        backgroundColor: '#E58A13',
        borderRadius: 30,
        paddingVertical: 18,
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#E58A13',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    checkoutText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});