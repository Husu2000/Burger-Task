import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { FEATURED_PRODUCTS, MENU_ITEMS } from '../data/products';
import { useCart } from '../context/CartContext';

const CATEGORIES = ['All', 'Classic', 'Gourmet', 'Vegetarian'];

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState('All');
  const router = useRouter();
  const { addToCart, totalItems } = useCart();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Pressable style={styles.menuButton}>
              <View style={styles.hamburgerLine} />
              <View style={[styles.hamburgerLine, { width: 15 }]} />
              <View style={styles.hamburgerLine} />
            </Pressable>

            <View style={styles.headerRight}>
              <Pressable style={styles.notificationButton} onPress={() => router.push('/location')}>
                <Ionicons name="basket-outline" size={24} color="white" />
                {totalItems > 0 && (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.badgeText}>{totalItems}</Text>
                  </View>
                )}
              </Pressable>
              <Image
                source={{ uri: 'https://i.pravatar.cc/100' }}
                style={styles.avatar}
              />
            </View>
          </View>

          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>Beyond Just Burgers</Text>
            <Text style={styles.subtitle}>It's a Taste Revolution!</Text>
          </View>

          {/* Category Tabs */}
          <View style={styles.categoryContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
              {CATEGORIES.map((category) => (
                <Pressable
                  key={category}
                  onPress={() => setActiveCategory(category)}
                  style={[styles.categoryTab, activeCategory === category && styles.categoryTabActive]}
                >
                  <Text style={[styles.categoryText, activeCategory === category && styles.categoryTextActive]}>
                    {category}
                  </Text>
                </Pressable>
              ))}
              <Pressable style={styles.filterButton}>
                <Ionicons name="options-outline" size={24} color="white" />
              </Pressable>
            </ScrollView>
          </View>


          <View style={styles.featuredSection}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featuredList}>
              {FEATURED_PRODUCTS.map((product) => (
                <Pressable
                  key={product.id}
                  style={styles.featuredCard}
                  onPress={() => router.push(`/product/${product.id}` as any)}
                >
                  <Image source={product.image} style={styles.featuredImage} contentFit="contain" />
                  <View style={styles.featuredInfo}>
                    <Text style={styles.productName}>{product.name}</Text>
                    <Text style={styles.productDesc} numberOfLines={1}>{product.description}</Text>
                    <View style={styles.productFooter}>
                      <Text style={styles.productPrice}>{product.price}</Text>
                      <Pressable style={styles.plusButton} onPress={() => addToCart(product)}>
                        <Ionicons name="add" size={24} color="white" />
                      </Pressable>
                    </View>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <View style={styles.menuHeader}>
            <Text style={styles.menuTitle}>Menu</Text>
            <Pressable>
              <Text style={styles.seeAllText}>See all</Text>
            </Pressable>
          </View>

          <View style={styles.menuList}>
            {MENU_ITEMS.map((item) => (
              <Pressable
                key={item.id}
                style={styles.menuCard}
                onPress={() => router.push(`/product/${item.id}` as any)}
              >
                <Image source={item.image} style={styles.menuItemImage} contentFit="contain" />
                <View style={styles.menuItemInfo}>
                  <Text style={styles.menuItemName}>{item.name}</Text>
                  <View style={styles.ratingContainer}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Ionicons
                        key={star}
                        name={star <= (item.rating || 0) ? "star" : "star-outline"}
                        size={14}
                        color="#FFD700"
                      />
                    ))}
                  </View>
                  <View style={styles.menuItemFooter}>
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryBadgeText}>{item.category}</Text>
                    </View>
                    <Text style={styles.menuItemPrice}>{item.price}</Text>
                  </View>
                </View>
                <Pressable style={styles.menuPlusButton} onPress={() => addToCart(item)}>
                  <Ionicons name="add" size={28} color="white" />
                </Pressable>
              </Pressable>
            ))}
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  menuButton: {
    gap: 4,
  },
  hamburgerLine: {
    height: 3,
    width: 25,
    backgroundColor: 'white',
    borderRadius: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  notificationButton: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#B22222',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#444',
  },
  titleSection: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 18,
    color: '#999',
    marginTop: 5,
  },
  userAvatarsContainer: {
    position: 'absolute',
    right: 20,
    top: 10,
  },
  userAvatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#222',
    padding: 4,
    borderRadius: 25,
  },
  stackedAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: '#222',
  },
  orangeCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FF8A00',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -10,
    borderWidth: 2,
    borderColor: '#222',
  },
  orangeCircleText: {
    color: 'white',
    fontWeight: 'bold',
  },
  categoryContainer: {
    marginTop: 25,
  },
  categoryList: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  categoryTab: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
  },
  categoryTabActive: {},
  categoryText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#FF8A00',
  },
  filterButton: {
    marginLeft: 10,
  },
  featuredSection: {
    marginTop: 20,
  },
  featuredList: {
    paddingHorizontal: 20,
  },
  featuredCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 25,
    width: 170,
    marginRight: 15,
    padding: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  featuredImage: {
    width: '100%',
    height: 120,
    marginBottom: 10,
  },
  featuredInfo: {
    marginTop: 5,
  },
  productName: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  productDesc: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  productPrice: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  plusButton: {
    backgroundColor: '#222',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 30,
  },
  menuTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  seeAllText: {
    color: '#888',
  },
  menuList: {
    paddingHorizontal: 20,
    marginTop: 15,
    gap: 15,
  },
  menuCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  menuItemImage: {
    width: 80,
    height: 80,
    borderRadius: 15,
  },
  menuItemInfo: {
    flex: 1,
    marginLeft: 15,
  },
  menuItemName: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  ratingContainer: {
    flexDirection: 'row',
    marginTop: 4,
  },
  menuItemFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 10,
  },
  categoryBadge: {
    backgroundColor: '#222',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
  },
  categoryBadgeText: {
    color: '#888',
    fontSize: 10,
  },
  menuItemPrice: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  menuPlusButton: {
    width: 50,
    height: '100%',
    backgroundColor: '#2D2D2D',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    position: 'absolute',
    right: 0,
  }
});