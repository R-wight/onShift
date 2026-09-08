import {View, Text, TextInput, TouchableOpacity, StyleSheet} from "react-native"
import { useState } from "react";
import { credStyles } from "@/styles/login";
import { globalStyles } from "@/styles/global";
import { router } from "expo-router";
import { createUser, getUsers } from "@/storage/repository";

export default function CreateAccount(){
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confPassword, setConfPassword] = useState('');

    const addAccount = async () => {
        if(password === confPassword && userName.length > 0 && userEmail.length > 0){ //! Need to create better validation, this is just to test the api
            await createUser(userName, userEmail, password);
            //console.log(password);
            router.push("/(tabs)")
        } else {
            console.log("Error creating account"); // This should be a visual, this is just a placeholder for now
        }
    }
    return(
        <View style={credStyles.container}>
            <Text style={globalStyles.title}>On<Text>Shift</Text></Text>
            <View style={credStyles.card}>
                <Text style={{alignSelf: 'center', marginBottom: 10}}>Create a new account!</Text>
                <TextInput 
                    style={[credStyles.input, credStyles.rowInput]}
                    placeholder='Username'
                    placeholderTextColor={'#8484847b'}
                    value={userName}
                    onChangeText={setUserName}></TextInput>
                    <TextInput 
                    style={[credStyles.input, credStyles.rowInput]}
                    placeholder='Email'
                    placeholderTextColor={'#8484847b'}
                    value={userEmail}
                    onChangeText={setUserEmail}></TextInput>
                    <TextInput 
                    style={[credStyles.input, credStyles.rowInput]}
                    placeholder='Password'
                    placeholderTextColor={'#8484847b'}
                    value={password}
                    onChangeText={setPassword}></TextInput>
                    <TextInput 
                    style={[credStyles.input, credStyles.rowInput]}
                    placeholder='Confirm Password'
                    placeholderTextColor={'#8484847b'}
                    value={confPassword}
                    onChangeText={setConfPassword}></TextInput>
                <TouchableOpacity style={credStyles.button} onPress={() => addAccount()}>
                    <Text style={credStyles.buttonText}>Create Account</Text>
                </TouchableOpacity>
                <TouchableOpacity accessibilityRole="link" onPress={() => router.push("/login")}>
                    <Text style={styles.link}>Already have an account?</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    link: {
        color: 'blue',
        textDecorationLine: 'underline',
        textDecorationColor: 'blue',
        marginTop: 15,
        alignSelf: 'center'
    }
})