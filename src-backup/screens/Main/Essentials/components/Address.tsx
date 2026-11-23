import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { CustomButton, CustomInput } from '@/components';

type Props = {
    gpsAddress?: string;
    onGetLocation: () => void;
    onAddressChange: (address: string) => void;
};

export const Address = ({ gpsAddress, onGetLocation, onAddressChange }: Props) => {
    const [address, setAddress] = useState({
        title: '',
        address: '',
        gps: false,
        form: false,
        label: '',
        street: '',
        err: '',
    });

    const activeTitle = address.gps ? 'Current Location' : address.title;
    const activeAddress = address.gps ? gpsAddress : address.address;

    useEffect(() => {
        onAddressChange(activeAddress || '');
    }, [activeAddress]);

    const reset = () => {setAddress({ title: '', address: '', gps: false, form: false, label: '', street: '', err: ''})};

    const handleSave = () => {
        if (!address.street.trim()) {
            setAddress({ ...address, err: 'Please enter an address' });
            return;
        }

        setAddress({
            title: address.label.trim() || 'Home',
            address: address.street.trim(),
            gps: false,
            form: false,
            label: '',
            street: '',
            err: '',
        });
    };

    return (
        <View style={{ marginTop: 14 }}>
            <Text style={styles.heading}>Select delivery address</Text>

            {activeAddress ? (
                <View style={styles.card}>
                    <View style={styles.rowBetween}>
                        <Text style={styles.cardTitle}>{activeTitle}</Text>
                        <TouchableOpacity onPress={reset}>
                            <Text style={styles.changeBtn}>Change</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <Ionicons name="location-outline" size={14} color="#c50c0c" style={{ marginTop: 2 }} />
                        <Text style={styles.cardText}>{activeAddress}</Text>
                    </View>
                </View>
            ) : address.form ? (
                <View style={styles.card}>
                    <CustomInput
                        label="Address Label"
                        placeholder="e.g. Home, Work"
                        value={address.label}
                        onChangeText={(label) => setAddress({ ...address, label })}
                    />
                    <CustomInput
                        label="Delivery Location"
                        placeholder="Enter full address..."
                        value={address.street}
                        onChangeText={(street) => setAddress({ ...address, street, err: '' })}
                        error={address.err}
                        multiline
                    />
                    <View style={styles.buttonRow}>
                        <CustomButton title="Cancel" variant="secondary" flex={1} onPress={reset} />
                        <CustomButton title="Save Address" variant="primary" flex={1} onPress={handleSave} />
                    </View>
                </View>
            ) : (
                <View style={styles.buttonRow}>
                    <CustomButton
                        title="Get current location"
                        variant="tertiary"
                        flex={1}
                        onPress={() => {
                            setAddress({ ...address, gps: true });
                            onGetLocation();
                        }}
                    />
                    <CustomButton
                        title="Add new address"
                        variant="primary"
                        flex={1}
                        onPress={() => setAddress({ ...address, form: true })}
                    />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    heading: { 
        fontSize: 16, 
        fontWeight: 'bold', 
        marginBottom: 14 
    },
    card: {
        marginTop: 10,
        padding: 15,
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    rowBetween: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        marginBottom: 4 
    },
    cardTitle: { 
        fontSize: 14, 
        fontWeight: 'bold', 
        color: '#333' 
    },
    changeBtn: { 
        fontSize: 13, 
        color: '#263A35', 
        fontWeight: '600' 
    },
    cardText: { 
        fontSize: 14, 
        color: '#666', 
        lineHeight: 20, 
        marginLeft: 4, 
        flex: 1 
    },
    buttonRow: { 
        flexDirection: 'row', 
        gap: 10, 
        marginTop: 6 
    },
});
