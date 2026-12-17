import {ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';

import { BackButton } from '@/components';
import { useNotifications } from '@/hooks/useNotifications';
import { NotificationItem } from '@/services';

const NotificationsScreen = ({ navigation }: any) => {
    const {notifications, unreadCount, loading, error, markAsRead, markAllAsRead, removeNotification} = useNotifications();

    const renderItem = ({ item }: { item: NotificationItem }) => {
        const date = item.timestamp?.toDate
            ? item.timestamp.toDate()
            : null;

        return (
            <View style={[styles.notification, !item.isRead && styles.unread]}>
                <View style={styles.cardHeader}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.type}>{item.type}</Text>
                </View>

                <Text style={styles.message}>{item.message}</Text>

                <View style={styles.cardFooter}>
                    <Text style={styles.time}>{date ? date.toLocaleString() : 'Recently'}</Text>

                    <View style={styles.actions}>
                        {!item.isRead && (
                            <TouchableOpacity onPress={() => markAsRead(item.id)}>
                                <Text style={styles.readButton}>Mark Read</Text>
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity onPress={() => removeNotification(item.id)}>
                            <Text style={styles.deleteButton}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        );
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#2563EB" />
                <Text style={styles.infoText}>Loading notifications...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.emptyTitle}>Unable to load notifications</Text>
                <Text style={styles.infoText}>{error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <BackButton onPress={() => navigation.goBack()} />
                <Text style={styles.heading}>Notifications</Text>

                {unreadCount > 0 ? (
                    <TouchableOpacity onPress={markAllAsRead}>
                        <Text style={styles.readButton}>Read All</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.headerPlaceholder} />
                )}
            </View>

            {/* Notification List */}
            {notifications.length === 0 ? (
                <View style={styles.center}>
                    <Text style={styles.emptyTitle}>No Notifications Yet</Text>
                    <Text style={styles.infoText}>You are all caught up!</Text>
                </View>
            ) : (
                <FlatList
                    data={notifications}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.list}
                />
            )}
        </View>
    );
};

export default NotificationsScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 60,
        marginBottom: 24,
    },

    heading: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#111827',
    },

    headerPlaceholder: {
        width: 45,
    },

    list: {
        paddingBottom: 30,
    },

    notification: {
        backgroundColor: '#F8FAFC',
        padding: 16,
        borderRadius: 14,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },

    unread: {
        backgroundColor: '#EFF6FF',
        borderColor: '#BFDBFE',
    },

    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 10,
    },

    title: {
        flex: 1,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
    },

    type: {
        fontSize: 12,
        color: '#2563EB',
        fontWeight: '600',
    },

    message: {
        marginTop: 10,
        fontSize: 14,
        lineHeight: 21,
        color: '#4B5563',
    },

    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12,
        marginTop: 16,
    },

    time: {
        fontSize: 11,
        color: '#9CA3AF',
    },

    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },

    readButton: {
        color: '#2563EB',
        fontSize: 13,
        fontWeight: '600',
    },

    deleteButton: {
        color: '#DC2626',
        fontSize: 13,
        fontWeight: '600',
    },

    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        gap: 10,
    },

    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
    },

    infoText: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
    },
});
