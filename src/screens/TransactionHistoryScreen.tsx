import React, { useMemo, useState } from 'react';
import { Alert, FlatList, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const TransactionHistoryScreen = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  const transactions = [
    { id: '1', date: '2026-01-28', description: 'Age proof shared', counterparty: 'Mzansi Bank', type: 'out', status: 'Completed' },
    { id: '2', date: '2026-01-27', description: 'Verification request', counterparty: 'Dept. of Transport', type: 'in', status: 'Pending' },
    { id: '3', date: '2026-01-25', description: 'Credential renewed', counterparty: 'SASSA', type: 'out', status: 'Completed' },
  ];

  const consentReceipts = [
    {
      id: 'cr-1',
      requester: 'Mzansi Bank',
      dataShared: 'Age 18+ confirmation',
      timestamp: '2026-01-28 10:12',
    },
    {
      id: 'cr-2',
      requester: 'Dept. of Transport',
      dataShared: 'Proof of address (city)',
      timestamp: '2026-01-27 16:40',
    },
    {
      id: 'cr-3',
      requester: 'University Aid',
      dataShared: 'ID number masked',
      timestamp: '2026-01-25 09:05',
    },
    {
      id: 'cr-4',
      requester: 'Border Control',
      dataShared: 'Passport name + nationality',
      timestamp: '2026-01-22 07:18',
    },
    {
      id: 'cr-5',
      requester: 'Visa Office',
      dataShared: 'Passport number masked',
      timestamp: '2026-01-19 12:03',
    },
    {
      id: 'cr-6',
      requester: 'Road Traffic Dept.',
      dataShared: 'Driver license number masked',
      timestamp: '2026-01-16 14:55',
    },
    {
      id: 'cr-7',
      requester: 'Home Affairs',
      dataShared: 'Birth certificate registration number',
      timestamp: '2026-01-14 09:22',
    },
  ];

  const filteredTransactions = useMemo(() => {
    let items = transactions;
    if (filter === 'incoming') {
      items = items.filter(item => item.type === 'in');
    } else if (filter === 'outgoing') {
      items = items.filter(item => item.type === 'out');
    }
    if (dateFilter !== 'all') {
      const days = dateFilter === '7' ? 7 : 30;
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - days);
      items = items.filter(item => {
        const parsed = new Date(`${item.date}T00:00:00`);
        return parsed >= cutoff;
      });
    }
    return items;
  }, [dateFilter, filter, transactions]);

  const summary = useMemo(() => {
    const incoming = transactions.filter(item => item.type === 'in').length;
    const outgoing = transactions.filter(item => item.type === 'out').length;
    return { incoming, outgoing, total: transactions.length };
  }, [transactions]);

  const dateFilterLabel = dateFilter === 'all' ? 'All time' : dateFilter === '7' ? 'Last 7 days' : 'Last 30 days';

  const handleFilterByDate = () => {
    Alert.alert('Filter by Date', 'Choose a range', [
      { text: 'Last 7 days', onPress: () => setDateFilter('7') },
      { text: 'Last 30 days', onPress: () => setDateFilter('30') },
      { text: 'All time', onPress: () => setDateFilter('all') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleExport = async () => {
    try {
      await Share.share({
        title: t('export'),
        message: JSON.stringify({ transactions, consentReceipts }, null, 2),
      });
    } catch (error) {
      Alert.alert(t('export'), t('exportFailed'));
    }
  };

  const handleTransactionPress = (item) => {
    Alert.alert('Transaction Details', `${item.description}\n${item.counterparty}\n${item.date}`);
  };

  const handleReceiptPress = (receipt) => {
    Alert.alert(
      t('consentReceipts'),
      `${t('requestedBy')}: ${receipt.requester}\n${t('sharedData')}: ${receipt.dataShared}\n${t('receiptTimestamp')}: ${receipt.timestamp}`
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.transactionItem} onPress={() => handleTransactionPress(item)}>
      <View style={styles.transactionIconWrap}>
        <Icon
          name={item.type === 'in' ? 'arrow-bottom-left' : 'arrow-top-right'}
          size={22}
          color={item.type === 'in' ? theme.colors.secondary : theme.colors.accent}
        />
      </View>
      <View style={styles.transactionDetails}>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.counterparty}>{item.counterparty}</Text>
      </View>
      <View style={styles.transactionMeta}>
        <Text style={styles.status}>{item.status}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
      <Icon name="chevron-right" size={20} color={theme.colors.muted} />
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <Icon name="archive-outline" size={32} color={theme.colors.muted} />
      <Text style={styles.emptyTitle}>No activity yet</Text>
      <Text style={styles.emptyText}>Once you share credentials, they will show up here.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <FlatList
        data={filteredTransactions}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>{t('transactionHistory')}</Text>
            <View style={styles.summaryCard}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>{summary.total}</Text>
                <Text style={styles.summaryLabel}>Total</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>{summary.incoming}</Text>
                <Text style={styles.summaryLabel}>Incoming</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>{summary.outgoing}</Text>
                <Text style={styles.summaryLabel}>Outgoing</Text>
              </View>
            </View>
            <View style={styles.filterRow}>
              {['all', 'incoming', 'outgoing'].map(option => (
                <TouchableOpacity
                  key={option}
                  style={[styles.filterChip, filter === option && styles.filterChipActive]}
                  onPress={() => setFilter(option)}
                >
                  <Text style={[styles.filterChipText, filter === option && styles.filterChipTextActive]}>
                    {option === 'all' ? 'All' : option === 'incoming' ? 'Incoming' : 'Outgoing'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.filterButtons}>
              <TouchableOpacity style={styles.filterButton} onPress={handleFilterByDate}>
                <Icon name="calendar" size={20} color={theme.colors.accent} />
                <Text style={styles.filterButtonText}>Date: {dateFilterLabel}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.filterButton} onPress={handleExport}>
                <Icon name="export" size={20} color={theme.colors.accent} />
                <Text style={styles.filterButtonText}>{t('export')}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.receiptCard}>
              <View style={styles.receiptHeader}>
                <Text style={styles.receiptTitle}>{t('consentReceipts')}</Text>
                <Text style={styles.receiptSubtitle}>{t('consentReceiptsSubtitle')}</Text>
              </View>
              {consentReceipts.map(receipt => (
                <TouchableOpacity
                  key={receipt.id}
                  style={styles.receiptRow}
                  onPress={() => handleReceiptPress(receipt)}
                >
                  <View style={styles.receiptIcon}>
                    <Icon name="file-document-outline" size={18} color={theme.colors.accent} />
                  </View>
                  <View style={styles.receiptBody}>
                    <Text style={styles.receiptRequester}>{receipt.requester}</Text>
                    <Text style={styles.receiptMeta}>
                      {receipt.dataShared} - {receipt.timestamp}
                    </Text>
                  </View>
                  <Icon name="chevron-right" size={18} color={theme.colors.muted} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: theme.fontSizes.xlarge,
    padding: theme.spacing.medium,
    backgroundColor: theme.colors.surface,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  summaryCard: {
    margin: theme.spacing.medium,
    padding: theme.spacing.medium,
    borderRadius: theme.radii.medium,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryValue: {
    fontSize: theme.fontSizes.large,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  summaryLabel: {
    marginTop: 4,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSizes.small,
  },
  summaryDivider: {
    width: 1,
    height: 36,
    backgroundColor: theme.colors.border,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.medium,
    marginBottom: theme.spacing.small,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginHorizontal: 6,
    backgroundColor: theme.colors.surface,
  },
  filterChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  filterChipText: {
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
  },
  filterChipTextActive: {
    color: theme.colors.accent,
  },
  filterButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: theme.spacing.small,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  receiptCard: {
    margin: theme.spacing.medium,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.medium,
  },
  receiptHeader: {
    marginBottom: theme.spacing.small,
  },
  receiptTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
  },
  receiptSubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  receiptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.small,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  receiptIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  receiptBody: {
    flex: 1,
    marginLeft: theme.spacing.medium,
    marginRight: theme.spacing.small,
  },
  receiptRequester: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  receiptMeta: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterButtonText: {
    marginLeft: theme.spacing.small,
    color: theme.colors.accent,
    fontWeight: '600',
    fontFamily: theme.fonts.body,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.medium,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  transactionIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  transactionDetails: {
    flex: 1,
    marginLeft: theme.spacing.medium,
  },
  description: {
    fontSize: theme.fontSizes.medium,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
  },
  counterparty: {
    fontSize: theme.fontSizes.small,
    color: theme.colors.muted,
    marginTop: 2,
    fontFamily: theme.fonts.body,
  },
  transactionMeta: {
    alignItems: 'flex-end',
    marginRight: theme.spacing.small,
  },
  status: {
    fontSize: theme.fontSizes.small,
    color: theme.colors.secondary,
    fontFamily: theme.fonts.heading,
  },
  date: {
    fontSize: theme.fontSizes.small,
    color: theme.colors.muted,
    marginTop: 2,
    fontFamily: theme.fonts.body,
  },
  emptyState: {
    marginTop: theme.spacing.large,
    alignItems: 'center',
    paddingHorizontal: theme.spacing.large,
  },
  emptyTitle: {
    marginTop: theme.spacing.small,
    fontSize: theme.fontSizes.large,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  emptyText: {
    marginTop: 6,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: theme.spacing.large,
    flexGrow: 1,
  },
});

export default TransactionHistoryScreen;
