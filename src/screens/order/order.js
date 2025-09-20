import { StyleSheet } from "react-native";

export const order = StyleSheet.create({
    order_container:{
        backgroundColor:'#000',
        flex:1,
        position:'relative'
    },
    heading:{
        fontSize:30,
        color:'tomato',
        fontWeight:600,
        marginHorizontal:'5%'
    },
    order_list:{
        width:'100%'
    },
    order_list_items:{
        width:'94%',
        alignSelf:'center',
        marginTop:30

    },
    order_list_item:{
        backgroundColor:'#1b1b1b',
        width:'100%',
        height:80,
        marginBottom:10,
        // marginTop:30,
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        alignSelf:'center',
        borderRadius:12

    },
    name:{
        color:'tomato',
        fontSize:16,
        fontWeight:600
    },
    left_item:{
        paddingVertical:10,
        paddingHorizontal:10,
        flexDirection:'row',
        gap:10
    },
    plus_text:{
        color:'#10f062ff',
        fontSize:20,
        marginTop:10
    },
    minus_text:{
        color:'#f0102aff',
        fontSize:50
    },
    right_item:{
        paddingVertical:10,
        paddingHorizontal:20,
        // flexDirection:'row',
        alignItems:'center'
    },
    order_total:{
        flexDirection:'row',
        alignItems:'center',
        gap:'10%',

    },
    order_btn:{
        backgroundColor:'tomato',
        width:'45%',
        height:50,
        alignItems:'center',
        justifyContent:'center',
        marginTop:10,
        borderRadius:12
    },
    order_text:{
        color:'#fff',
        fontWeight:700,
        fontSize:20
    },
    total_order:{
        width:'45%',
        height:50,
        backgroundColor:'#10f062ff',
         alignItems:'center',
        justifyContent:'center',
        marginTop:10,
        borderRadius:12
    },
    total_price:{
        fontSize:20,
        color:'#fff',
        fontWeight:700

    },
    back_btn:{
        position:'absolute',
        right:20,
        top:55,
        borderRadius:12,
        
        backgroundColor:'#1b1b1b',
        padding:10,
    },
    beck:{
        fontSize:20,
        color:'#fff',
    }




})