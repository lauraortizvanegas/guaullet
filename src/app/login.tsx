import Stack from '@nkzw/stack';
import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useViewerContext from '../user/useViewerContext.tsx';

export default function Login() {
  const router = useRouter();
  const { login } = useViewerContext();

  const onPress = useCallback(async () => {
    await login();
    router.replace('/');
  }, [login, router]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack alignCenter center flex1 padding={16} style={{ flexBasis: '100%' }}>
        <Text
          style={{
            width: '100%',
            textAlign: 'center',
            fontSize: 18,
          }}
          onPress={onPress}
        >
          <fbt desc="Login button">Login</fbt>
        </Text>
      </Stack>
    </SafeAreaView>
  );
}
