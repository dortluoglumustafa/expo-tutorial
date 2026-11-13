// Displays and modifies the emoji chosen which is seen at the page layout 
// Returns an image surrounded with GestureDetecor and Animated.View 
// forming an image that detects doubleTaps and that has real world like animation
import { StyleSheet } from 'react-native';
import { Image, type ImageSource } from 'expo-image';
import { GestureDetector, usePanGesture, useTapGesture, useSimultaneousGestures } from 'react-native-gesture-handler';
import Animated, { clamp, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';


type Props = {
  imageSize: number;
  stickerSource: ImageSource;
};

const IMAGE_WIDTH = 320;
const IMAGE_HEIGHT = 440;

export default function EmojiSticker({ imageSize, stickerSource }: Props) {
  // Enables to update scaleImage efficiently and with great Animation.
  const scaleImage = useSharedValue(imageSize);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  
  // useTapGesture takes some settings as input, and returnsa Gesture object as a result
  // The object basically describes "if you tap this many times, the reaction will be this"
  const doubleTap = useTapGesture({
    numberOfTaps: 2,
    onActivate: () => {
      const size = scaleImage.get() === imageSize ? imageSize * 2 : imageSize;
      scaleImage.set(size);
      translateX.set(clamp(translateX.get(), 0, IMAGE_WIDTH - size));
      translateY.set(clamp(translateY.get(), 0, IMAGE_HEIGHT - size));
    },
  });

  const drag = usePanGesture({
    onUpdate: event => {
        translateX.set(clamp(translateX.get() + event.changeX, 0, IMAGE_WIDTH - scaleImage.get()));
        translateY.set(clamp(translateY.get() + event.changeY, 0, IMAGE_HEIGHT - scaleImage.get()));
    },
  });

  // A gesture object that recognizes both at the same time
  const gesture = useSimultaneousGestures(drag, doubleTap);


  // useAnimatedStyle takes a function returning a style object as input
  // and returns an AnimatedStyle object (passable to style) as output.
  // Anytime a value changes inside the style object, the AnimatedStyle object
  // realizes it, and changes the style to the new values with the correct animation.
  // transform updates the objects' relevant props in the order the list is given.
  // rotation + move & move + rotation might mean different things. List tracks the order. 
  const stickerStyle = useAnimatedStyle(() => {
    return {
      width: withSpring(scaleImage.get()),
      height: withSpring(scaleImage.get()),
      transform: [{ translateX: translateX.get() }, { translateY: translateY.get() }],
    };
  });

  return (
    // GestureDetector Creates the link between the Gesture object and the item it acts upon.
     <GestureDetector gesture={gesture}>
      {/*    Animated.View is the same with View. The only difference is that you are allowed
      to put AnimatedStyle objects in your style prop.    */}
      <Animated.View style={[styles.sticker, stickerStyle]}>
        <Image source={stickerSource} style={styles.image} />
      </Animated.View>
    </GestureDetector>
  );
};



const styles = StyleSheet.create({
  sticker: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  image: {
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
  },
});

