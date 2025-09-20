import { StyleSheet } from 'react-native';

export const menus = StyleSheet.create({
  menu_container: {
    flex: 1,
    backgroundColor: '#000',
    position:'relative'
  },
  menu_cards: {
    width: '100%',
  },
  menu_card: {
    backgroundColor: '#1b1b1b',
    width: '94%',
    alignSelf: 'center',
    flexDirection: 'row',
    marginBottom: 20,
    marginTop: 30,
    position:'relative'
  },
  img_box: {
    width: '100%',
    height: 200,
    

},

  img: {
    width: '90%', 
    height: 200,
    resizeMode: 'cover',
  },
  name: {
    color: '#fff',
    fontWeight: 700,
    fontSize: 16,
  },
  category: {
    fontSize: 16,
    fontWeight: 700,
    color: '#fff',
  },
  menu_name: {
    width: '40%',
    paddingHorizontal:10,
    paddingVertical:10,
    gap:5
  },
  desc:{
    color:'#fff'
  },
  buy_btn:{
    backgroundColor:'tomato',
    alignItems:'center',
    paddingVertical:10,
    marginTop:10
  },
  buy:{
    fontSize:16,
    color:'#fff',
    fontWeight:600
  },
  price_box:{
    position:'absolute',
    top:5,
    right:0,
    backgroundColor:'tomato',
    paddingVertical:10,
    paddingHorizontal:10

  },
  price_name:{
    color:'#fff',
    fontWeight:800
  }
  ,
  cart_item:{
    position:'absolute',
    top:55,
    right:20,
    backgroundColor:'tomato',
    height:50,
    width:50,
    borderRadius:50,
    alignItems:'center',
    justifyContent:'center'

  },
  cart_text:{
    color:'#fff',
    fontSize:18,
    fontWeight:700
  }
});
