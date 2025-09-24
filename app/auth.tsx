import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";


export default function AuthScreen() {

    const [isSignUp, setIsSignUp] = useState<Boolean>(false);   
    const handleSwitch = () => {
        setIsSignUp(!isSignUp);
    };

    return <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}   >   
        <View style={styles.content}>
            <Text style={styles.title} variant="headlineMedium">
                { isSignUp?"Create an account":"Welcome back!"}
            </Text>
            <TextInput style={styles.input} label = "Email" placeholder="Email" autoCapitalize="none" keyboardType="email-address" mode="outlined"/>
            <TextInput style={styles.input} label = "Password" placeholder="Password" secureTextEntry mode="outlined"/>
        <Button style={styles.button} mode="contained" onPress={() => console.log("Pressed")}>{ isSignUp?"Sign Up":"Sign In"}</Button>
        <Button mode="text" onPress={handleSwitch}>{ isSignUp?"Already have an account? Sign In":"Don't Have an Account? Sign Up"} </Button>
        </View>
    </KeyboardAvoidingView>
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        padding:40,
        backgroundColor:"#f5f5f5"
    },
    content:{
        flex:1,
        justifyContent:"center",
        padding:16,
        
    },
    title:{
        flex:0,
        fontSize:24,
        fontWeight:"bold",
        marginBottom:10,
        textAlign:"center"
    },
    input:{
        flex:0,
        marginBottom:10,
    },
    button:{
        flex:0,
        marginTop:10,
    }
})