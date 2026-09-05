import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { useInvestorQuery } from './api/useInvestorQuery';

export function InvestorProfile({ route }: { route: any }) {
  const { id } = route.params;
  const { data: investor, isLoading, isError } = useInvestorQuery(id);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Loading Investor Profile...</Text>
      </View>
    );
  }

  if (isError || !investor) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Failed to load profile.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: investor.avatarUrl }} style={styles.avatar} />
        <Text style={styles.name}>{investor.name}</Text>
        <Text style={styles.type}>{investor.focus}</Text>
        
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{investor.fundsDeployed}</Text>
            <Text style={styles.statLabel}>Deployed</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Thesis</Text>
        <Text style={styles.bioText}>{investor.bio}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F0F0F',
  },
  loadingText: {
    color: '#38BDF8',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#FF007F',
    fontSize: 16,
    fontWeight: 'bold',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#38BDF8',
    marginBottom: 16,
  },
  name: {
    color: 'white',
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 4,
  },
  type: {
    color: '#888',
    fontSize: 16,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  statBox: {
    backgroundColor: '#1A1A1A',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  statValue: {
    color: '#60A5FA',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: '#888',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  section: {
    backgroundColor: '#1A1A1A',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#333',
  },
  sectionTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  bioText: {
    color: '#AAA',
    fontSize: 16,
    lineHeight: 24,
  },
});
