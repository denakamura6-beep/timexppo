import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/* ------------------------------------------------------------------ */
/* 1. PROFILE DATA — edit your details here, the UI below updates     */
/* ------------------------------------------------------------------ */

const PROFILE = {
  name: 'Your Name',
  title: 'BSIT Student',
  about:
    'I am a passionate IT student who loves building websites and mobile apps. ' +
    'I enjoy learning new technologies and turning ideas into working projects.',
};

const SKILLS: string[] = [
  'HTML & CSS',
  'JavaScript',
  'React Native',
  'Node.js',
  'Git & GitHub',
  'UI Design',
];

const PERSONAL_INFO: { label: string; value: string }[] = [
  { label: 'Full Name', value: 'Your Full Name' },
  { label: 'Education', value: 'BSIT - 2nd Year, College of Maasin' },
  { label: 'Location', value: 'Maasin City, Southern Leyte' },
  { label: 'Email', value: 'yourname@email.com' },
  { label: 'Phone', value: '+63 900 000 0000' },
];

/* ------------------------------------------------------------------ */
/* 2. SCREEN                                                          */
/* ------------------------------------------------------------------ */

export default function ProfileScreen() {
  // First letter of the name, shown inside the avatar circle
  const initial = PROFILE.name.charAt(0).toUpperCase();

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* ---------- Container 1: Name + About Me ---------- */}
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>

          <Text style={styles.name}>{PROFILE.name}</Text>
          <Text style={styles.title}>{PROFILE.title}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.paragraph}>{PROFILE.about}</Text>
        </View>

        {/* ---------- Container 2: Skills ---------- */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Skills</Text>

          <View style={styles.skillsWrap}>
            {SKILLS.map((skill) => (
              <View key={skill} style={styles.skillChip}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ---------- Container 3: Personal Information ---------- */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          {PERSONAL_INFO.map((item, index) => (
            <View
              key={item.label}
              style={[styles.infoRow, index > 0 && styles.infoRowBorder]}
            >
              <Text style={styles.infoLabel}>{item.label}</Text>
              <Text style={styles.infoValue}>{item.value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ------------------------------------------------------------------ */
/* 3. STYLES                                                          */
/* ------------------------------------------------------------------ */

const styles = StyleSheet.create({
  // Page
  screen: {
    flex: 1,
    backgroundColor: '#F2F4F7',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 16,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },

  // Card (the white container for each section)
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
  },

  // Container 1: profile header
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#208AEF',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '700',
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111111',
    textAlign: 'center',
  },
  title: {
    fontSize: 14,
    color: '#60646C',
    textAlign: 'center',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },

  // Shared text
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 21,
    color: '#444444',
  },

  // Container 2: skills
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  skillChip: {
    backgroundColor: '#E6F1FD',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  skillText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#208AEF',
  },

  // Container 3: personal information
  infoRow: {
    paddingVertical: 10,
  },
  infoRowBorder: {
    borderTopWidth: 1,
    borderTopColor: '#EEF0F3',
  },
  infoLabel: {
    fontSize: 12,
    color: '#8A8F98',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    color: '#111111',
  },
});
