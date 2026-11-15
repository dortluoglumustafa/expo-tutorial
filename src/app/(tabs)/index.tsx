// Allows you to select an image and put it on the page layout.
// Lets you choose an emoji from the emoji-picker modal, which has emoji-list inside.
// Another component is the emoji which appears after getting chosen.
// That emoji object is an emoji-sticker component.
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import * as ImagePicker from 'expo-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { ImageSource } from 'expo-image';
import { captureRef } from 'react-native-view-shot';

import Button from '@/components/button';
import ImageViewer from '@/components/image-viewer';
import IconButton from '@/components/icon-button';
import CircleButton from '@/components/circle-button'
import EmojiPicker from '@/components/emoji-picker';
import EmojiList from '@/components/emoji-list';
import EmojiSticker from '@/components/emoji-sticker';

const PlaceholderImage = require('@/assets/images/background-image.png');

export default function Index() {
  const imageRef = useRef<ComponentRef<typeof View>>(null);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();

  // Variable and function declarations
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const [showAppOptions, setShowAppOptions] = useState<boolean>(false);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [pickedEmoji, setPickedEmoji] = useState<ImageSource | undefined>(undefined);

  useEffect(() => {
    // The photo library only exists on phones, so skip this on web
    if (Platform.OS !== 'web' && !permissionResponse?.granted) {
      requestPermission();
    }
  }, []);

  const pickImageAsync = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    } else {
      alert('You did not select any image.');
    }
  };

  // Sets showAppOptions to false, making the default buttons appear back.
  // Take a look at the  { showAppOptions ? (...) : (...) } conditional below.
  const onReset = () => {
    setShowAppOptions(false);
  };

  const onAddSticker = () => {
    // Set isModalVisible to true, so that the emoji sheet opens when the user clicks.
    setIsModalVisible(true);
  };

  const onModalClose = () => {
    setIsModalVisible(false);
  };

  const onSaveImageAsync = async () => {
    if (Platform.OS !== 'web') {
      // Phone: capture the view and save it to the photo library
      try {
        const localUri = await captureRef(imageRef, { height: 440, quality: 1 });
        await MediaLibrary.Asset.create(localUri);
        alert('Saved!');
      } catch (e) {
        console.log(e);
      }
    } else {
      // Web: there is no photo library, so download the image as a file
      try {
        const dataUrl = await captureRef(imageRef, {
          format: 'jpg',
          quality: 0.95,
          result: 'data-uri',
        });

        const link = document.createElement('a');
        link.download = 'sticker-smash.jpeg';
        link.href = dataUrl;
        link.click();
      } catch (e) {
        console.log(e);
      }
    }
  };


  // The output to return
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.imageContainer}>
        <View ref={imageRef} collapsable={false}>
            <ImageViewer imgSource={PlaceholderImage} selectedImage={selectedImage} />
            {pickedEmoji && <EmojiSticker imageSize={40} stickerSource={pickedEmoji} /> } 
        </View>
      </View>
    
      {/* Buttons: 1. Choose a photo and Use this photo
       If the user chooses the photo, showAppOptions becomes true, and instead
        2. Reset, +, Save buttons appear.*/}
      {showAppOptions ? (
        <View style={styles.footerContainer}>
          <View style={styles.optionsRow}>
            <IconButton
              icon={{
                android: require('@expo/material-symbols/refresh.xml'),
                ios: 'arrow.counterclockwise',
                web: 'refresh',
              }}
              label="Reset"
              onPress={onReset}
            />
            <CircleButton onPress={onAddSticker} />
            <IconButton
              icon={{
                android: require('@expo/material-symbols/download.xml'),
                ios: 'square.and.arrow.down',
                web: 'download',
              }}
              label="Save"
              onPress={onSaveImageAsync}
            />
          </View>
        </View>
      ) : (
      <View style={styles.footerContainer}>
        <Button 
        theme="primary"
        label="Choose a photo" 
        onPress={pickImageAsync} />
        <Button label="Use this photo" onPress={() => setShowAppOptions(true)} />
      </View> 
    )}
      {/* The emoji picker component */}
      <EmojiPicker isVisible={isModalVisible} onClose={onModalClose}>
        {/* Emoji list component will go here */}
          <EmojiList onSelect={setPickedEmoji} onCloseModal={onModalClose} />
          <Text style={styles.funText}>I bet you have a great aesthetic! ✨</Text>
      </EmojiPicker>


  </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    paddingTop: Platform.select({ web: 96, default: 20 }),
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
  },
  optionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  // Playful caption shown under the emoji list in the sticker sheet
  funText: {
    color: '#ffd33d',           // same yellow as the primary button
    fontSize: 18,
    fontWeight: 'bold',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 20,              // space between the emoji list and the text
    letterSpacing: 0.5,         // slightly spread-out letters
    textShadowColor: 'rgba(255, 211, 61, 0.6)', // soft yellow glow
    textShadowOffset: { width: 0, height: 0 },  // glow centered behind the text
    textShadowRadius: 8,        // how blurry the glow is
  },
});
