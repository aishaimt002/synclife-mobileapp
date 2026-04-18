import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View , Image, TouchableOpacity} from 'react-native';
import { useFonts } from 'expo-font';
import { useState } from 'react';
import Onboardingone from './components/Onboardingone';
import Onboardingtwo from './components/Onboardingtwo';
import Onboardingthree from './components/Onboardingthree';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';

export default function App() {
  
  //Custom FontFamily 
  const [fontsLoaded] = useFonts({
    'Inter-regular': require('../synclife/assets/fonts/Inter_18pt-Regular.ttf'),
    'Inter-semibold': require('../synclife/assets/fonts/Inter_18pt-SemiBold.ttf'),
    'Inter-bold': require('../synclife/assets/fonts/Inter_18pt-Bold.ttf'),
    'Inter-thin': require('../synclife/assets/fonts/Inter_18pt-Light.ttf'),
    'Inter-medium': require('../synclife/assets/fonts/Inter_18pt-Medium.ttf')
  });
  const [screen , setscreen] = useState('Splash');

  if(!fontsLoaded){
    return null; 
  }
   if (screen === 'Onboardingone') {
    return <Onboardingone setscreen={setscreen} />;
  }
  if(screen === 'Onboardingtwo'){
    return <Onboardingtwo setscreen={setscreen} />;
  }
  if(screen === 'Onboardingthree'){
    return <Onboardingthree setscreen={setscreen}/>;
  }
  if(screen === 'LoginScreen'){
    return <LoginScreen setscreen={setscreen}/>;
  }
  if(screen === 'HomeScreen'){
    return <HomeScreen setscreen={setscreen}/>;
  }
  
  return (
    <View style={styles.container}>
      <Image source={require('../synclife/assets/app-assets/img12.png')} style={styles.mainimage}/>
      <View style={styles.childcontainer}>
        <Text style={styles.heading}>Balance Your Life</Text>
        <Text style={styles.subheading}>Discover how people manage work, life, and everything in between</Text>
        <TouchableOpacity style={styles.primarybtn} onPress={() => setscreen('Onboardingone')}>
          <Text style={styles.btntext}>Get Started</Text>
        </TouchableOpacity>
        <Text style={styles.privacytext}>Tap Get Started to agree to our 
          <Text style={styles.linkedText}> Privacy Policy</Text> and <Text style={styles.linkedText}>Terms of condition</Text></Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d5f0f6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainimage:{
    marginTop: -40,
    height: 500,
    width: 400
  },
  childcontainer:{
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    textAlign:'center',
    marginTop: 50
  },
  heading:{
    fontFamily: 'Inter-semibold',
    fontSize: 18,
    fontWeight: '600'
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
  privacytext:{
    fontSize: 11,
    paddingLeft: 30,
    paddingRight: 30,
    textAlign:'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    fontFamily: 'Inter-thin',
    color: '#2a2a2aff'
  },
  linkedText:{
    fontFamily: 'Inter-medium',
  }
});
