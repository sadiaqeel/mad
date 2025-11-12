import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView
} from 'react-native';

// Enhanced Color Theme System
const COLOR_THEMES = {
  // Modern Purple Theme (Default)
  purple: {
    primary: '#6366F1',
    primaryDark: '#4F46E5',
    primaryLight: '#8B5CF6',
    secondary: '#EC4899',
    accent: '#F59E0B',
    background: '#0F172A',
    surface: '#1E293B',
    surfaceLight: '#334155',
    textPrimary: '#F1F5F9',
    textSecondary: '#94A3B8',
    textTertiary: '#64748B',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
    white: '#FFFFFF',
    black: '#000000',
    gradient: ['#6366F1', '#8B5CF6'],
  },
  // Blue Theme Alternative
  blue: {
    primary: '#3B82F6',
    primaryDark: '#2563EB',
    primaryLight: '#60A5FA',
    secondary: '#06B6D4',
    accent: '#8B5CF6',
    background: '#0F172A',
    surface: '#1E293B',
    surfaceLight: '#334155',
    textPrimary: '#F1F5F9',
    textSecondary: '#94A3B8',
    textTertiary: '#64748B',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
    white: '#FFFFFF',
    black: '#000000',
    gradient: ['#3B82F6', '#06B6D4'],
  },
  // Green Theme Alternative
  green: {
    primary: '#10B981',
    primaryDark: '#059669',
    primaryLight: '#34D399',
    secondary: '#06B6D4',
    accent: '#F59E0B',
    background: '#0F172A',
    surface: '#1E293B',
    surfaceLight: '#334155',
    textPrimary: '#F1F5F9',
    textSecondary: '#94A3B8',
    textTertiary: '#64748B',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
    white: '#FFFFFF',
    black: '#000000',
    gradient: ['#10B981', '#06B6D4'],
  }
};

// Select your preferred theme
const COLORS = COLOR_THEMES.purple; // Change to 'blue' or 'green' for different themes

const MovieScreen = () => {
  // Step 1: Use useState to store data and track loading
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Step 2: Use useEffect to fetch data once
  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://reactnative.dev/movies.json');
      
      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }
      
      const json = await response.json();
      setMovies(json.movies);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  // Render each movie item with enhanced styling
  const renderMovieItem = ({ item, index }) => (
    <View style={[
      styles.movieItem,
      { 
        backgroundColor: index % 2 === 0 ? COLORS.surface : COLORS.surfaceLight,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.primary,
      }
    ]}>
      <View style={styles.movieContent}>
        <View style={styles.movieHeader}>
          <Text style={styles.movieTitle}>{item.title}</Text>
          <View style={[styles.yearBadge, { backgroundColor: `${COLORS.primary}20` }]}>
            <Text style={[styles.releaseYear, { color: COLORS.primary }]}>
              {item.releaseYear}
            </Text>
          </View>
        </View>
        <View style={styles.movieFooter}>
          <Text style={styles.yearLabel}>Release Year</Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.ratingText}>⭐</Text>
            <Text style={styles.ratingValue}>
              {(Math.random() * 2 + 3).toFixed(1)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  // Step 3: Show loader while fetching (ActivityIndicator)
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <View style={[styles.loadingContainer, { backgroundColor: COLORS.surface }]}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={[styles.loadingText, { color: COLORS.textPrimary }]}>
            Loading Movies...
          </Text>
          <Text style={[styles.loadingSubText, { color: COLORS.textSecondary }]}>
            Fetching the latest collection
          </Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <View style={[styles.errorContainer, { backgroundColor: COLORS.surface }]}>
          <Text style={styles.errorIcon}>🎬</Text>
          <Text style={[styles.errorTitle, { color: COLORS.textPrimary }]}>
            Oops!
          </Text>
          <Text style={[styles.errorText, { color: COLORS.error }]}>
            {error}
          </Text>
          <Text style={[styles.errorSubText, { color: COLORS.textSecondary }]}>
            Please check your internet connection and try again
          </Text>
        </View>
      </View>
    );
  }

  // Step 4: Display movies with FlatList
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: COLORS.background }]}>
      <View style={[styles.headerContainer, { backgroundColor: COLORS.surface }]}>
        <Text style={[styles.header, { color: COLORS.textPrimary }]}>
          🎬 Movie Collection
        </Text>
        <Text style={[styles.subHeader, { color: COLORS.textSecondary }]}>
          {movies.length} movies found
        </Text>
      </View>
      
      <FlatList
        data={movies}
        renderItem={renderMovieItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={[styles.statsContainer, { backgroundColor: COLORS.primary }]}>
            <Text style={styles.statsText}>Swipe to explore all movies</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  subHeader: {
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  statsContainer: {
    padding: 16,
    borderRadius: 16,
    marginVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  statsText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  movieItem: {
    borderRadius: 12,
    marginVertical: 6,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  movieContent: {
    padding: 18,
  },
  movieHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  movieTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 12,
    lineHeight: 22,
  },
  yearBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    minWidth: 60,
    alignItems: 'center',
  },
  releaseYear: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  movieFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  yearLabel: {
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 12,
    marginRight: 4,
  },
  ratingValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FBBF24',
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 40,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  loadingText: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
  },
  loadingSubText: {
    marginTop: 8,
    fontSize: 14,
    textAlign: 'center',
  },
  errorContainer: {
    alignItems: 'center',
    padding: 40,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '500',
  },
  errorSubText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default MovieScreen;