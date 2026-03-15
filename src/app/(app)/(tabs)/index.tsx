import { Stack as ExpoStack } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useMemo } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../../ui/colors.ts';

const PROFILE_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCwZRPW6yIOAimwA00sTdDRM-QOHXS63dWeZuKbyZYYgPeAw0jgRUn2m37lh0ZUjVEQfGgtu57Yhn4dQKQsH8E6P7HmR9-XuZBQaJQl4lmhlS3V3qUKTGXSpMzNaYeyJFQyM9AlvNVM6_PnZ9nQynvJj5a85Vvr5vJpmGugPUf8WSlz4bjs-clU4gKj4hyXAaYCy35bf4eClqTL4SyjckEuz3vmUXQjo5kAdZIABgmytHZWRpUp1QoLTDROVtoZ3b9NeKNwlnsPBftP';
const PETS = [
  {
    id: '1',
    name: 'Buddy',
    subtitle: '3yr • Beagle',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCFp4maTSu7TDsLvuqx-B9I-LsqpEd5M_fBcWIPe5oxm51cBR-y5mpnpnDzT6bhHf5uudTwNmQYA0hmA8mVfsNkUbiT-t95o3nsmcezPE0t5k5_6Z_8hF8y9EwL3XcA2hEK-e0n52aURNTIoK9tz0HApnaiobSKqkI_OVJkE9Cnxe9dam15rCRedvToutXWMc2PLJqhpgtvgdvpreSsKNuUh1vVPcWoQypwP5Fn72WEV4vYxJ1YKXcw0PB4Mrpi6Au4sCltUnMnp8Kr',
  },
  {
    id: '2',
    name: 'Luna',
    subtitle: '2yr • Siamese',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC6nwgccjqrO5EnCp7K6unLC7AypiwbXhkE6G-7XwBDAeso9FcpPGoO9AIIV06rcqanYAkCrCAq1cPNrAPnwLOL7bKJZWlQRtfEKhuWB7c7jW4Uq3zik8wZzQyOx0h6Z_VOkEc-azaMSp00VMeeK5uPbjBGlDQEaTyrJejJFMiTTtFxkEp3hiN9fR9LcXizhG4Tkd1u7ZexbOtj0ek1FVAVM3kmxjPBJooSc0D7WnayMhBKfTkzHt126CeUyY883EyI1A41j29Xd5Iv',
  },
];
const REMINDERS = [
  {
    id: '1',
    title: 'Rabies Vaccination',
    subtitle: 'For Buddy • Due in 2 days',
    date: 'Oct 24',
    icon: 'vaccines' as const,
    color: 'blue' as const,
  },
  {
    id: '2',
    title: 'Heartworm Meds',
    subtitle: 'Monthly dose for Luna',
    date: 'Today',
    icon: 'medication' as const,
    color: 'primary' as const,
  },
  {
    id: '3',
    title: 'Annual Wellness Check',
    subtitle: 'VCA Animal Hospital',
    date: 'Nov 12',
    icon: 'medical-services' as const,
    color: 'orange' as const,
  },
];

