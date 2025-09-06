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
});
