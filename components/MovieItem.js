import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function MovieItem({ movie, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.item}>
      <Image
        style={styles.image}
        source={{ uri: `https://image.tmdb.org/t/p/w200${movie.poster_path}` }}
      />
      <View style={styles.info}>
        <Text style={styles.title}>{movie.title}</Text>
        <Text>{movie.release_date}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    marginBottom: 12,
    marginHorizontal: 10,
  },
  image: {
    width: 100,
    height: 150,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
