import { useFonts } from 'expo-font';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { storeId } from '@/lib/required-update';

import { ScallopedEdge } from './scalloped-edge';
import { UpgradeArt } from './upgrade-art';

async function openAppStore() {
  try {
    await Linking.openURL(`https://apps.apple.com/app/id${storeId}`);
  } catch {
    Alert.alert(
      'Couldn’t open the App Store',
      'Open the App Store and search for “Chomp: Grocery & Meal Planning” to update.'
    );
  }
}

export function UpdateRequired() {
  const { width, height, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [loaded] = useFonts({
    'Allo-Bold': require('../../assets/fonts/Allo-Bold.otf'),
    'Allo-Regular': require('../../assets/fonts/Allo-Regular.otf'),
  });
  const bold = loaded ? 'Allo-Bold' : undefined;
  return (
    <View key={fontScale} style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        keyboardDismissMode="on-drag"
        alwaysBounceVertical={false}
        contentContainerStyle={styles.content}
      >
        <View style={[styles.hero, { paddingTop: insets.top }]}>
          <UpgradeArt
            font={bold}
            width={Math.min(
              width,
              440,
              (height * 0.53) / Math.max(1, fontScale)
            )}
          />
        </View>
        <ScallopedEdge />
        <View style={styles.copy}>
          <Text
            accessibilityRole="header"
            maxFontSizeMultiplier={2}
            style={[styles.title, { fontFamily: bold }]}
          >
            Chomp 2.0 is here
          </Text>
          <Text
            style={[
              styles.description,
              loaded && { fontFamily: 'Allo-Regular' },
            ]}
          >
            Update to keep using Chomp. If you have an account, sign in with
            your usual email.
          </Text>
        </View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Update in the App Store"
          onPress={openAppStore}
          style={styles.button}
          className="active:opacity-80"
        >
          <Text style={[styles.label, { fontFamily: bold }]}>
            {fontScale > 1.6 ? 'Update' : 'Update in the App Store'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff4d9' },
  content: { flexGrow: 1 },
  hero: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3344e0',
  },
  copy: {
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 26,
    paddingTop: 40,
    paddingBottom: 42,
  },
  title: {
    fontSize: 32,
    letterSpacing: -0.6,
    textAlign: 'center',
    color: '#3344e0',
  },
  description: {
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
    maxWidth: 330,
    color: '#181719',
  },
  footer: { paddingHorizontal: 20, paddingTop: 8 },
  button: {
    minHeight: 54,
    borderRadius: 28,
    backgroundColor: '#3344e0',
    paddingVertical: 14,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },

  label: { fontSize: 18, color: '#fff4d9', textAlign: 'center' },
});
