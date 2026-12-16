import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { AppState, Modal, Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useNetworkStatus } from '@/hooks/use-network-status';
import { checkRequiredUpdate } from '@/lib/required-update';

import { UpdateRequired } from './update-required';

// Keep the original providers mounted so sync and local persistence can finish.
export function UpdateGate() {
  const { isConnected, isOffline } = useNetworkStatus();
  return isConnected === true && !isOffline ? <OnlineUpdateGate /> : null;
}

function OnlineUpdateGate() {
  const [required, setRequired] = useState(false);

  useEffect(() => {
    const check = () =>
      checkRequiredUpdate(
        String(Platform.Version),
        Intl.DateTimeFormat().resolvedOptions().locale,
        setRequired
      );
    let cancel = check();
    const subscription = AppState.addEventListener('change', state => {
      cancel();
      if (state === 'active') cancel = check();
    });
    return () => {
      cancel();
      subscription.remove();
    };
  }, []);

  if (!required) return null;
  return (
    <Modal presentationStyle="fullScreen" onShow={() => SplashScreen.hide()}>
      <SafeAreaProvider>
        <UpdateRequired />
      </SafeAreaProvider>
    </Modal>
  );
}
