import { useMemo, useState } from 'react';
import {
  FlatList,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Article = {
  id: string;
  title: string;
  dek: string;
  snippet: string;
  readTime: string;
  byline: string;
  published: string;
  tags: string[];
  category: string;
};

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'science', label: 'Science' },
  { key: 'climate', label: 'Climate' },
  { key: 'technology', label: 'Technology' },
  { key: 'policy', label: 'Policy' },
  { key: 'space', label: 'Space' },
];

const SAMPLE_ARTICLES: Article[] = [
  {
    id: '1',
    category: 'science',
    title: 'New Research Illuminates Deep Ocean Carbon Stores',
    dek: 'Scientists uncover hidden reservoirs shaping the planet’s climate future.',
    snippet:
      'Field teams aboard the Perry Mill Expedition mapped a vast network of carbon-rich sediments stretching along the Atlantic ridge, offering fresh insight into how oceans moderate global warming.',
    readTime: '5 min read',
    byline: 'By Perry Mill Science Desk',
    published: 'Updated 2h ago',
    tags: ['Climate', 'Research'],
  },
  {
    id: '2',
    category: 'technology',
    title: 'AI Helps Track Endangered Pollinators in Real Time',
    dek: 'Ecologists deploy lightweight sensors to follow bee migration patterns.',
    snippet:
      'A coalition of universities launched an open dataset that blends drone imagery with acoustic sampling, enabling conservationists to respond faster to habitat disruptions.',
    readTime: '4 min read',
    byline: 'By Eleanor James',
    published: 'Updated 3h ago',
    tags: ['Innovation', 'Wildlife'],
  },
  {
    id: '3',
    category: 'policy',
    title: 'Coastal Cities Commit to Shared Flood Defense Fund',
    dek: 'Mayors from five states pledged new revenue for resilient infrastructure.',
    snippet:
      'The Perry Mill Compact establishes the first multistate fund dedicated to relocating homes, reinforcing seawalls, and expanding wetlands in vulnerable neighborhoods.',
    readTime: '6 min read',
    byline: 'By Gabriel Ortiz',
    published: 'Updated 5h ago',
    tags: ['Policy', 'Resilience'],
  },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];
  const mutedColor = colorScheme === 'dark' ? '#A7A7A7' : '#6E6E6E';
  const placeholderColor = colorScheme === 'dark' ? '#7A7A7A' : '#9C9C9C';
  const surfaceColor = colorScheme === 'dark' ? '#171717' : '#FFFFFF';
  const dividerColor = colorScheme === 'dark' ? '#2C2C2C' : '#E4E4E4';

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0].key);

  const filteredArticles = useMemo(() => {
    return SAMPLE_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'all' || article.category === selectedCategory;
      const matchesQuery =
        query.trim().length === 0 ||
        article.title.toLowerCase().includes(query.trim().toLowerCase()) ||
        article.dek.toLowerCase().includes(query.trim().toLowerCase());

      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <FlatList
          data={filteredArticles}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.header}>
              <Image
                source={require('@/assets/images/perry-mill-logo.png')}
                style={styles.logo}
                contentFit="contain"
              />
              <ThemedView
                style={[
                  styles.searchWrapper,
                  {
                    backgroundColor: colorScheme === 'dark' ? '#1E1E1E' : '#F5F5F5',
                    borderColor: dividerColor,
                  },
                ]}>
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder="Search Perry Mill News"
                  placeholderTextColor={placeholderColor}
                  returnKeyType="search"
                  style={[styles.searchInput, { color: palette.text }]}
                  onSubmitEditing={Keyboard.dismiss}
                />
                <Pressable
                  style={[styles.searchButton, { backgroundColor: palette.text }]}
                  onPress={Keyboard.dismiss}>
                  <ThemedText
                    style={styles.searchButtonText}
                    lightColor="#FFFFFF"
                    darkColor={colorScheme === 'dark' ? '#111111' : '#111111'}>
                    Search
                  </ThemedText>
                </Pressable>
              </ThemedView>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryRowContent}
                style={styles.categoryRow}>
                {CATEGORIES.map((category) => {
                  const isActive = category.key === selectedCategory;
                  return (
                    <Pressable
                      key={category.key}
                      onPress={() => setSelectedCategory(category.key)}
                      style={styles.categoryItem}>
                      <ThemedText
                        numberOfLines={1}
                        style={styles.categoryLabel}
                        lightColor={isActive ? palette.text : mutedColor}
                        darkColor={isActive ? palette.text : mutedColor}>
                        {category.label}
                      </ThemedText>
                      <View
                        style={[
                          styles.categoryIndicator,
                          {
                            backgroundColor: isActive ? palette.text : 'transparent',
                          },
                        ]}
                      />
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          }
          renderItem={({ item }) => (
            <View
              style={[
                styles.articleCard,
                {
                  backgroundColor: surfaceColor,
                  borderColor: dividerColor,
                },
              ]}>
              <View style={styles.cardHeader}>
                <ThemedText
                  numberOfLines={2}
                  style={[styles.cardTitle, { fontFamily: Fonts.serif }]}
                  lightColor={palette.text}
                  darkColor={palette.text}>
                  {item.title}
                </ThemedText>
                <ThemedText
                  style={styles.cardMetaRight}
                  lightColor={mutedColor}
                  darkColor={mutedColor}>
                  {item.readTime}
                </ThemedText>
              </View>
              <ThemedText
                numberOfLines={2}
                style={[styles.cardDek, { fontFamily: Fonts.serif }]}
                lightColor={palette.text}
                darkColor={palette.text}>
                {item.dek}
              </ThemedText>
              <View style={styles.tagRow}>
                {item.tags.map((tag) => (
                  <View
                    key={`${item.id}-${tag}`}
                    style={[styles.tagChip, { borderColor: dividerColor }]}>
                    <ThemedText
                      style={styles.tagText}
                      lightColor={mutedColor}
                      darkColor={mutedColor}>
                      {tag}
                    </ThemedText>
                  </View>
                ))}
              </View>
              <ThemedText
                numberOfLines={3}
                style={styles.cardSnippet}
                lightColor={palette.text}
                darkColor={palette.text}>
                {item.snippet}
              </ThemedText>
              <View style={[styles.cardFooter, { borderTopColor: dividerColor }]}>
                <ThemedText
                  style={styles.cardFooterText}
                  lightColor={mutedColor}
                  darkColor={mutedColor}>
                  {item.byline}
                </ThemedText>
                <ThemedText
                  style={styles.cardFooterText}
                  lightColor={mutedColor}
                  darkColor={mutedColor}>
                  {item.published}
                </ThemedText>
              </View>
            </View>
          )}
        />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 32,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  logo: {
    height: 36,
    width: 180,
    alignSelf: 'center',
    marginBottom: 16,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: Fonts.serif,
  },
  searchButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
  },
  searchButtonText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  categoryRow: {
    marginTop: 20,
  },
  categoryRowContent: {
    alignItems: 'flex-end',
    paddingHorizontal: 12,
  },
  categoryItem: {
    alignItems: 'center',
    flexDirection: 'column',
    paddingHorizontal: 6,
    marginRight: 8,
    flexShrink: 0,
  },
  categoryLabel: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    flexShrink: 0,
    textAlign: 'center',
  },
  categoryIndicator: {
    marginTop: 8,
    height: 3,
    width: '60%',
    borderRadius: 999,
  },
  articleCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  cardTitle: {
    flex: 1,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
  },
  cardMetaRight: {
    fontSize: 14,
    fontWeight: '600',
  },
  cardDek: {
    fontSize: 16,
    lineHeight: 22,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  cardSnippet: {
    fontSize: 15,
    lineHeight: 22,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 4,
  },
  cardFooterText: {
    fontSize: 13,
    letterSpacing: 0.2,
  },
});
