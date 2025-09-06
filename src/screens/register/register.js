import { StyleSheet } from "react-native";

export const register = StyleSheet.create({
    login_container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },

  login_card: {
    backgroundColor: '#1b1b1b',
    width: '94%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    // Android shadow
    elevation: 5,
    padding:20,
    height:400,
    borderRadius:12
  },
  login_img: {
    width: 150,
    height: 150,
    resizeMode: 'cover',
    alignSelf:'center'
  },
  login_input_box:{
    gap:20,
    marginTop:20,
    width:'94%',
    alignSelf:'center',

  },
  login_input:{
   backgroundColor: '#fff',
  color: '#000',  
  fontSize: 20,
  borderRadius: 8,
  width: '100%',
  paddingVertical:10,
  paddingHorizontal:20
  },
  login_btn:{
    width:'50%',
    backgroundColor:'tomato',
    padding:10,
    marginTop:20,
    borderRadius:12,
    alignSelf:'center'

  },
  login_text:{
    color:'#fff',
    fontSize:24,
    alignSelf:'center'
  }

    
})