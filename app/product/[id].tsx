import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Pressable,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { addToCart } = useCart();
    const product = getProductById(id);

    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Product not found!</Text>
                <Pressable onPress={() => router.back()} style={styles.backButtonBlock}>
                    <Text style={{ color: 'white' }}>Go Back</Text>
                </Pressable>
            </View>
        );
    }

    // Extract numeric price
    const basePrice = parseFloat(product.price.replace(/[^0-9.]/g, '')) || 0;
    const totalPrice = (basePrice * quantity).toFixed(2);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        router.back(); // go back after adding, or can just stay and show success
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={styles.safeArea}>

                {/* Header content with Image overlay */}
                <View style={styles.imageHeaderContainer}>
                    <View style={styles.headerRow}>
                        <Pressable onPress={() => router.back()} hitSlop={15}>
                            <Ionicons name="chevron-back" size={32} color="white" />
                        </Pressable>
                        <Pressable hitSlop={15}>
                            <Ionicons name="ellipsis-horizontal" size={32} color="white" />
                        </Pressable>
                    </View>
                    <Image source={product.image} style={styles.productImage} contentFit="contain" />
                </View>

                {/* Details Section */}
                <View style={styles.detailsContainer}>
                    <Text style={styles.title}>{product.name}</Text>
                    <Text style={styles.description}>{product.description}</Text>

                    {/* Quantity and Price Section */}
                    <View style={styles.actionRow}>

                        <View style={styles.quantityPicker}>
                            <Pressable
                                onPress={() => setQuantity(q => Math.max(1, q - 1))}
                                style={styles.quantityButton}
                            >
                                <Ionicons name="remove" size={24} color="white" />
                            </Pressable>

                            <Text style={styles.quantityText}>{quantity}</Text>

                            <Pressable
                                onPress={() => setQuantity(q => q + 1)}
                                style={styles.quantityButton}
                            >
                                <Ionicons name="add" size={24} color="white" />
                            </Pressable>
                        </View>

                        <View style={styles.priceContainer}>
                            <Text style={styles.priceLabel}>Total price</Text>
                            <Text style={styles.priceValue}>Rs {totalPrice}</Text>
                        </View>

                    </View>

                    {/* Add to Cart Button */}
                    <Pressable style={styles.addToCartButton} onPress={handleAddToCart}>
                        <Ionicons name="basket-outline" size={24} color="white" />
                        <Text style={styles.addToCartText}>Add to cart</Text>
                    </Pressable>

                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E20', // From the image, dark grayish tone
    },
    safeArea: {
        flex: 1,
    },
    errorText: {
        color: 'white',
        fontSize: 20,
        marginTop: 100,
        textAlign: 'center',
    },
    backButtonBlock: {
        marginTop: 20,
        alignSelf: 'center',
        padding: 10,
        backgroundColor: '#333',
        borderRadius: 8
    },
    imageHeaderContainer: {
        height: '45%',
        width: '100%',
        position: 'relative',
        alignItems: 'center',
    },
    headerRow: {
        position: 'absolute',
        top: 20,
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        zIndex: 10,
    },
    productImage: {
        width: '80%',
        height: '80%',
        marginTop: '15%',
        // shadow behind burger optional but can help matches
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.8,
        shadowRadius: 15,
    },
    detailsContainer: {
        flex: 1,
        paddingHorizontal: 25,
        paddingTop: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: 'white',
        marginBottom: 15,
    },
    description: {
        fontSize: 15,
        color: '#D1D1D1',
        lineHeight: 22,
        marginBottom: 35,
    },
    actionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginBottom: 40,
        gap: 30,
    },
    quantityPicker: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#2A2A2D',
        borderRadius: 25,
        paddingVertical: 8,
        paddingHorizontal: 12,
    },
    quantityButton: {
        backgroundColor: '#1A1A1C',
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginHorizontal: 20,
    },
    priceContainer: {
        justifyContent: 'center',
    },
    priceLabel: {
        color: '#A1A1A1',
        fontSize: 13,
        marginBottom: 2,
    },
    priceValue: {
        color: 'white',
        fontSize: 24,
        fontWeight: '800',
    },
    addToCartButton: {
        backgroundColor: '#E58A13', // Orange/Brown color matching the screenshot
        flexDirection: 'row',
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        elevation: 5,
        shadowColor: '#E58A13',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
    },
    addToCartText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    }
});
