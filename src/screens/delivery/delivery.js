import { StyleSheet } from "react-native";

export const delevery = StyleSheet.create({
    delevery_container:{
        backgroundColor:'#000',
        flex:1
    },
    back:{
        color:'#fff',
        fontSize:18,
        marginLeft:20
    },
    delevery_details_box:{
        width:'100%',
        marginVertical:'25%'
    },
    delevery_details:{
        backgroundColor:'#1b1b1b',
        height:400,
        width:'94%',
        alignSelf:'center'
    },
    your_delevery_text:{
        color:'#fff',
        textAlign:'center',
        fontSize:20,
        fontWeight:600,
        marginTop:10
    },
    delevery_details_price:{
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        marginHorizontal:10,
        marginVertical:10,
        borderBottomColor:'#ccc',
        borderBottomWidth:2
    },
    totalPrice_text:{
        color:'#fff',
        fontSize:16,
        fontWeight:500,
        padding:2
    }

})