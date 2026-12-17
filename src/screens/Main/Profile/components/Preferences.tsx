import { StyleSheet, Text, View } from 'react-native';

export const Preferences = ({trips= [], interests= []}: any) => {
  return (
    <View style={styles.header}>
      <Text style={styles.heading}>Travel preferences</Text>

      <View style={styles.card}>
        <Text style={styles.headingText}>TRAVEL STYLES</Text>
        <View style={styles.tagWrapper}>
          {trips.length > 0 ? (
            trips.map((trip: string) => (
              <View key={`trip-${trip}`} style={styles.tag}>
                <Text style={styles.tagText}>{trip}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.text}>None Selected</Text>
          )}
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.headingText}>INTERESTS</Text>
          <View style={styles.tagWrapper}>
            {interests.length > 0 ? (
              interests.map((interests: string) => (
                <View key={`interests-${interests}`} style={styles.tag}>
                  <Text style={styles.tagText}>{interests}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.text}>None Selected</Text>
            )
            }
          </View>
        </View>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    marginTop: 20,
    gap:10,
  },

  heading: {
    fontSize: 18,
    lineHeight: 24,
    fontFamily: 'System',
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 20,
  },

  headingText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'System',
    color: "#050505c2",
    letterSpacing: 0.4,
  },


  sectionContainer: {
    marginTop: 12,
  },
  tagWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap', // allows individual tags to roll down to a new row line cleanly
    marginTop: 4,
  },

  text: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'System',
    color: "#050505c2",
    letterSpacing: 0.4,
  },


  tag: {
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginBottom: 6,
    marginRight: 6,
    backgroundColor: '#FFFFFF',
    borderColor: '#E0E0E0',
  },

  tagText: {
    color: '#424242',
  },

})