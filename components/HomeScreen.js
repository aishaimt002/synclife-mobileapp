import { View,Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import { useFonts } from 'expo-font';

export default function HomeScreen(){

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

    return(
        <View style={styles.parentcontainer}>
           <View style={styles.header}>
            <Image source={require('../assets/app-assets/img6.png')} style={styles.headerimg}/>
            <View style={styles.subheader}>
            <Text style={styles.appname}>SyncLife</Text>
            <Text style={styles.description}>Welcome to synclife!</Text>
            </View>
             <Image source={require("../assets/app-assets/notification.png")} style={styles.notificationimg}/>
           </View>
           <View style={styles.search}>
            <Image source={require('../assets/app-assets/search.png')} style={styles.searchimg}/>
            <Text style={styles.searchtext}>Search</Text>
           </View>
           <View style={styles.container}>
            <View style={styles.volgcontent}>
            <Text style={styles.volg}>All Channels</Text>
            <Text style={styles.count}>+10</Text>
            </View>
           <View style={styles.channels}>
             <View style={styles.vlogcontainer}>
                 <Image source={require('../assets/app-assets/vlog1.png')} style={styles.vlogimg}/>
               <View style={styles.mycontainer}>
                <Text style={styles.name}>Sarah Johson</Text>
               <Text style={styles.location}>South Korea, Seoul</Text>
                <Text style={styles.view}>Total view: 100</Text>
               
               </View>
            </View>
             <View style={styles.vlogcontainer}>
                 <Image source={require('../assets/app-assets/vlog2.png')} style={styles.vlogimg}/>
               <View style={styles.mycontainer}>
                <Text style={styles.name}>Chris Richard</Text>
               <Text style={styles.location}>USA,Washigton DC</Text>
                <Text style={styles.view}>Total view: 257</Text>
               
               </View>
            </View>
             <View style={styles.vlogcontainer}>
                 <Image source={require('../assets/app-assets/vlog3.png')} style={styles.vlogimg}/>
               <View style={styles.mycontainer}>
                <Text style={styles.name}>Lydia Alex</Text>
               <Text style={styles.location}>New York America</Text>
                <Text style={styles.view}>Total view: 10</Text>
               </View>
            </View>
           </View>
           </View>
            <View style={styles.container}>
            <View style={styles.volgcontent}>
            <Text style={styles.volg}>Workshop's</Text>
            <Text style={styles.count}>+12</Text>
            </View>
           <View style={styles.channels}>
             <View style={styles.vlogcontainer}>
                 <Image source={require('../assets/app-assets/workshop1.png')} style={styles.vlogimg}/>
               <View style={styles.mycontainer}>
                <Text style={styles.name}>Tray Painting</Text>
               <Text style={styles.location}>USA,Street 101 North</Text>
                <Text style={styles.view}>Amount: $200</Text>
               
               </View>
            </View>
             <View style={styles.vlogcontainer}>
                 <Image source={require('../assets/app-assets/workshop2.png')} style={styles.vlogimg}/>
               <View style={styles.mycontainer}>
                <Text style={styles.name}>Crochet Items</Text>
               <Text style={styles.location}>Alex road, street 891</Text>
                <Text style={styles.view}>Amount: $10</Text>
               
               </View>
            </View>
            <View style={styles.vlogcontainer}>
                 <Image source={require('../assets/app-assets/workshop3.png')} style={styles.vlogimg}/>
               <View style={styles.mycontainer}>
                <Text style={styles.name}>Cake decoration</Text>
               <Text style={styles.location}>Polo park street R092</Text>
                <Text style={styles.view}>Amount: $18</Text>
               </View>
            </View>
           </View>
           </View>
           <Image source={require('../assets/app-assets/myimg.png')} style={styles.myimg}/>
        </View>
    )
}

const styles = StyleSheet.create({
    parentcontainer: {
        backgroundColor: '#d5f0f6ff',
        flex:1
    },
    headerimg:{
        width: 60,
        height: 60,
        marginTop: 70,
        marginLeft: 20
    },
    header:{
        flexDirection: 'row',
        gap: 20
    },
    subheader:{
        flexDirection: 'column'
    },
    appname:{
        fontSize: 16,
        fontFamily: "Inter-semibold",
        marginTop: 80,
        marginLeft: -20
    },
    notificationimg:{
        width: 30,
        height: 30,
        marginTop: 85,
        marginLeft: 130
    },
    description:{
        marginTop:4,
        fontSize: 12,
        marginLeft: -20,
        fontFamily: "Inter-regular"
    },
    search:{
        backgroundColor: 'white',
        width: 370,
        height: 40,
        flexDirection: 'row',
        paddingTop: 10,
        paddingLeft: 12,
        marginLeft: 14,
        marginTop: 8,
        borderRadius: 4
    },
    searchimg:{
        width: 20,
        height: 20
    },
    searchtext:{
        fontSize: 14,
        fontFamily: "Inter-semibold",
        color:"#a2a2a2ff",
        paddingLeft: 10
    },
    container:{
        flexDirection: 'column',
        marginTop: 20,
        marginLeft: 20
    },
    volgcontent:{
        flexDirection: 'row',
        gap: 240
    },
    volg:{
        fontSize: 16,
        fontFamily: "Inter-medium"
    },
    count:{
        fontFamily:"Inter-bold",
        fontSize: 16
    },
    vlogcontainer:{
        backgroundColor: 'white',
        width: 120,
        marginRight: 12,
        marginTop: 10,
        borderRadius: 8,
        paddingLeft: 8,
        paddingTop: 10,
        flexDirection: 'column',
        justifyContent: 'center',
        alignContent: 'center',
        textAlign: 'center',
        alignItems: 'center',
        marginLeft: -4,
        paddingBottom: 10
    },
    mycontainer:{
        flexDirection: 'column',
        gap: 6,
        textAlign: 'center',
    },
    vlogimg:{
        width: 120,
        height: 100,
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4,
        marginTop: -10,
        marginLeft: -8
    },
    name:{
        fontSize: 13,
        fontFamily: "Inter-medium",
        paddingTop: 10
    },
    location:{
        fontSize: 12,
        fontFamily: "Inter-regular"
    },
    view:{
        fontSize: 12,
        fontFamily: "Inter-semibold"
    },
    channels:{
        flexDirection: 'row'
    },
    myimg:{
        width: 170,
        height: 100,
        marginLeft: 210,
        marginTop: 20
    }



    
    
})