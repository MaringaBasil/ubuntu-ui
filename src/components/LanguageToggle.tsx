import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { languageOptions, useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const LanguageToggle = () => {
  const { language, setLanguage, t } = useLanguage();

  const activeLabel = languageOptions.find(option => option.code === language)?.label || language;

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>{t('languageQuick')}</Text>
        <Text style={styles.value}>{activeLabel}</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {languageOptions.map(option => {
          const isActive = option.code === language;
          return (
            <TouchableOpacity
              key={option.code}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => setLanguage(option.code)}
            >
              <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{option.label}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: theme.spacing.medium,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.small,
  },
  label: {
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.medium,
  },
  value: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSizes.small,
  },
  chipRow: {
    paddingRight: theme.spacing.medium,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.white,
    marginRight: theme.spacing.small,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipText: {
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSizes.small,
  },
  chipTextActive: {
    color: theme.colors.accent,
    fontFamily: theme.fonts.heading,
  },
});

export default LanguageToggle;
