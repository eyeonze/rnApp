import React, {useState} from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';

const TAB_LIST = [
  { key: 'market', label: '시장' },
  { key: 'portfolio', label: '포트폴리오' },
  { key: 'stat', label: '통계' },
];

const MARKET_DATA = [
  { name: '삼성전자', price: 72000, diff: 500, diffPercent: 0.7 },
  { name: '카카오', price: 54000, diff: -300, diffPercent: -0.55 },
  { name: '네이버', price: 210000, diff: 1000, diffPercent: 0.48 },
  { name: '일신석재', price: 50, diff: -2500, diffPercent: -20.3 },
];

const App = () => {
  const [selectedTab, setSelectedTab] = useState('market');

  return (
    <View style={styles.container}>
      {/* Game Point Box */}
      <View style={styles.squareBox}>
        <Text style={styles.gamePoint}>Game Point</Text>
        <Text style={styles.pointFont}>10,000,000 GP</Text>
      </View>
      <View style={styles.tabRow}>
        {TAB_LIST.map(tab => (
          <TouchableOpacity
            activeOpacity={0.7}
            key={tab.key}
            style={[
              styles.tabButton,
              selectedTab === tab.key && styles.tabButtonActive,
            ]}
            onPress={() => setSelectedTab(tab.key)}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === tab.key && styles.tabTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {/* 아래 박스: 시장 탭일 때 표 표시 */}
      {selectedTab === 'market' && (
        <View style={styles.tableBox}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableCell, styles.headerCell, {flex: 1}]}>종목명</Text>
            <Text style={[styles.tableCell, styles.headerCell]}>현재가</Text>
            <Text style={[styles.tableCell, styles.headerCell]}>전일대비</Text>
            <Text style={[styles.tableCell, styles.headerCell]}>등락률</Text>
          </View>
          <ScrollView>
            {MARKET_DATA.map((item, idx) => (
              <TouchableOpacity>
              <View key={item.name} style={[styles.tableRow, idx % 2 === 1 && {backgroundColor: '#f7f7f7'}]}>
                <Text style={[styles.tableCell, {flex: 1}]}>{item.name}</Text>
                <Text style={styles.tableCell}>{item.price.toLocaleString()}</Text>
                <Text style={[styles.tableCell, {color: item.diff >= 0 ? '#d32f2f' : '#1976d2'}]}>
                  {item.diff >= 0 ? '+' : ''}{item.diff.toLocaleString()}
                </Text>
                <Text style={[styles.tableCell, {color: item.diffPercent >= 0 ? '#d32f2f' : '#1976d2'}]}>
                  {item.diffPercent >= 0 ? '+' : ''}{item.diffPercent}%
                </Text>
              </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <TouchableOpacity activeOpacity={0.7} style={styles.detailView} onPress={() => {}}>
            <Text style={styles.detailVeiwFont}>더보기</Text>
          </TouchableOpacity>
        </View>
      )}
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // 배경 흰색
  },
  squareBox: {
    width: "90%",
    height: "10%",
    backgroundColor: '#ebe9e9ff',
    justifyContent: 'center',
    borderRadius: 16,
    marginTop: 70,
    alignSelf: 'center',
    marginBottom: 20,
  },
  centerBox: {
    flex: 1,
    justifyContent: 'center', // 세로 중앙
    alignItems: 'center',     // 가로 중앙
  },
  gamePoint: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#9f9f9fff',
    textAlign: 'left',
    marginLeft: 20,
  },
  pointFont: {
    fontSize: 28,
    color: '#000000ff',
    marginTop: 8,
    textAlign: 'left',
    marginLeft: 20,
    fontWeight: 'bold',
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
    marginHorizontal: 10,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    
  },
  tabButtonActive: {
    color: '#222',
    borderBottomWidth: 2,
    borderBottomColor: '#222',
  },
  tabText: {
    fontSize: 18,
    color: '#888',
    fontWeight: 'bold',
  },
  tabTextActive: {
    color: '#222',
  },
  tableBox: {
    width: '92%',
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 2,
    elevation: 2,
    marginBottom: 20,
    maxHeight: 260,
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 6,
    marginBottom: 4,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center',
  },
  tableCell: {
    flex: 1,
    fontSize: 16,
    textAlign: 'center',
  },
  headerCell: {
    fontWeight: 'bold',
    color: '#222',
    fontSize: 16,
  },
  detailView: {
    backgroundColor: '#000000ff',
    borderRadius: 8,
    paddingVertical: 10,
    marginTop: 20,
    marginBottom: 10,
    height: 45,
    justifyContent: 'center',
  },
  detailVeiwFont: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18
  },
});

export default App;
