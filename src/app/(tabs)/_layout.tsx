// enables swiping between tabs throuh the tab layout.
// is different from Stacks where layouts lie on top of another 
import { NativeTabs } from 'expo-router/native-tabs';

export default function TabLayout() { // the name of the fxn could be anything
  return (
    <NativeTabs
      tintColor="#F79400"
       backgroundColor="#073503"
            indicatorColor="rgba(255, 211, 61, 0.2)"  // the "pill" highlight behind the selected tab's icon
            rippleColor="rgba(255, 211, 61, 0.3)"     // the ripple that spreads out when you tap a tab
            // ripple is an animation only apparent in Android.
            // due to 0.3 opacity, the tab first is brighter than fades to 0.2 opacity.
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'house', selected: 'house.fill' }} // On Iphone a home page icon appears at the navigation tab
          md="home" // When you are on index, it becomes a filled home icon. // md is for Android.
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="about">
        <NativeTabs.Trigger.Label>About</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'info.circle', selected: 'info.circle.fill' }}
          md="info"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
