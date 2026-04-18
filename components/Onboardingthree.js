import { Text, View, StyleSheet, Image, TouchableOpacity} from 'react-native';
import { useFonts } from 'expo-font';
import { useState } from 'react';

export default function Onboardingthree({setscreen}){

  //Custom FontFamily 
  const [fontsLoaded] = useFonts({
    'Inter-regular': require('../assets/fonts/Inter_18pt-Regular.ttf'),
    'Inter-semibold': require('../assets/fonts/Inter_18pt-SemiBold.ttf'),
    'Inter-bold': require('../assets/fonts/Inter_18pt-Bold.ttf'),
    'Inter-thin': require('../assets/fonts/Inter_18pt-Light.ttf'),
    'Inter-Medium': require('../assets/fonts/Inter_18pt-Medium.ttf')
  });
  if(!fontsLoaded){
    return null; 
  }

    return(
        <View style={styles.parentcontainer}>
            <View style={styles.childcontainer}>
                <Image source={require('../assets/app-assets/img4.png')} style={styles.onboardingimg}/>
                <View style={styles.activebar}>
                    <View style={styles.bar}></View>
                    <View style={styles.bar}></View>
                    <View style={styles.baractive}></View>
                </View>
            </View>
            <View style={styles.overlaycontainer}>
                <Text style={styles.heading}>Start Your Journey</Text>
                <Text style={styles.subheading}>Create your profile, share your routine, and improve your daily life</Text>
                <TouchableOpacity style={styles.primarybtn} onPress={() => setscreen('LoginScreen')}>
                          <Text style={styles.btntext}>Continue</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    parentcontainer:{
        flex: 1,
        justifyContent: 'center',
        textAlign: 'center',
        alignItems: 'center',
        backgroundColor: '#d5f0f6ff',
        gap: 60
    },
    childcontainer:{
        marginTop: -180
    },
    onboardingimg:{
        width: 380,
        height: 330,
        justifyContent: 'center',
        alignSelf:'center',
        alignContent: 'center',
        marginRight: 4
    },
    activebar:{
        flexDirection: 'row',
        justifyContent: 'center',
        alignContent: 'center',
        alignSelf: 'center',
        gap:6,
        marginTop: 30
    },
    baractive:{
        width: 30,
        heightL: 10,
        borderRadius: 100,
        borderColor: '#000000',
        borderWidth: 1,
        paddingLeft: 4,
        paddingRight:4,
        paddingTop: 4,
        paddingBottom: 4,
        backgroundColor: '#000000'
    },
    bar:{
        width: 10,
        heightL: 10,
        borderRadius: 100,
        borderColor: '#000000',
        borderWidth: 1,
        paddingLeft: 4,
        paddingRight:4,
        paddingTop: 4,
        paddingBottom: 4,
        backgroundColor: 'white'
    },
    overlaycontainer:{
        justifyContent: 'center',
        alignContent: 'center',
        textAlign: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
        marginBottom: -310,
        height: 310,
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        paddingBottom: 30
    },
    heading:{
    fontFamily: 'Inter-bold',
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 10,
    width: 240,
    textAlign: 'center'
    },
    subheading:{
    fontFamily: 'Inter-regular',
    fontSize: 14,
    justifyContent: 'center',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
    lineHeight: 18,
    paddingLeft: 20,
    paddingRight: 20
  },
    primarybtn:{
    justifyContent: 'center',
    alignItems:'center',
    alignContent: 'center',
    textAlign: 'center',
    width: 320,
    height: 50,
    backgroundColor: '#000000',
    marginTop: 20,
    borderRadius: 200
  },
  btntext:{
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Inter-bold'
  },

})