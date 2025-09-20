import { StyleSheet } from 'react-native';

export const res = StyleSheet.create({
  home_conatainer: {
    flex: 1,
    width: '100%',
    backgroundColor: '#000',
  },
  home_banner: {
    width: '94%',
    alignSelf: 'center',
  },

  banner_img: {
    resizeMode: 'cover',
    width: '100%',
    height: 250,
    marginTop: 20,
  },

  category_card: {
    marginTop: 20,
    marginBottom: 20,
  },
  category_item: {
    marginBottom: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginRight: 10,

    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,

    // Android Shadow
    elevation: 5,
  },
  items: {
    padding: 12,
  },
  cate_img: {
    width: 90,
    height: 90,
    borderRadius: 8,
  },

  offer_card: {
    width: '94%',
    alignSelf: 'center',
  },
  offer_img: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  restrourent_list: {
    width: '100%',
    marginTop:30,
    marginBottom:30
  },
  restrourent_cards: {
    width: '94%',
    alignSelf: 'center',
  },
  restrourent_card_img: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    borderRadius:8
  },
  restrourent_card: {
    backgroundColor: '#fff',
    marginBottom:20,
    // padding:10,
    borderRadius:8,
    position:'relative'
  },
  restrourent_address: {
    color: '#000',
    fontSize:18,
    fontWeight:600
  },
  restrourent_name: {
    color: '#000',
        fontSize:18,
    fontWeight:600
  },
  restrourent_des: {
    color: '#9b9b9b',
    fontWeight:600,
    padding:10
  },
  restrourent_card_name:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    padding:10
  },
  wish:{
    width:30,
    height:30,
    position:'absolute',
    right:0,
    top:5,
    tintColor:'orange'
  }
});
