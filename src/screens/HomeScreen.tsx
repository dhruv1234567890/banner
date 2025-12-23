import React, {useState, useRef} from 'react'; // Added useRef

import {
  FlatList,
  Modal,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';

import { 
  LevelPlayBannerAdView, 
  LevelPlayAdSize, 
  LevelPlayBannerAdViewMethods 
} from 'ironsource-mediation';

// 1. CLI Imports

import LinearGradient from 'react-native-linear-gradient';

import Ionicons from 'react-native-vector-icons/Ionicons';

import {useNavigation} from '@react-navigation/native';

import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';

// 2. Local Component Import

// import FormInput from "../components/FormInput";

// Type Definition (Moved outside component for cleaner code)

type EmployeeType = {
  id: string;

  firstName: string;

  lastName: string;

  email: string;

  phone: string;

  role: string;

  status: string;

  dateJoined: string;

  resello: string;
};

// --------------------------------------------------

// EMPLOYEE CARD COMPONENT

// --------------------------------------------------

const EmployeeCard = ({
  item,
  onPress,
}: {
  item: EmployeeType;
  onPress: (item: EmployeeType) => void;
}) => {
  const initials = `${item.firstName[0]}${item.lastName[0]}`;

  return (
    <TouchableOpacity onPress={() => onPress(item)} activeOpacity={0.9}>
      <View style={styles.card}>
        <View style={styles.leftRow}>
          <LinearGradient
            colors={['#6a5af9', '#a46bff']}
            style={styles.avatarBox}>
            <Text style={styles.avatarText}>{initials}</Text>
          </LinearGradient>

          <View style={{marginLeft: 12}}>
            <Text style={styles.empName}>
              {item.firstName} {item.lastName}
            </Text>

            <Text style={styles.empPhone}>{item.phone}</Text>

            <Text style={styles.empPhone}>{item.resello}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// --------------------------------------------------

// MAIN HOME SCREEN (Formerly ManagementPage)

// --------------------------------------------------

export default function HomeScreen() {
  const [search, setSearch] = useState('');

  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeType | null>(
    null,
  );

  const [showModal, setShowModal] = useState(false);

  // 3. Navigation Hook

  const navigation = useNavigation<any>();

    // BANNER REF & CONFIG
  const bannerRef = useRef<LevelPlayBannerAdViewMethods>(null);
  const BANNER_ID = Platform.OS === 'android' ? 'bgm261jjnmwlrgur' : 'YOUR_IOS_BANNER_ID';


  const openDetails = (item: EmployeeType) => {
    setSelectedEmployee(item);

    setShowModal(true);
  };

  const closeDetails = () => {
    setShowModal(false);

    setSelectedEmployee(null);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar backgroundColor="#f4f6fb" barStyle="dark-content" />

        {/* HEADER */}

        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Management</Text>

          {/* 4. Logout Navigation */}

          <TouchableOpacity onPress={() => navigation.replace('Login')}>
            <Ionicons name="log-out-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>


        {/* BUTTON TO DETAILS PAGE */}

        <TouchableOpacity
          style={styles.detailButton}
          onPress={() => navigation.navigate('Detailes')}>
          <Text style={styles.detailButtonText}>Open Details Page</Text>
        </TouchableOpacity>

                {/* 
            BANNER AD IMPLEMENTATION
            Placed inside a View to control positioning 
        */}
        <View style={styles.bannerWrapper}>
          <LevelPlayBannerAdView
            ref={bannerRef}
            adUnitId={BANNER_ID}
            adSize={LevelPlayAdSize.BANNER}
            placementName="2048 Android Banner"
            onLayout={() => bannerRef.current?.loadAd()}
            style={{
               width: LevelPlayAdSize.BANNER.width, 
               height: LevelPlayAdSize.BANNER.height 
            }}
          />
        </View>

        {/* ADD BUTTON */}

        <TouchableOpacity
          style={styles.addButtonBottom}
          onPress={() => navigation.navigate('AddEmployee')}>
          <Ionicons name="add" size={22} color="#fff" />

          <Text style={styles.addButtonText}>Add Employee</Text>
        </TouchableOpacity>

        {/* EMPLOYEE DETAILS MODAL */}

        <Modal visible={showModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Employee Details</Text>

                <TouchableOpacity onPress={closeDetails}>
                  <Ionicons name="close" size={22} color="#555" />
                </TouchableOpacity>
              </View>

              {selectedEmployee && (
                <View style={{marginTop: 10}}>
                  <Text style={styles.modalLabel}>Full Name</Text>

                  <Text style={styles.modalValue}>
                    {selectedEmployee.firstName} {selectedEmployee.lastName}
                  </Text>

                  <Text style={styles.modalLabel}>Email</Text>

                  <Text style={styles.modalValue}>
                    {selectedEmployee.email}
                  </Text>

                  <Text style={styles.modalLabel}>Mobile</Text>

                  <Text style={styles.modalValue}>
                    {selectedEmployee.phone}
                  </Text>

                  <Text style={styles.modalLabel}>Resello</Text>

                  <Text style={styles.modalValue}>
                    {selectedEmployee.resello}
                  </Text>

                  <Text style={styles.modalLabel}>Date Joined</Text>

                  <Text style={styles.modalValue}>
                    {selectedEmployee.dateJoined}
                  </Text>

                  {/* MODAL ACTION BUTTONS */}

                  <View
                    style={{
                      flexDirection: 'row',

                      justifyContent: 'space-between',

                      marginTop: 22,
                    }}>
                    <TouchableOpacity
                      style={styles.editBtn}
                      onPress={() => {
                        closeDetails(); // Close modal before navigating

                        navigation.navigate('UpdateEmployee', {
                          employee: selectedEmployee,
                        });
                      }}>
                      <Ionicons
                        name="create-outline"
                        size={18}
                        color="#6a5af9"
                      />

                      <Text style={styles.editText}>Edit</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.deleteBtn}>
                      <Ionicons name="trash-outline" size={18} color="#fff" />

                      <Text style={styles.deleteText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// --------------------------------------------------

// STYLES

// --------------------------------------------------

const styles = StyleSheet.create({
  safe: {
    flex: 1,

    backgroundColor: '#f4f6fb',

    paddingHorizontal: 16,
  },

  // HEADER

  headerRow: {
    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    marginTop: 10, // Adjusted for SafeAreaView

    marginBottom: 10,
  },

  headerTitle: {
    fontSize: 18,

    fontWeight: '700',

    flex: 1,

    textAlign: 'center',

    marginLeft: 24, // Offset the icon width to center visually

    color: '#333',
  },

  addButton: {
    flexDirection: 'row',

    alignItems: 'center',

    backgroundColor: '#7B4DFF',

    paddingHorizontal: 10,

    paddingVertical: 8,

    borderRadius: 40,
  },

  addButtonText: {
    color: '#fff',

    fontSize: 14,

    fontWeight: '600',

    marginLeft: 6,
  },

  // DETAILS BUTTON

  detailButton: {
    marginTop: 10,

    alignSelf: 'center',

    backgroundColor: '#6a5af9',

    paddingVertical: 10,

    paddingHorizontal: 18,

    borderRadius: 10,
  },

  detailButtonText: {
    color: '#fff',

    fontWeight: '700',
  },

  // CARD

  card: {
    backgroundColor: '#fff',

    padding: 16,

    borderRadius: 16,

    marginTop: 12,

    elevation: 2, // Slightly higher elevation for Android

    shadowColor: '#000', // Shadow for iOS

    shadowOpacity: 0.1,

    shadowOffset: {width: 0, height: 2},

    shadowRadius: 4,
  },

  leftRow: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  avatarBox: {
    width: 48,

    height: 48,

    borderRadius: 12,

    justifyContent: 'center',

    alignItems: 'center',
  },

  avatarText: {
    color: '#fff',

    fontSize: 18,

    fontWeight: '700',
  },

  empName: {
    fontSize: 17,

    fontWeight: '700',

    color: '#000',
  },

  empPhone: {
    fontSize: 14,

    color: '#666',

    marginTop: 2,
  },

  editBtn: {
    flexDirection: 'row',

    backgroundColor: '#efe8ff',

    paddingVertical: 10,

    paddingHorizontal: 18,

    borderRadius: 12,

    alignItems: 'center',
  },

  editText: {marginLeft: 6, color: '#6a5af9', fontWeight: '700'},

  deleteBtn: {
    flexDirection: 'row',

    backgroundColor: '#ff3b3b',

    paddingVertical: 10,

    paddingHorizontal: 18,

    borderRadius: 12,

    alignItems: 'center',
  },

  deleteText: {marginLeft: 6, color: '#fff', fontWeight: '700'},

  // MODAL

  modalOverlay: {
    flex: 1,

    backgroundColor: 'rgba(0,0,0,0.6)',

    justifyContent: 'center',

    alignItems: 'center',
  },

  modalBox: {
    width: '85%',

    backgroundColor: '#fff',

    padding: 24,

    borderRadius: 20,

    elevation: 5,
  },

  modalHeader: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',
  },

  modalTitle: {
    fontSize: 18,

    fontWeight: '700',

    color: '#333',
  },

  modalLabel: {
    fontSize: 12,

    marginTop: 14,

    color: '#777',

    fontWeight: '500',
  },

  modalValue: {
    fontSize: 15,

    fontWeight: '600',

    color: '#222',

    marginTop: 2,
  },

  addButtonBottom: {
    position: 'absolute',

    bottom: 30,

    right: 20,

    flexDirection: 'row',

    backgroundColor: '#7B4DFF',

    paddingHorizontal: 20,

    paddingVertical: 14,

    borderRadius: 40,

    alignItems: 'center',

    elevation: 4,

    shadowColor: '#7B4DFF',

    shadowOpacity: 0.3,

    shadowOffset: {width: 0, height: 4},
  },
    // ADD THIS STYLE for Banner positioning
  bannerWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    width: '100%',
    backgroundColor: 'transparent',
  },
});