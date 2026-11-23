import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type CategoryProps = {
    label: string;
    dataList: string[];
    selectedItems: string[];
    onToggle: (items: string) => void;

}

export const CategoryList = ({ label, selectedItems, onToggle, dataList }: CategoryProps) => {

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inner}>
                {dataList.map((item) => {
                    const isSelected = selectedItems.includes(item);
                    return (
                        <TouchableOpacity
                            key={item}
                            onPress={() => onToggle(item)}
                            style={[styles.tag, isSelected && styles.selectedTag]}>
                            <Text style={[styles.tagText, isSelected && styles.selectedText]}>{item}</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 12,
    },

    label: {
        fontSize: 14,
        color: '#222',
        marginBottom: 10,
        fontWeight: '600',
    },

    inner: {
        flexDirection: "row",
        flexWrap: "wrap",
    },

    tag: {
        borderRadius: 20,
        borderWidth: 1,
        paddingVertical: 10,
        paddingHorizontal: 16,
        marginBottom: 8,
        marginRight: 8,
        backgroundColor: '#FFFFFF',
        borderColor: '#E0E0E0',
    },

    tagText: {
        color: '#424242',
    },

    selectedTag: {
        backgroundColor: '#D1E2D3',
        borderColor: '#A5D6A7',
    },

    // unselectedTag: {
    //     backgroundColor: '#FFFFFF',
    //     borderColor: '#E0E0E0',
    // },

    selectedText: {
        color: "black",
    },

})