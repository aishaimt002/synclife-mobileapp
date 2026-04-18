import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput } from 'react-native';
import { useFonts } from 'expo-font';
import { useState } from 'react';
import { auth } from "../src/config/firebase";
import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { useGoogleAuth } from '../hooks/useGoogleAuth';
import HomeScreen from './HomeScreen';

export default function LoginScreen({setscreen}) {

    //snackbar for message : visibility is set to none and message is empty
    const [snackbar, setSnackbar] = useState({
        visible: false,
        message: "",
    });

    //snackbar function
    const showSnackbar = (message) => {
        setSnackbar({
            visible: true,
            message,
        });

        setTimeout(() => {
            setSnackbar({ visible: false, message: ""});
        }, 2000);
    };

    //forgot password
    const handleForgotPassword = async() => {
        if(!email){
            alert("Please enter your email first");
            return;
        }

        try{
            await sendPasswordResetEmail(auth, email);
            alert("Password reset email sent");
            showSnackbar("Congradulations.Your password reset successfully");
        }catch(error){
            alert(error.message);
        }
    };

    //signin with google 
    const { promptAsync } = useGoogleAuth();

    //authetication 
    //1. email
    const [email, setEmail] = useState("");
    //2. password
    const [password, setPassword] = useState("");
    //3. confirmpasword
    const [confirmPassword, setConfirmPassword] = useState("");

    //login function
    const handleLogin = async () =>{
        try{
            const user = await signInWithEmailAndPassword(auth, email, password);
            console.log("Logged in:", user.user.email);
            showSnackbar("Congradulations. You have successfully login")
        } catch(error){
            alert(error.message);
        };
    }

    //signup function
    const handleSignup = async () => {
        if(password !== confirmPassword){
            alert("Passowrds do not match");
            return;
        }

        try{
            const user = await createUserWithEmailAndPassword(auth, email, password);
            console.log("User created:", user.user.email);
            showSnackbar("Congradulations. Account created successfully");
        } catch(error){
            alert(error.message);
        }
    };

    const [isSignUp, setIsSignUp] = useState(false);

    const [fontsLoaded] = useFonts({
        'Inter-regular': require('../assets/fonts/Inter_18pt-Regular.ttf'),
        'Inter-semibold': require('../assets/fonts/Inter_18pt-SemiBold.ttf'),
        'Inter-bold': require('../assets/fonts/Inter_18pt-Bold.ttf'),
        'Inter-thin': require('../assets/fonts/Inter_18pt-Light.ttf'),
        'Inter-medium': require('../assets/fonts/Inter_18pt-Medium.ttf')
    });


    if (!fontsLoaded) {
        return null;
    }

    return (
        <View style={styles.parentcontainer}>
            <View style={styles.childcontainer}>
                <Image source={require('../assets/app-assets/img5.png')} style={styles.img} />
                <Text style={styles.authtext}>Authentication</Text>
                {
                    !isSignUp && (
                        <Text style={styles.fieldtext}>To Login to an account in the application, enter your email & password</Text>
                    )
                }
                {
                    isSignUp && (
                        <Text style={styles.fieldtext}>Get started by creating your account</Text>
                    )
                }

                <View style={styles.tabs}>
                    <TouchableOpacity onPress={() => setIsSignUp(false)} style={[styles.tab, !isSignUp && styles.activetab]}>
                        <Text style={[styles.tabtext, !isSignUp && styles.activetext]}>Login</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setIsSignUp(true)} style={[styles.tab, isSignUp && styles.activetab]}>
                        <Text style={[styles.tabtext, isSignUp && styles.activetext]}>Sign Up</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.fields}>
                    {isSignUp && (
                        <View style={styles.loginfield}>
                            {/* <Image source={require('../assets/app-assets/email.png')} style={styles.icon}/> */}
                            <TextInput placeholder='First Name' style={styles.email} />
                        </View>
                    )}
                    {isSignUp && (
                        <View style={styles.loginfield}>
                            {/* <Image source={require('../assets/app-assets/email.png')} style={styles.icon}/> */}
                            <TextInput placeholder='Last Name' style={styles.email} />
                        </View>
                    )}
                    {/* Login */}
                    <View style={styles.loginfield}>
                        <Image source={require('../assets/app-assets/email.png')} style={styles.icon} />
                        <TextInput placeholder='Email Address' style={styles.email}  value={email} onChangeText={setEmail}/>
                    </View>
                    {/* Login */}
                    <View style={styles.passwordfield}>
                        <Image source={require('../assets/app-assets/password.png')} style={styles.icon} />
                        <TextInput placeholder='Password' style={styles.password}  secureTextEntry value={password} onChangeText={setPassword}/>
                    </View>

                    {isSignUp && (
                        <View style={styles.passwordfield}>
                            <Image source={require('../assets/app-assets/password.png')} style={styles.icon} />
                            <TextInput placeholder='Confirm Password' style={styles.password} secureTextEntry value={confirmPassword} onChangeText={setConfirmPassword} />
                        </View>
                    )}
                    {
                        !isSignUp && (
                           <TouchableOpacity onPress={handleForgotPassword}>
                             <Text style={styles.forgottext}>Forgot password?</Text>
                           </TouchableOpacity>
                        )
                    }
                    {
                        !isSignUp && (
                            <TouchableOpacity style={styles.primarybtn} onPress={handleLogin} >
                                <Text style={styles.btntext} onPress={() => setscreen('HomeScreen')}>Login</Text>
                            </TouchableOpacity>
                        )
                    }
                    {
                        isSignUp && (
                            <TouchableOpacity style={styles.primarybtn} onPress={handleSignup}>
                                <Text style={styles.btntext}>Create account</Text>
                            </TouchableOpacity>
                        )
                    }
                    {!isSignUp && (
                        <Text style={styles.accounttext}>Don't have an account?</Text>
                    )}
                    {
                        isSignUp && (
                            <Text style={styles.accounttext}>Already have an account? Login</Text>
                        )
                    }
                </View>
                <View style={styles.method}>
                    {
                        !isSignUp && (
                            <TouchableOpacity style={styles.secondarybtn} onPress={() => promptAsync()}>
                                <Text style={styles.buttontext}>Signin with Google</Text>
                            </TouchableOpacity>
                        )
                    }
                    {
                        !isSignUp && (
                            <TouchableOpacity style={styles.secondarybtn}>
                                <Text style={styles.buttontext}>Signin with Apple</Text>
                            </TouchableOpacity>
                        )
                    }
                </View>
            </View>
            {
                snackbar.visible && (
                    <View style={styles.snackbar}>
                        <Text style={styles.snackbarText}>
                            {snackbar.message}
                        </Text>

                    </View>
                )
            }
        </View>
    )
}

