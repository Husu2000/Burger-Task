import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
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

const MENU_ITEMS = [
    { id: '1', icon: 'person-outline', title: 'Edit Profile' },
    { id: '2', icon: 'location-outline', title: 'Delivery Address' },
    { id: '3', icon: 'time-outline', title: 'Order History' },
    { id: '4', icon: 'card-outline', title: 'Payment Methods' },
    { id: '5', icon: 'notifications-outline', title: 'Notifications' },
    { id: '6', icon: 'help-circle-outline', title: 'Help & Support' },
];

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={styles.safeArea}>

                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                    <Pressable style={styles.settingsIcon}>
                        <Ionicons name="settings-outline" size={24} color="white" />
                    </Pressable>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                    <View style={styles.profileSection}>
                        <View style={styles.avatarContainer}>
                            <Image
                                source={{ uri: 'https://i.pravatar.cc/150?img=11' }}
                                style={styles.avatar}
                            />
                            <Pressable style={styles.editAvatarBadge}>
                                <Ionicons name="camera" size={16} color="white" />
                            </Pressable>
                        </View>
                        <Text style={styles.name}>Alex Johnson</Text>
                        <Text style={styles.email}>alex.johnson@example.com</Text>
                    </View>

                    <View style={styles.menuContainer}>
                        {MENU_ITEMS.map((item, index) => (
                            <Pressable key={item.id} style={[styles.menuItem, index === MENU_ITEMS.length - 1 && styles.menuItemLast]}>
                                <View style={styles.menuItemLeft}>
                                    <View style={styles.iconContainer}>
                                        <Ionicons name={item.icon as any} size={22} color="#E58A13" />
                                    </View>
                                    <Text style={styles.menuItemTitle}>{item.title}</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="#666" />
                            </Pressable>
                        ))}
                    </View>

                    <Pressable style={styles.logoutButton}>
                        <Ionicons name="log-out-outline" size={22} color="#FF4444" />
                        <Text style={styles.logoutText}>Log Out</Text>
                    </Pressable>

                    <View style={styles.footerSpacer} />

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
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
    },
    settingsIcon: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    scrollContent: {
        paddingHorizontal: 20,
    },
    profileSection: {
        alignItems: 'center',
        marginBottom: 35,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 15,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: '#333',
    },
    editAvatarBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#E58A13',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#111',
    },
    name: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
    },
    email: {
        fontSize: 14,
        color: '#888',
    },
    menuContainer: {
        backgroundColor: '#1A1A1A',
        borderRadius: 20,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: '#333',
        marginBottom: 30,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#2A2A2A',
    },
    menuItemLast: {
        borderBottomWidth: 0,
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(229, 138, 19, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    menuItemTitle: {
        fontSize: 16,
        color: 'white',
        fontWeight: '500',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#2A1111',
        paddingVertical: 18,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#4A1C1C',
        gap: 10,
    },
    logoutText: {
        color: '#FF4444',
        fontSize: 16,
        fontWeight: 'bold',
    },
    footerSpacer: {
        height: 120, // Space for custom tab bar
    }
});