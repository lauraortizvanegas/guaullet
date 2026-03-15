import _AntDesign from '@expo/vector-icons/AntDesign.js';
import { type IconProps } from '@expo/vector-icons/build/createIconSet.js';
import { Tabs } from 'expo-router';
import { fbs, useLocaleContext } from 'fbtee';
import { FC, useTransition } from 'react';
import { Pressable, Text, View } from 'react-native';
import colors from '../../../ui/colors.ts';

// Types in `@expo/vector-icons` do not currently work correctly in `"type": "module"` packages.
const AntDesign = _AntDesign as unknown as FC<IconProps<string>>;

export default function TabLayout() {
  const [, startTransition] = useTransition();
  const localeContext = useLocaleContext();
  const locale = localeContext?.locale ?? 'en_US';
  const setLocale = localeContext?.setLocale;

  return (
    <Tabs
      screenOptions={{
        sceneStyle: {
          backgroundColor: colors.backgroundLight,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.slate[500],
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerRight: () => (
            <Pressable
              style={{
                marginRight: 8,
                paddingHorizontal: 16,
                paddingVertical: 0,
                borderRadius: 6,
              }}
              onPress={() =>
                setLocale &&
                startTransition(() => setLocale(locale === 'ja_JP' ? 'en_US' : 'ja_JP'))
              }
            >
              {({ pressed }) => (
                <View
                  style={{
                    opacity: pressed ? 0.5 : 1,
                  }}
                >
                  <Text>{locale.split('_')[0]}</Text>
                </View>
              )}
            </Pressable>
          ),
          tabBarIcon: ({ focused }: { focused: boolean }) => (
            <AntDesign color={focused ? colors.accent : colors.text} name="ie" size={24} />
          ),
          title: String(fbs('Home', 'Home tab title')),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          tabBarIcon: ({ focused }: { focused: boolean }) => (
            <AntDesign color={focused ? colors.accent : colors.text} name="printer" size={24} />
          ),
          title: String(fbs('Two', 'Two tab title')),
        }}
      />
    </Tabs>
  );
}
