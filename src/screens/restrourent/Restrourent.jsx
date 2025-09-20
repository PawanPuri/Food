import { View, Text, Image, FlatList, ScrollView, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import { restrourent_API } from '../../apis/restrourent_api';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRestaurants } from '../../store/Restrourent';
import { res } from './restrourent';
import Header from '../../components/header/Header';
import { useNavigation } from '@react-navigation/native';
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
  const navigation = useNavigation()

  useEffect(() => {
    dispatch(fetchRestaurants());
  }, [dispatch]);

  return (
    <ScrollView>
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
        

        <View style={res.restrourent_list}>
          <View style={res.restrourent_cards}>
            {data?.map(item => (
              <TouchableOpacity
              key={item?._id}
              onPress={() => navigation.navigate("Menus", { id: item?._id })
              }
              >
              <View style={res.restrourent_card} key={item?._id}>
                <View style={res.restrourent_card_img}>
                  <Image style={res.restrourent_card_img} source={{ uri: item?.logo }}/>
                </View>
                <View style={res.restrourent_card_name}>
                  <Text style={res.restrourent_name}>{item?.name}</Text>
                  <Text style={res.restrourent_address}>{item?.address}</Text>
                </View>

                <Text style={res.restrourent_des}>{item?.description}</Text>
                <Image style={res.wish} source={require('../../assets/wishlist.png')}/>
              </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default Restrourent;