const styles = StyleSheet.create({
    parentcontainer: {
        backgroundColor: '#d5f0f6ff',
        flex: 1,
        justifyContent: 'center',
        textAlign: 'center',
        alignContent: 'center',
        alignItems: 'center'
    },
    img: {
        width: 90,
        height: 90
    },
    childcontainer: {
        backgroundColor: 'white',
        width: 370,
        borderRadius: 30,
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
        paddingVertical: 30,
    },
    authtext: {
        fontSize: 20,
        fontFamily: 'Inter-semibold'
    },
    fieldtext: {
        justifyContent: 'center',
        textAlign: 'center',
        alignContent: 'center',
        marginTop: 20,
        fontSize: 14,
        fontFamily: 'Inter-regular'
    },
    tabs: {
        flexDirection: 'row',
        width: 340,
        height: 45,
        backgroundColor: '#d9eff4ff',
        textAlign: 'center',
        justifyContent: 'center',
        alignContent: 'center',
        borderRadius: 30,
        gap: 4,
        marginTop: 16
    },
    activetext: {
        width: 180,
        textAlign: 'center',
        justifyContent: 'center',
        alignContent: 'center',
        alignSelf: 'center',
        borderRadius: 30,
        marginTop: 2,
        fontSize: 16,
        fontFamily: 'Inter-semibold',
        color: '#000000'
    },
    tabtext: {
        fontSize: 16,
        fontFamily: 'Inter-regular',
        color: '#474747ff',
        marginTop: 10
    },
    tab: {
        flex: 1,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 30,
    },
    activetab: {
        backgroundColor: 'white',
        margin: 4,
        borderRadius: 30,
        width: 160
    },
    fields: {
        flexDirection: 'column',
        gap: 12,
        marginTop: 20,
        width: '100%',
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center'
    },
    loginfield: {
        flexDirection: 'row',
        backgroundColor: '#f1f1f1ff',
        width: 340,
        height: 50,
        borderRadius: 30,
        paddingTop: 16,
        paddingLeft: 16,
        gap: 10
    },
    icon: {
        width: 20,
        height: 20,
    },
    email: {
        fontSize: 13,
        fontFamily: 'Inter-regular',
        color: '#858484ff',
        paddingBottom: 12
    },
    passwordfield: {
        flexDirection: 'row',
        backgroundColor: '#f1f1f1ff',
        width: 340,
        height: 50,
        borderRadius: 30,
        paddingTop: 16,
        paddingLeft: 16,
        gap: 10
    },
    password: {
        fontSize: 13,
        fontFamily: 'Inter-regular',
        color: '#858484ff',
        paddingBottom: 12
    },
    forgottext: {
        fontSize: 13,
        fontFamily: 'Inter-medium',
        textAlign: 'center',
        justifyContent: 'center'
    },
    primarybtn: {
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
        textAlign: 'center',
        width: 340,
        height: 50,
        backgroundColor: '#000000',
        marginTop: 20,
        borderRadius: 200
    },
    btntext: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'Inter-bold'
    },
    accounttext: {
        fontSize: 14,
        fontFamily: 'Inter-medium',
        textAlign: 'center',
        justifyContent: 'center',
        marginTop: 20,
        color: '#858484ff'
    },
    method: {
        flexDirection: 'column',
        gap: 6,
        marginTop: 4,
        width: '100%',
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center'
    },
    secondarybtn: {
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
        textAlign: 'center',
        width: 340,
        height: 50,
        backgroundColor: '#f1f1f1ff',
        marginTop: 16,
        borderRadius: 200
    },
    buttontext: {
        color: '#000000',
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'Inter-medium'
    },
    snackbar:{
        position: "absolute",
        bottom: 720,
        alignSelf: "center",
        backgroundColor: "#4db04f",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        zIndex: 100,
        width: 340,
        height: 50,
        borderRadius: 4,
        textAlign: 'center',
        paddingTop: 16
    },
    snackbarText:{
        color: "white",
        fontSize: 14,
        fontFamily: "Inter-semibold"
    }

})