import { View, Text, Image, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
import { restrourent_API } from '../../apis/restrourent_api';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRestaurants } from '../../store/Restrourent';
import { res } from './restrourent';
import Header from '../../components/header/Header';
const categoryData = [
  {
    id: 1,
    img: require('../../assets/cake.png'),
  },
  {
    id: 2,
    img: require('../../assets/biriyani.png'),
  },
  {
    id: 3,
    img: require('../../assets/pizza.png'),
  },
  {
    id: 4,
    img: require('../../assets/thali.jpg'),
  },
  {
    id: 5,
    img: require('../../assets/vegetables.png'),
  },
];

const Restrourent = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(state => state.restrourent);
  console.log(data);

  useEffect(() => {
    dispatch(fetchRestaurants());
  }, [dispatch]);

  return (
    <View style={res.home_conatainer}>
      <Header />
      <View style={res.home_banner}>
        <Image
          style={res.banner_img}
          source={require('../../assets/banner.jpg')}
        />
      </View>
      <View style={res.category_card}>
        <FlatList
          data={categoryData}
          horizontal
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <View style={res.category_item}>
              <View style={res.items}>
                <Image source={item.img} style={res.cate_img} />
              </View>
            </View>
          )}
        />
      </View>

      <View style={res.offer_card}>
        <Image
          source={{
            uri: 'https://d1csarkz8obe9u.cloudfront.net/posterpreviews/food-voucher-card-design-template-e640c052c7691ebaaae93228f2f7e7a7_screen.jpg?ts=1638975737',
          }}
          style={res.offer_img}
        />
      </View>
    </View>
  );
};

export default Restrourent;
