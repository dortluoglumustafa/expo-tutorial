// Returns an image component that is displayed on the index page.
import { Image, type ImageSource } from 'expo-image';
import { StyleSheet } from 'react-native';

type Props = {
  imgSource: ImageSource;
  selectedImage?: string;  // optional: the URI of the picked photo
};

export default function ImageViewer({ imgSource, selectedImage }: Props) {
    // If a photo was picked, show it; otherwise show the placeholder
  const imageSource = selectedImage ? selectedImage : imgSource;
  return <Image source={imageSource} style={styles.image} />;
}

const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
});
