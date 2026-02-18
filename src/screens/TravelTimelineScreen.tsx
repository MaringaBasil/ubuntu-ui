import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const TravelTimelineScreen = () => {
  const { t } = useLanguage();

  const stamps = [
    {
      id: 'st-1',
      country: 'Kenya',
      type: 'Visa',
      date: '2025-12-02',
      note: 'Single entry',
    },
    {
      id: 'st-2',
      country: 'Germany',
      type: 'Passport',
      date: '2025-09-18',
      note: 'Entry stamp',
    },
    {
      id: 'st-3',
      country: 'Namibia',
      type: 'Passport',
      date: '2025-07-12',
      note: 'Exit stamp',
    },
  ];

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('travelTimeline')}</Text>
        <Text style={styles.subtitle}>{t('travelTimelineSubtitle')}</Text>

        <View style={styles.timelineCard}>
          {stamps.map((stamp, index) => (
            <View key={stamp.id} style={[styles.timelineRow, index === stamps.length - 1 && styles.timelineRowLast]}>
              <View style={styles.timelineIcon}>
                <Icon name={stamp.type === 'Visa' ? 'airplane' : 'book-open-page-variant'} size={18} color={theme.colors.accent} />
              </View>
              <View style={styles.timelineBody}>
                <Text style={styles.timelineTitle}>{stamp.country}</Text>
                <Text style={styles.timelineMeta}>
                  {stamp.type} - {stamp.date}
                </Text>
                <Text style={styles.timelineNote}>{stamp.note}</Text>
              </View>
              <Icon name="check-decagram" size={18} color={theme.colors.secondary} />
            </View>
          ))}
        </View>

        <View style={styles.offlineNote}>
          <Icon name="wifi-off" size={16} color={theme.colors.muted} />
          <Text style={styles.offlineText}>{t('travelOfflineNote')}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.large,
    paddingBottom: theme.spacing.large + 12,
  },
  title: {
    fontSize: theme.fontSizes.xlarge,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  subtitle: {
    marginTop: 6,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
  },
  timelineCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.medium,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.small,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  timelineRowLast: {
    borderBottomWidth: 0,
  },
  timelineIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  timelineBody: {
    flex: 1,
    marginLeft: theme.spacing.medium,
    marginRight: theme.spacing.small,
  },
  timelineTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  timelineMeta: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  timelineNote: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  offlineNote: {
    marginTop: theme.spacing.large,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  offlineText: {
    marginLeft: theme.spacing.small,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
  },
});

export default TravelTimelineScreen;
