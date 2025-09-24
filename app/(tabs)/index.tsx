import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
  style={styles.view}
>
  <Text>This is a test lmao</Text>
  
</View>
  );
}


const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  login: {
      width: 100,
      height: 40,
      backgroundColor: "coral",
      borderRadius: 5,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 10,
    }
})