export default function VetoryDashboard() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const theme = useMemo(
    () => ({
      bg: isDark ? colors.backgroundDark : colors.backgroundLight,
      card: isDark ? colors.slate[800] : '#fff',
      border: isDark ? colors.slate[700] : colors.slate[100],
      text: isDark ? colors.slate[100] : colors.slate[900],
      textMuted: isDark ? colors.slate[400] : colors.slate[500],
    }),
    [isDark],
  );

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  }, []);

  return (
    <>
      <ExpoStack.Screen options={{ title: 'Vetory', headerShown: false }} />
      <View style={[styles.container, { backgroundColor: theme.bg }]}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 + insets.bottom }]}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={[styles.header, { paddingTop: insets.top + 24, paddingBottom: 16 }]}>
            <View style={styles.headerLeft}>
              <View style={styles.avatarWrapper}>
                <Image source={{ uri: PROFILE_IMAGE }} style={styles.avatar} />
              </View>
              <View>
                <Text style={styles.greetingLabel}>{greeting}</Text>
                <Text style={[styles.greetingTitle, { color: theme.text }]}>Alex's Pack</Text>
              </View>
            </View>
            <Pressable style={[styles.iconButton, { backgroundColor: theme.card }]}>
              <MaterialIcons name="notifications" size={24} color={theme.textMuted} />
            </Pressable>
          </View>

          <View style={styles.main}>
            {/* Pets */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Your Pets</Text>
                <Pressable>
                  <Text style={styles.linkText}>Add New</Text>
                </Pressable>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.petsScroll}
              >
                {PETS.map((pet) => (
                  <View
                    key={pet.id}
                    style={[styles.petCard, { backgroundColor: theme.card, borderColor: theme.border }]}
                  >
                    <View style={styles.petImageWrapper}>
                      <Image source={{ uri: pet.image }} style={styles.petImage} />
                    </View>
                    <Text style={[styles.petName, { color: theme.text }]}>{pet.name}</Text>
                    <Text style={[styles.petSubtitle, { color: theme.textMuted }]}>{pet.subtitle}</Text>
                  </View>
                ))}
                <Pressable style={styles.addPetPlaceholder}>
                  <MaterialIcons name="add" size={32} color={colors.primary} />
                </Pressable>
              </ScrollView>
            </View>

            {/* Reminders */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }, styles.sectionTitleSpaced]}>
                Upcoming Reminders
              </Text>
              <View style={styles.reminderList}>
                {REMINDERS.map((r) => (
                  <Pressable
                    key={r.id}
                    style={[styles.reminderCard, { backgroundColor: theme.card, borderColor: theme.border }]}
                  >
                    <View
                      style={[
                        styles.reminderIconBox,
                        r.color === 'blue' && styles.reminderIconBlue,
                        r.color === 'primary' && styles.reminderIconPrimary,
                        r.color === 'orange' && styles.reminderIconOrange,
                      ]}
                    >
                      <MaterialIcons
                        name={r.icon}
                        size={24}
                        color={
                          r.color === 'blue'
                            ? colors.blue[600]
                            : r.color === 'orange'
                              ? colors.orange[600]
                              : colors.primary
                        }
                      />
                    </View>
                    <View style={styles.reminderContent}>
                      <Text style={[styles.reminderTitle, { color: theme.text }]}>{r.title}</Text>
                      <Text style={[styles.reminderSubtitle, { color: theme.textMuted }]}>
                        {r.subtitle}
                      </Text>
                    </View>
                    <View style={styles.reminderRight}>
                      <Text
                        style={[
                          styles.reminderDate,
                          r.color === 'blue' && { color: colors.blue[600] },
                          r.color === 'primary' && { color: colors.primary },
                          r.color === 'orange' && { color: colors.orange[600] },
                        ]}
                      >
                        {r.date}
                      </Text>
                      <MaterialIcons name="chevron-right" size={20} color={theme.textMuted} />
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Health Trends */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }, styles.sectionTitleSpaced]}>
                Health Trends
              </Text>
              <View style={styles.healthGrid}>
                <View style={[styles.healthCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                  <View style={styles.healthCardHeader}>
                    <MaterialIcons name="favorite" size={16} color={colors.red[500]} />
                    <Text style={[styles.healthCardLabel, { color: theme.textMuted }]}>Activity</Text>
                  </View>
                  <Text style={[styles.healthCardValue, { color: theme.text }]}>
                    4.2 <Text style={styles.healthCardUnit}>mi</Text>
                  </Text>
                  <Text style={styles.healthCardTrend}>↑ 12% from last week</Text>
                </View>
                <View style={[styles.healthCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                  <View style={styles.healthCardHeader}>
                    <MaterialIcons name="water-drop" size={16} color={colors.blue[400]} />
                    <Text style={[styles.healthCardLabel, { color: theme.textMuted }]}>Hydration</Text>
                  </View>
                  <Text style={[styles.healthCardValue, { color: theme.text }]}>Normal</Text>
                  <View style={[styles.hydrationBar, { backgroundColor: theme.border }]}>
                    <View style={[styles.hydrationFill, { width: '85%' }]} />
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${colors.primary}33`,
    borderWidth: 2,
    borderColor: `${colors.primary}4D`,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  greetingLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  greetingTitle: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  main: {
    maxWidth: 672,
    width: '100%',
    alignSelf: 'center',
    marginTop: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  sectionTitleSpaced: {
    marginBottom: 16,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  petsScroll: {
    flexDirection: 'row',
    gap: 16,
    paddingBottom: 8,
  },
  petCard: {
    minWidth: 160,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  petImageWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: `${colors.primary}1A`,
  },
  petImage: {
    width: '100%',
    height: '100%',
  },
  petName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 2,
  },
  petSubtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  addPetPlaceholder: {
    minWidth: 100,
    backgroundColor: `${colors.primary}0D`,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: `${colors.primary}4D`,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderList: {
    gap: 12,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  reminderIconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  reminderIconBlue: {
    backgroundColor: `${colors.blue[400]}20`,
  },
  reminderIconPrimary: {
    backgroundColor: `${colors.primary}1A`,
  },
  reminderIconOrange: {
    backgroundColor: `${colors.orange[400]}20`,
  },
  reminderContent: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  reminderSubtitle: {
    fontSize: 12,
  },
  reminderRight: {
    alignItems: 'flex-end',
  },
  reminderDate: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  healthGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  healthCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  healthCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  healthCardLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  healthCardValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  healthCardUnit: {
    fontSize: 14,
    fontWeight: '500',
  },
  healthCardTrend: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 4,
  },
  hydrationBar: {
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    overflow: 'hidden',
  },
  hydrationFill: {
    height: '100%',
    backgroundColor: colors.blue[400],
    borderRadius: 3,
  },
});
