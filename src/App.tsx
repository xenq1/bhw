import { useState, useEffect, useCallback, useMemo } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './components/ui/sheet';
import { 
  Activity, 
  Users, 
  Heart, 
  Baby, 
  FileText, 
  Menu,
  Home,
  UserCheck,
  ClipboardList,
  Building2
} from 'lucide-react';
import { LoginForm } from './components/LoginForm';
import { Dashboard } from './components/Dashboard';
import { ChildrenList } from './components/ChildrenList';
import { ChildProfile } from './components/ChildProfile';
import { EditChildForm } from './components/EditChildForm';
import { EditHouseholdForm } from './components/EditHouseholdForm';
import { EditMotherForm } from './components/EditMotherForm';

import { MaternalHealth } from './components/MaternalHealth';
import { CommunityHealth } from './components/CommunityHealth';
import { Reports } from './components/Reports';
import { HouseholdRegistry } from './components/HouseholdRegistry';
import { ChatWidget } from './components/ChatWidget';

// Supabase imports
import { supabase } from './utils/supabase/client';
import * as api from './utils/supabase/api';
import { toast } from 'sonner';

export interface User {
  id: string;
  username: string;
  name: string;
  role: 'bhw' | 'admin';
  barangay: string;
}

export interface StoredAccount {
  id: string;
  username: string;
  password: string;
  email: string;
  fullName: string;
  barangay: string;
  role: 'bhw' | 'admin';
  createdDate: string;
}

export interface Household {
  id: string;
  householdId: string;
  address: string;
  familyHead: string;
  contactInfo: string;
  registrationDate: string;
  members: HouseholdMember[];
}

export interface HouseholdMember {
  id: string;
  firstName: string;
  lastName: string;
  relationship: string;
  dateOfBirth: string;
  gender: 'male' | 'female';
  isChild: boolean;
  isMother: boolean;
}

export interface Child {
  id: string;
  householdId?: string;
  familySerialNumber?: string;
  firstName: string;
  lastName: string;
  middleInitial?: string;
  dateOfBirth: string;
  gender: 'male' | 'female';
  motherFirstName: string;
  motherLastName: string;
  motherMiddleInitial?: string;
  address: string;
  registrationDate: string;
  seStatus: 'NHTS' | 'Non-NHTS';
  cpab: boolean; // Child Protected at Birth
  tt2Td2Given: boolean; // TT2/Td2 given to mother a month prior to delivery for first-time mothers
  tt3Td3ToTt5Td5Given: boolean; // TT3/Td3 to TT5/Td5 given to mother anytime prior to delivery
  // Birth and Mother Information
  birthWeight?: number; // Birth Weight (kg)
  birthPlace?: string; // Birth Place
  attendedBy?: string; // Attended By
  guardianName?: string; // Guardian Name
  guardianPhone?: string; // Guardian Phone
  // Newborn (0-28 days old) tracking
  lengthAtBirth?: number; // Length at Birth (cm)
  weightAtBirth?: number; // Weight at Birth (kg)
  birthWeightStatus?: 'L' | 'N' | 'U'; // L: low: <2,500 grams, N: normal: ≥2,500 grams, U: unknown
  breastfeedingInitiatedDate?: string; // Initiated breast feeding immediately after lasting for 90 minutes (date)
  bcgImmunizationDate?: string; // BCG immunization date
  hepaBbdImmunizationDate?: string; // Hepa B-BD immunization date
  // 1-3 months old tracking
  // Nutritional Status Assessment
  nutritionalAgeInMonths?: number;
  nutritionalLength?: number; // Length (cm)
  nutritionalLengthDate?: string; // Date taken
  nutritionalWeight?: number; // Weight (kg)
  nutritionalWeightDate?: string; // Date taken
  nutritionalStatus?: 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N'; // S=stunted, W-MAM=wasted-MAM, W-SAM=wasted-SAM, O=obese/overweight, N=normal
  // Low birth weight given iron
  lowBirthWeightIron1Month?: string; // Date iron given at 1 month
  lowBirthWeightIron2Months?: string; // Date iron given at 2 months
  lowBirthWeightIron3Months?: string; // Date iron given at 3 months

  // DPT-HiB-HepB immunizations
  dptHibHepB1stDose?: string; // 1 1/2 months
  dptHibHepB2ndDose?: string; // 2 1/2 months
  dptHibHepB3rdDose?: string; // 3 1/2 months
  // OPV immunizations
  opv1stDose?: string; // 1 1/2 months
  opv2ndDose?: string; // 2 1/2 months
  opv3rdDose?: string; // 3 1/2 months
  // PCV immunizations
  pcv1stDose?: string; // 1 1/2 months
  pcv2ndDose?: string; // 2 1/2 months
  pcv3rdDose?: string; // 3 1/2 months
  // IPV immunization
  ipv3rdDose?: string; // 3 1/2 months
  // Exclusive Breastfeeding tracking
  ebf1_5MonthsStatus?: 'Y' | 'N'; // Y=still EBF, N=no longer EBF
  ebf1_5MonthsDate?: string; // Assessment date at 1 1/2 months
  ebf2_5MonthsStatus?: 'Y' | 'N';
  ebf2_5MonthsDate?: string; // Assessment date at 2 1/2 months
  ebf3_5MonthsStatus?: 'Y' | 'N';
  ebf3_5MonthsDate?: string; // Assessment date at 3 1/2 months
  ebf4_5MonthsStatus?: 'Y' | 'N';
  ebf4_5MonthsDate?: string; // Assessment date at 4-5 months
  
  // 6-11 months old tracking
  // Nutritional Status Assessment (6-11 months)
  nutritional6_11AgeInMonths?: number;
  nutritional6_11Length?: number; // Length (cm)
  nutritional6_11LengthDate?: string; // Date taken
  nutritional6_11Weight?: number; // Weight (kg)
  nutritional6_11WeightDate?: string; // Date taken
  nutritional6_11Status?: 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N'; // S=stunted, W-MAM=wasted-MAM, W-SAM=wasted-SAM, O=obese/overweight, N=normal
  // Exclusively Breastfed up to 6 months
  ebfUpTo6Months?: 'Y' | 'N';
  ebfUpTo6MonthsDate?: string; // Date assessed
  // Introduction of Complementary Feeding at 6 months old
  complementaryFeedingIntroduced?: 'Y' | 'N';
  complementaryFeedingType?: '1' | '2'; // 1=With continuous breastfeeding, 2=no longer breastfeeding or never breastfed
  // Vitamin A (date given)
  vitaminADate?: string;
  // MNP (date when 90 sachets given)
  mnpDate?: string;
  // MMR Dose 1 at 9th month (date given)
  mmrDose1Date?: string;
  
  // 12 months old tracking
  // Nutritional Status Assessment (12 months)
  nutritional12AgeInMonths?: number;
  nutritional12Length?: number; // Length (cm)
  nutritional12LengthDate?: string; // Date taken
  nutritional12Weight?: number; // Weight (kg)
  nutritional12WeightDate?: string; // Date taken
  nutritional12Status?: 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N'; // S=stunted, W-MAM=wasted-MAM, W-SAM=wasted-SAM, O=obese/overweight, N=normal
  // MMR Dose 2 at 12th month (date given)
  mmrDose2Date?: string;
  // FIC (date given)
  ficDate?: string;
  
  // 12-23 months old tracking
  // CIC (date)
  cicDate?: string;
  // Nutritional Status (S=stunted, W-MAM=wasted-MAM, W-SAM=wasted-SAM, O=obese/overweight, N=normal)
  nutritional12_23Status?: 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N';
  // Nutrition Services Micronutrient Supplementation
  // MNP (date when 180 sachets given)
  mnp180SachetsDate?: string;
  // Vitamin A (Date Given) - 1st dose
  vitaminA12_23_1stDose?: string;
  // Vitamin A (Date Given) - 2nd dose
  vitaminA12_23_2ndDose?: string;
  // Deworming Services
  // 1st dose (date given)
  deworming12_23_1stDose?: string;
  // 2nd dose (date given)
  deworming12_23_2ndDose?: string;
  // Child Given 2 doses of deworming drug (✓ check)
  deworming12_23_Complete?: boolean;
  
  // 24-35 months old tracking
  // CIC (date)
  cic24_35Date?: string;
  // Nutritional Status (S=stunted, W-MAM=wasted-MAM, W-SAM=wasted-SAM, O=obese/overweight, N=normal)
  nutritional24_35Status?: 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N';
  // Nutrition Services Micronutrient Supplementation
  // MNP (date when 180 sachets given)
  mnp24_35_180SachetsDate?: string;
  // Vitamin A (Date Given) - 1st dose
  vitaminA24_35_1stDose?: string;
  // Vitamin A (Date Given) - 2nd dose
  vitaminA24_35_2ndDose?: string;
  // Deworming Services
  // 1st dose (date given)
  deworming24_35_1stDose?: string;
  // 2nd dose (date given)
  deworming24_35_2ndDose?: string;
  // Child Given 2 doses of deworming drug (✓ check)
  deworming24_35_Complete?: boolean;
  
  // 36-47 months old tracking
  // CIC (date)
  cic36_47Date?: string;
  // Nutritional Status (S=stunted, W-MAM=wasted-MAM, W-SAM=wasted-SAM, O=obese/overweight, N=normal)
  nutritional36_47Status?: 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N';
  // Nutrition Services Micronutrient Supplementation
  // MNP (date when 180 sachets given)
  mnp36_47_180SachetsDate?: string;
  // Vitamin A (Date Given) - 1st dose
  vitaminA36_47_1stDose?: string;
  // Vitamin A (Date Given) - 2nd dose
  vitaminA36_47_2ndDose?: string;
  // Deworming Services
  // 1st dose (date given)
  deworming36_47_1stDose?: string;
  // 2nd dose (date given)
  deworming36_47_2ndDose?: string;
  // Child Given 2 doses of deworming drug (✓ check)
  deworming36_47_Complete?: boolean;
  
  // 48-59 months old tracking
  // CIC (date)
  cic48_59Date?: string;
  // Nutritional Status (S=stunted, W-MAM=wasted-MAM, W-SAM=wasted-SAM, O=obese/overweight, N=normal)
  nutritional48_59Status?: 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N';
  // Nutrition Services Micronutrient Supplementation
  // MNP (date when 180 sachets given)
  mnp48_59_180SachetsDate?: string;
  // Vitamin A (Date Given) - 1st dose
  vitaminA48_59_1stDose?: string;
  // Vitamin A (Date Given) - 2nd dose
  vitaminA48_59_2ndDose?: string;
  // Deworming Services
  // 1st dose (date given)
  deworming48_59_1stDose?: string;
  // 2nd dose (date given)
  deworming48_59_2ndDose?: string;
  // Child Given 2 doses of deworming drug (✓ check)
  deworming48_59_Complete?: boolean;
  
  healthRecords: HealthRecord[];
  immunizations: ImmunizationRecord[];
  nutritionRecords: NutritionRecord[];
  notes: Note[];
}

export interface HealthRecord {
  id: string;
  date: string;
  type: 'checkup' | 'vaccination' | 'illness' | 'growth';
  title: string;
  description: string;
  measurements?: {
    weight?: number;
    height?: number;
    temperature?: number;
    muac?: number;
  };
  notes?: string;
  provider: string;
}

export interface ImmunizationRecord {
  id: string;
  date: string;
  vaccine: string;
  ageGroup: 'newborn' | '1-3months' | '6-11months' | '12months' | '24-59months';
  provider: string;
  remarks?: string;
}

export interface NutritionRecord {
  id: string;
  date: string;
  weight: number;
  height: number;
  muac?: number;
  breastfeeding: 'exclusive' | 'mixed' | 'none';
  vitaminA: boolean;
  deworming: boolean;
  mnp: boolean;
  nutritionalStatus: 'normal' | 'underweight' | 'stunted' | 'wasted' | 'overweight';
  provider: string;
}

export interface Mother {
  id: string;
  householdId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  address: string;
  phone: string;
  emergencyContact: string;
  lmp?: string;
  edc?: string;
  pregnancyNumber: number;
  riskFactors: string[];
  pregnancyRecords: PregnancyRecord[];
  registrationDate: string;
  notes: Note[];
}

export interface PregnancyRecord {
  id: string;
  date: string;
  type: 'prenatal' | 'delivery' | 'postnatal';
  gestationalWeek?: number;
  bloodPressure?: string;
  weight?: number;
  ttShots?: number;
  ironFolicAcid?: boolean;
  birthOutcome?: {
    birthWeight: number;
    deliveryPlace: string;
    attendedBy: string;
    complications?: string;
  };
  breastfeeding?: boolean;
  notes?: string;
  provider: string;
}

export interface CommunityProgram {
  id: string;
  name: string;
  type: 'immunization' | 'nutrition' | 'health_education' | 'disease_prevention';
  date: string;
  location: string;
  participants: number;
  description: string;
  status: 'planned' | 'ongoing' | 'completed';
}

export interface Note {
  id: string;
  date: string;
  content: string;
  provider: string;
}

export interface Activity {
  id: string;
  timestamp: string;
  action: 'add' | 'edit' | 'delete';
  entityType: 'child' | 'household' | 'mother' | 'program';
  entityName: string;
  description: string;
}

// Mock data for different barangays
const mockUser: User = {
  id: '1',
  username: 'bhw001',
  name: 'Maria Cruz',
  role: 'bhw',
  barangay: 'San Miguel'
};

// Mock data for San Miguel barangay
const mockHouseholdsSanMiguel: Household[] = [
  {
    id: '1',
    householdId: 'HH-001',
    address: 'Purok 1, Barangay San Miguel',
    familyHead: 'Rosa Santos',
    contactInfo: '+63 912 345 6789',
    registrationDate: '2023-01-15',
    members: [
      {
        id: '1',
        firstName: 'Rosa',
        lastName: 'Santos',
        relationship: 'Head',
        dateOfBirth: '1985-06-12',
        gender: 'female',
        isChild: false,
        isMother: true
      },
      {
        id: '2',
        firstName: 'Maria',
        lastName: 'Santos',
        relationship: 'Daughter',
        dateOfBirth: '2020-03-15',
        gender: 'female',
        isChild: true,
        isMother: false
      },
      {
        id: '3',
        firstName: 'Juan',
        lastName: 'Santos',
        relationship: 'Son',
        dateOfBirth: '2018-07-22',
        gender: 'male',
        isChild: true,
        isMother: false
      }
    ]
  },
  {
    id: '2',
    householdId: 'HH-002',
    address: 'Purok 2, Barangay San Miguel',
    familyHead: 'Carmen Reyes',
    contactInfo: '+63 915 555 0123',
    registrationDate: '2023-02-20',
    members: [
      {
        id: '4',
        firstName: 'Carmen',
        lastName: 'Reyes',
        relationship: 'Head',
        dateOfBirth: '1988-11-08',
        gender: 'female',
        isChild: false,
        isMother: true
      },
      {
        id: '5',
        firstName: 'Ana',
        lastName: 'Reyes',
        relationship: 'Daughter',
        dateOfBirth: '2021-11-08',
        gender: 'female',
        isChild: true,
        isMother: false
      }
    ]
  }
];

const mockChildrenSanMiguel: Child[] = [
  {
    id: '1',
    householdId: '1',
    familySerialNumber: 'HH-001-001',
    firstName: 'Maria',
    lastName: 'Santos',
    middleInitial: 'R',
    dateOfBirth: '2020-03-15',
    gender: 'female',
    motherFirstName: 'Rosa',
    motherLastName: 'Santos',
    motherMiddleInitial: 'M',
    address: 'Purok 1, Barangay San Miguel',
    birthWeight: 3.2,
    birthPlace: 'Barangay Health Center',
    attendedBy: 'Midwife Santos',
    guardianName: 'Rosa Santos',
    guardianPhone: '+63 912 345 6789',
    registrationDate: '2023-01-15',
    seStatus: 'NHTS',
    cpab: true,
    tt2Td2Given: true,
    tt3Td3ToTt5Td5Given: true,
    // Newborn tracking data
    lengthAtBirth: 50,
    weightAtBirth: 3.2,
    birthWeightStatus: 'N',
    breastfeedingInitiatedDate: '2020-03-15',
    bcgImmunizationDate: '2020-03-16',
    hepaBbdImmunizationDate: '2020-03-15',
    vitaminADate: '2020-09-15',
    mnpDate: '2020-09-15',
    mmrDose1Date: '2020-12-15',
    healthRecords: [],
    immunizations: [
      {
        id: '1',
        date: '2020-03-16',
        vaccine: 'BCG',
        ageGroup: 'newborn',
        provider: 'BHW Cruz'
      }
    ],
    nutritionRecords: [
      {
        id: '1',
        date: '2024-01-15',
        weight: 15.2,
        height: 95,
        muac: 14,
        breastfeeding: 'none',
        vitaminA: true,
        deworming: true,
        mnp: false,
        nutritionalStatus: 'normal',
        provider: 'BHW Cruz'
      }
    ],
    notes: []
  },
  {
    id: '2',
    householdId: '1',
    familySerialNumber: 'HH-001-002',
    firstName: 'Juan',
    lastName: 'Santos',
    middleInitial: 'R',
    dateOfBirth: '2018-07-22',
    gender: 'male',
    motherFirstName: 'Rosa',
    motherLastName: 'Santos',
    motherMiddleInitial: 'M',
    address: 'Purok 1, Barangay San Miguel',
    birthWeight: 3.5,
    birthPlace: 'Private Hospital',
    attendedBy: 'Dr. Reyes',
    guardianName: 'Rosa Santos',
    guardianPhone: '+63 912 345 6789',
    registrationDate: '2023-01-15',
    seStatus: 'NHTS',
    cpab: true,
    tt2Td2Given: false,
    tt3Td3ToTt5Td5Given: true,
    // Newborn tracking data
    lengthAtBirth: 52,
    weightAtBirth: 3.5,
    birthWeightStatus: 'N',
    breastfeedingInitiatedDate: '2018-07-22',
    bcgImmunizationDate: '2018-07-23',
    hepaBbdImmunizationDate: '2018-07-22',
    vitaminADate: '2019-01-22',
    mnpDate: '2019-01-22',
    mmrDose1Date: '2019-04-22',
    healthRecords: [],
    immunizations: [
      {
        id: '2',
        date: '2018-07-23',
        vaccine: 'BCG',
        ageGroup: 'newborn',
        provider: 'BHW Cruz'
      }
    ],
    nutritionRecords: [
      {
        id: '2',
        date: '2024-01-15',
        weight: 22.1,
        height: 110,
        muac: 16,
        breastfeeding: 'none',
        vitaminA: true,
        deworming: true,
        mnp: false,
        nutritionalStatus: 'normal',
        provider: 'BHW Cruz'
      }
    ],
    notes: []
  },
  {
    id: '3',
    householdId: '2',
    familySerialNumber: 'HH-002-001',
    firstName: 'Ana',
    lastName: 'Reyes',
    middleInitial: 'L',
    dateOfBirth: '2021-11-08',
    gender: 'female',
    motherFirstName: 'Carmen',
    motherLastName: 'Reyes',
    motherMiddleInitial: 'B',
    address: 'Purok 2, Barangay San Miguel',
    birthWeight: 2.8,
    birthPlace: 'Home',
    attendedBy: 'Traditional Birth Attendant',
    guardianName: 'Carmen Reyes',
    guardianPhone: '+63 915 555 0123',
    registrationDate: '2023-02-20',
    seStatus: 'Non-NHTS',
    cpab: false,
    tt2Td2Given: true,
    tt3Td3ToTt5Td5Given: false,
    // Newborn tracking data
    lengthAtBirth: 48,
    weightAtBirth: 2.8,
    birthWeightStatus: 'N',
    breastfeedingInitiatedDate: '2021-11-08',
    bcgImmunizationDate: '2021-11-09',
    hepaBbdImmunizationDate: '2021-11-08',
    vitaminADate: '2022-05-08',
    mnpDate: '2022-05-08',
    mmrDose1Date: '2022-08-08',
    healthRecords: [],
    immunizations: [
      {
        id: '3',
        date: '2021-11-09',
        vaccine: 'BCG',
        ageGroup: 'newborn',
        provider: 'BHW Cruz'
      }
    ],
    nutritionRecords: [
      {
        id: '3',
        date: '2024-01-15',
        weight: 12.5,
        height: 85,
        muac: 13,
        breastfeeding: 'mixed',
        vitaminA: true,
        deworming: false,
        mnp: true,
        nutritionalStatus: 'normal',
        provider: 'BHW Cruz'
      }
    ],
    notes: []
  }
];

const mockMothersSanMiguel: Mother[] = [
  {
    id: '1',
    householdId: '1',
    firstName: 'Carmen',
    lastName: 'Garcia',
    dateOfBirth: '1990-05-12',
    address: 'Purok 3, Barangay San Miguel',
    phone: '+63 918 234 5678',
    emergencyContact: '+63 919 345 6789',
    lmp: '2023-10-15',
    edc: '2024-07-22',
    pregnancyNumber: 2,
    riskFactors: ['Previous C-section'],
    registrationDate: '2024-01-10',
    pregnancyRecords: [
      {
        id: '1',
        date: '2024-02-15',
        type: 'prenatal',
        gestationalWeek: 20,
        bloodPressure: '120/80',
        weight: 65,
        ttShots: 2,
        ironFolicAcid: true,
        notes: 'Normal pregnancy progression',
        provider: 'BHW Cruz'
      }
    ],
    notes: []
  }
];

const mockProgramsSanMiguel: CommunityProgram[] = [
  {
    id: '1',
    name: 'Monthly Immunization Drive',
    type: 'immunization',
    date: '2024-03-15',
    location: 'Barangay Health Center',
    participants: 45,
    description: 'Routine immunization for children 0-5 years old',
    status: 'completed'
  }
];

// Mock data for other barangays (initially empty - users will add their own data)
// This demonstrates the barangay separation concept

type ViewType = 'login' | 'dashboard' | 'maternal' | 'children' | 'community' | 'reports' | 'households' | 'child-profile' | 'edit-child' | 'edit-household' | 'edit-mother';

// Local storage utilities
const STORAGE_KEY = 'bhw_portal_accounts';

const loadAccountsFromStorage = (): StoredAccount[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading accounts from localStorage:', error);
    return [];
  }
};

const saveAccountsToStorage = (accounts: StoredAccount[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  } catch (error) {
    console.error('Error saving accounts to localStorage:', error);
  }
};

// Barangay-specific data storage utilities
const getBarangayStorageKey = (barangay: string, dataType: string) => {
  return `bhw_portal_${dataType}_${barangay.toLowerCase().replace(/\s+/g, '_')}`;
};

const loadBarangayData = <T extends any>(barangay: string, dataType: string, defaultData: T[]): T[] => {
  try {
    const key = getBarangayStorageKey(barangay, dataType);
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultData;
  } catch (error) {
    console.error(`Error loading ${dataType} data for ${barangay}:`, error);
    return defaultData;
  }
};

const saveBarangayData = <T extends any>(barangay: string, dataType: string, data: T[]) => {
  try {
    const key = getBarangayStorageKey(barangay, dataType);
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${dataType} data for ${barangay}:`, error);
  }
};

// Ensure all records have unique IDs
const ensureIdsExist = <T extends { id?: string | number }>(records: T[]): (T & { id: string })[] => {
  return records.map((record, index) => ({
    ...record,
    id: record.id || `${record.constructor.name}-${Date.now()}-${index}`
  })) as (T & { id: string })[];
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('login');
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [selectedHouseholdId, setSelectedHouseholdId] = useState<string | null>(null);
  const [selectedMotherId, setSelectedMotherId] = useState<string | null>(null);
  const [households, setHouseholds] = useState<Household[]>([]);
  const [children, setChildren] = useState<Child[]>([]);
  const [mothers, setMothers] = useState<Mother[]>([]);
  const [programs, setPrograms] = useState<CommunityProgram[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Log activity function
  const logActivity = useCallback((action: 'add' | 'edit' | 'delete', entityType: 'child' | 'household' | 'mother' | 'program', entityName: string, description?: string) => {
    const activity: Activity = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      action,
      entityType,
      entityName,
      description: description || `${action.charAt(0).toUpperCase() + action.slice(1)} ${entityType}`
    };
    
    setActivities(prev => [activity, ...prev].slice(0, 50)); // Keep last 50 activities
  }, []);

  // Load barangay-specific data
  const loadBarangaySpecificData = useCallback((barangay: string) => {
    const defaultData = getDefaultDataForBarangay(barangay);
    
    const loadedHouseholds = ensureIdsExist(loadBarangayData(barangay, 'households', defaultData.households));
    const loadedChildren = ensureIdsExist(loadBarangayData(barangay, 'children', defaultData.children));
    const loadedMothers = ensureIdsExist(loadBarangayData(barangay, 'mothers', defaultData.mothers));
    const loadedPrograms = ensureIdsExist(loadBarangayData(barangay, 'programs', defaultData.programs));

    setHouseholds(loadedHouseholds);
    setChildren(loadedChildren);
    setMothers(loadedMothers);
    setPrograms(loadedPrograms);
  }, []);

  // Get default data for specific barangay
  const getDefaultDataForBarangay = (barangay: string) => {
    // For San Miguel, use the existing mock data
    if (barangay === 'San Miguel') {
      return {
        households: mockHouseholdsSanMiguel,
        children: mockChildrenSanMiguel,
        mothers: mockMothersSanMiguel,
        programs: mockProgramsSanMiguel
      };
    }
    
    // For other barangays, return empty arrays (they can add their own data)
    return {
      households: [],
      children: [],
      mothers: [],
      programs: []
    };
  };

  // Save data to barangay-specific storage
  const saveCurrentBarangayData = useCallback(() => {
    if (currentUser?.barangay) {
      saveBarangayData(currentUser.barangay, 'households', households);
      saveBarangayData(currentUser.barangay, 'children', children);
      saveBarangayData(currentUser.barangay, 'mothers', mothers);
      saveBarangayData(currentUser.barangay, 'programs', programs);
    }
  }, [currentUser?.barangay, households, children, mothers, programs]);

  useEffect(() => {
    if (currentUser?.barangay) {
      saveCurrentBarangayData();
    }
  }, [currentUser?.barangay, households, children, mothers, programs, saveCurrentBarangayData]);

  // Check for existing session on app load
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session && session.user) {
          
          // Extract user info from session metadata
          const authUser = session.user;
          const userMetadata = authUser.user_metadata || {};
          
          const username_from_meta = userMetadata.username || userMetadata.name?.split(' ')[0] || (authUser.email || 'user').split('@')[0];
          const fullname_from_meta = userMetadata.full_name || userMetadata.name || 'User';
          const barangay_from_meta = userMetadata.barangay || 'Unknown';
          const role_from_meta = (userMetadata.role || 'bhw') as 'bhw' | 'admin';
          
          const user: User = {
            id: authUser.id,
            username: username_from_meta,
            name: fullname_from_meta,
            role: role_from_meta,
            barangay: barangay_from_meta
          };
          
          setCurrentUser(user);
          setIsLoggedIn(true);
          setCurrentView('dashboard');
          
          // Load data from Supabase with fallback to local storage
          try {
            await loadSupabaseData();
          } catch (dataError) {
            loadBarangaySpecificData(user.barangay);
          }
        }
      } catch (error) {
        console.error('Error checking session:', error);
      }
    };
    
    checkSession();
  }, [loadBarangaySpecificData]);

  // Load data from Supabase
  const loadSupabaseData = useCallback(async () => {
    try {
      const [householdsData, childrenData, mothersData, programsData] = await Promise.all([
        api.getHouseholds(),
        api.getChildren(),
        api.getMothers(),
        api.getPrograms()
      ]);

      // Ensure all records have IDs
      setHouseholds(ensureIdsExist(householdsData.households || []));
      setChildren(ensureIdsExist(childrenData.children || []));
      setMothers(ensureIdsExist(mothersData.mothers || []));
      setPrograms(ensureIdsExist(programsData.programs || []));
    } catch (error) {
      console.error('Error loading data from Supabase:', error);
      throw error;
    }
  }, []);

  // Auto-reload data from Supabase (no localStorage fallback)
  useEffect(() => {
    if (isLoggedIn && currentUser) {
      // Data is already loaded on login, no need to auto-save
      // Supabase handles persistence of all mutations
    }
  }, [isLoggedIn, currentUser]);

  const handleLogin = useCallback(async (email: string, password: string) => {
    try {
      // Check demo credentials first
      if (email === 'bhw001' && password === 'password') {
        const user = mockUser;
        setCurrentUser(user);
        setIsLoggedIn(true);
        setCurrentView('dashboard');
        loadBarangaySpecificData(user.barangay);
        return true;
      }

      try {
        const { user: authUser } = await api.signIn(email, password);
        
        if (authUser) {
          // Extract user info from metadata or defaults
          const userMetadata = authUser.user_metadata || {};
          
          const username_from_meta = userMetadata.username || userMetadata.name?.split(' ')[0] || authUser.email?.split('@')[0] || '';
          const fullname_from_meta = userMetadata.full_name || userMetadata.name || 'User';
          const barangay_from_meta = userMetadata.barangay || 'Unknown';
          const role_from_meta = (userMetadata.role || 'bhw') as 'bhw' | 'admin';
          
          const user: User = {
            id: authUser.id,
            username: username_from_meta,
            name: fullname_from_meta,
            role: role_from_meta,
            barangay: barangay_from_meta
          };
          
          setCurrentUser(user);
          setIsLoggedIn(true);
          setCurrentView('dashboard');
          
          // Load data from Supabase
          try {
            await loadSupabaseData();
          } catch (dataError) {
            loadBarangaySpecificData(user.barangay);
          }
          
          toast.success('Logged in successfully!');
          return true;
        }
      } catch (supabaseError: any) {
        console.error('Supabase login error:', supabaseError.message);
        console.error('Supabase error details:', supabaseError);
        throw supabaseError;
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Invalid credentials. Please check your username/email and password.');
    }
    
    return false;
  }, [loadBarangaySpecificData, loadSupabaseData]);

  const handleCreateAccount = useCallback(async (accountData: {
    username: string;
    password: string;
    email: string;
    fullName: string;
    barangay: string;
  }) => {
    try {
      const result = await api.signUp(accountData);
      
      if (result && result.success) {
        toast.success('Account created successfully!');
        return { success: true, error: null };
      }
      
      return { success: false, error: 'Failed to create account' };
    } catch (error: any) {
      console.error('Account creation error:', error);
      const errorMessage = error.message || 'Failed to create account. Please try again.';
      return { success: false, error: errorMessage };
    }
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      // Save current data before logout
      if (currentUser?.barangay) {
        saveCurrentBarangayData();
      }
      
      // Sign out from Supabase
      await api.signOut();
      
      // Clear state
      setCurrentUser(null);
      setIsLoggedIn(false);
      setCurrentView('login');
      setHouseholds([]);
      setChildren([]);
      setMothers([]);
      setPrograms([]);
      
      toast.success('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Error logging out');
    }
  }, [currentUser?.barangay, saveCurrentBarangayData]);

  const handleViewChild = useCallback((childId: string) => {
    setSelectedChildId(childId);
    setCurrentView('child-profile');
    setIsMobileMenuOpen(false);
  }, []);

  const handleAddChild = useCallback(async (newChild: Omit<Child, 'id' | 'registrationDate' | 'healthRecords' | 'immunizations' | 'nutritionRecords' | 'notes'>) => {
    // Ensure child has an ID and default empty collections
    const childWithId: Child = {
      ...newChild,
      id: `child-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      registrationDate: new Date().toISOString(),
      healthRecords: [],
      immunizations: [],
      nutritionRecords: [],
      notes: []
    } as Child;

    // Add to local state immediately for optimistic UI
    setChildren((prev: Child[]) => [...prev, childWithId]);

    try {
      await api.createChild({
        ...childWithId,
        user_id: currentUser?.id,
        barangay: currentUser?.barangay
      });

      toast.success('Child record saved to Supabase successfully');
      setCurrentView('children');
    } catch (error: any) {
      const message = error?.message || 'Failed to save child to Supabase. Please try again.';
      const isMissingTable = message.includes('Could not find the table') || message.includes('not found');
      const isUnauthorized = message.includes('Unauthorized') || message.includes('authorization');

      if (isMissingTable || isUnauthorized) {
        toast.warning('Child saved locally. Supabase is not available for this operation.');
        setCurrentView('children');
        return;
      }

      setChildren((prev: Child[]) => prev.filter((c: Child) => c.id !== childWithId.id));
      toast.error(message);
      throw error;
    }
  }, [currentUser?.barangay, currentUser?.id]);

  const handleEditChild = useCallback((childId: string) => {
    setSelectedChildId(childId);
    setCurrentView('edit-child');
  }, []);

  const handleDeleteChild = useCallback((childId: string) => {
    if (window.confirm('Are you sure you want to delete this child record? This action cannot be undone.')) {
      // Don't update UI yet - wait for API response
      // Delete from Supabase first
      api.deleteChild(childId)
        .then(() => {
          // Only remove from UI after successful deletion
          setChildren((prev: Child[]) => prev.filter((c: Child) => c.id !== childId));
          toast.success('Child record deleted successfully');
        })
        .catch(error => {
          // Failed to sync deletion to Supabase
          toast.error('Failed to delete child record: ' + (error?.message || 'Unknown error'));
          // Do NOT reload data - keep the item visible so user can try again
        });
    }
  }, []);

  const handleEditHousehold = useCallback((householdId: string) => {
    setSelectedHouseholdId(householdId);
    setCurrentView('edit-household');
  }, []);

  const handleDeleteHousehold = useCallback((householdId: string) => {
    if (window.confirm('Are you sure you want to delete this household? This action cannot be undone and will affect all related records.')) {
      // Don't update UI yet - wait for API response
      // Delete from Supabase first
      api.deleteHousehold(householdId)
        .then(() => {
          // Only remove from UI after successful deletion
          setHouseholds((prev: Household[]) => prev.filter((h: Household) => h.id !== householdId));
          setChildren((prev: Child[]) => prev.filter((c: Child) => c.householdId !== householdId));
          setMothers((prev: Mother[]) => prev.filter((m: Mother) => m.householdId !== householdId));
          toast.success('Household deleted successfully');
        })
        .catch(error => {
          // Failed to sync deletion to Supabase
          toast.error('Failed to delete household: ' + (error?.message || 'Unknown error'));
          // Do NOT reload data - keep the item visible so user can try again
        });
    }
  }, []);

  const handleEditMother = useCallback((motherId: string) => {
    setSelectedMotherId(motherId);
    setCurrentView('edit-mother');
  }, []);

  const handleDeleteMother = useCallback((motherId: string) => {
    if (window.confirm('Are you sure you want to delete this mother record? This action cannot be undone.')) {
      // Don't update UI yet - wait for API response
      // Delete from Supabase first
      api.deleteMother(motherId)
        .then(() => {
          // Only remove from UI after successful deletion
          setMothers((prev: Mother[]) => prev.filter((m: Mother) => m.id !== motherId));
          toast.success('Mother record deleted successfully');
        })
        .catch(error => {
          // Failed to sync deletion to Supabase
          toast.error('Failed to delete mother record: ' + (error?.message || 'Unknown error'));
          // Do NOT reload data - keep the item visible so user can try again
        });
    }
  }, []);



  const selectedChild = useMemo(() => 
    selectedChildId ? children.find((c: Child) => c.id === selectedChildId) : null,
    [selectedChildId, children]
  );
  
  const selectedHousehold = useMemo(() => 
    selectedHouseholdId ? households.find((h: Household) => h.id === selectedHouseholdId) : null,
    [selectedHouseholdId, households]
  );
  
  const selectedMother = useMemo(() => 
    selectedMotherId ? mothers.find((m: Mother) => m.id === selectedMotherId) : null,
    [selectedMotherId, mothers]
  );

  const navigationItems = useMemo(() => [
    { id: 'dashboard', label: 'Dashboard', icon: Home, view: 'dashboard' as ViewType },
    { id: 'households', label: 'Households', icon: Building2, view: 'households' as ViewType },
    { id: 'maternal', label: 'Maternal Health', icon: Heart, view: 'maternal' as ViewType },
    { id: 'children', label: 'Child Health', icon: Baby, view: 'children' as ViewType },
    { id: 'community', label: 'Community Health', icon: Users, view: 'community' as ViewType },
    { id: 'reports', label: 'Reports', icon: FileText, view: 'reports' as ViewType },
  ], []);

  const handleNavigation = useCallback((view: ViewType) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  }, []);

  const pageTitle = useMemo(() => {
    switch (currentView) {
      case 'child-profile': return 'Child Profile';
      case 'edit-child': return 'Edit Child';
      case 'edit-household': return 'Edit Household';
      case 'edit-mother': return 'Edit Mother';
      case 'maternal': return 'Maternal Health';
      case 'community': return 'Community Health';
      case 'households': return 'Household Registry';
      default: return currentView;
    }
  }, [currentView]);

  // Helper function to check if a view is active (including related sub-views)
  const isViewActive = useCallback((view: ViewType) => {
    if (currentView === view) return true;
    
    // Check for related views
    if (view === 'children' && (currentView === 'child-profile' || currentView === 'edit-child')) return true;
    if (view === 'households' && currentView === 'edit-household') return true;
    if (view === 'maternal' && currentView === 'edit-mother') return true;
    
    return false;
  }, [currentView]);

  const NavigationContent = useMemo(() => (
    <>
      {navigationItems.map((item: any) => {
        const Icon = item.icon;
        const isActive = isViewActive(item.view);
        return (
          <button
            key={item.id}
            onClick={() => handleNavigation(item.view as ViewType)}
            className={`flex items-center space-x-3 w-full px-3 py-2 rounded-lg transition-colors ${
              isActive
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Icon className="h-5 w-5" />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        );
      })}
    </>
  ), [navigationItems, handleNavigation, isViewActive]);

  if (!isLoggedIn) {
    return <LoginForm onLogin={handleLogin} onCreateAccount={handleCreateAccount} />;
  }

  return (
    <>
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-2">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64 p-0">
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Access different sections of the Barangay Health Worker portal
                  </SheetDescription>
                  <div className="p-4 border-b">
                    <div className="flex items-center space-x-2">
                      <Activity className="h-6 w-6 text-blue-600" />
                      <h1 className="font-semibold text-gray-900">BHW Portal</h1>
                    </div>
                    <div className="mt-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <Heart className="h-4 w-4 text-pink-500" />
                        <span className="text-sm font-medium bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
                          Welcome
                        </span>
                      </div>
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 text-xs">
                        {currentUser?.name} - {currentUser?.barangay}
                      </Badge>
                    </div>
                  </div>
                  <nav className="p-4 space-y-2">
                    {NavigationContent}
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-3 w-full px-3 py-2 rounded-lg transition-colors text-red-600 hover:bg-red-50 mt-4"
                    >
                      <span className="text-sm font-medium">Logout</span>
                    </button>
                  </nav>
                </SheetContent>
              </Sheet>
              <div>
                <h1 className="font-semibold text-gray-900">BHW Portal</h1>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Desktop Sidebar - Fixed Position */}
      <aside className="hidden lg:block fixed left-0 top-0 w-64 bg-white border-r border-gray-200 h-full z-30">
        <div className="p-6 border-b">
          <div className="flex items-center space-x-2">
            <Activity className="h-8 w-8 text-blue-600" />
            <h1 className="text-xl font-semibold text-gray-900">BHW Portal</h1>
          </div>
          <div className="mt-3">
            <div className="flex items-center space-x-2 mb-1">
              <Heart className="h-4 w-4 text-pink-500" />
              <span className="text-sm font-medium bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
                Welcome
              </span>
            </div>
            <Badge variant="secondary" className="bg-blue-50 text-blue-700">
              {currentUser?.name} - {currentUser?.barangay}
            </Badge>
          </div>
        </div>
        <nav className="p-6 space-y-2">
          {NavigationContent}
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 w-full px-3 py-2 rounded-lg transition-colors text-red-600 hover:bg-red-50 mt-6"
          >
            <span className="text-sm font-medium">Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Content - With left margin to account for fixed sidebar */}
      <main className="lg:ml-64 lg:p-6 p-4">
          {/* Desktop Header Actions */}
          <div className="hidden lg:flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 capitalize">
                {pageTitle}
              </h2>
              <div className="flex items-center space-x-2 mt-1">
                <Building2 className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-gray-600">
                  Data for <span className="font-medium text-blue-600">{currentUser?.barangay}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Views */}
          {currentView === 'dashboard' && (
            <Dashboard 
              children={children} 
              mothers={mothers}
              programs={programs}
              households={households}
              activities={activities}
              currentUser={currentUser!}
              onViewChild={handleViewChild}
              onNavigate={handleNavigation}
            />
          )}
          
          {currentView === 'households' && (
            <HouseholdRegistry 
              households={households}
              setHouseholds={setHouseholds}
              children={children}
              mothers={mothers}
              onEditHousehold={handleEditHousehold}
              onDeleteHousehold={handleDeleteHousehold}
              barangay={currentUser?.barangay}
            />
          )}
          
          {currentView === 'maternal' && (
            <MaternalHealth 
              mothers={mothers} 
              setMothers={setMothers}
              households={households}
              onEditMother={handleEditMother}
              onDeleteMother={handleDeleteMother}
              barangay={currentUser?.barangay}
            />
          )}
          
          {currentView === 'children' && (
            <ChildrenList 
              children={children} 
              onViewChild={handleViewChild} 
              households={households}
              onAddChild={handleAddChild}
              onEditChild={handleEditChild}
              onDeleteChild={handleDeleteChild}
            />
          )}
          
          {currentView === 'community' && (
            <CommunityHealth 
              programs={programs}
              setPrograms={setPrograms}
              barangay={currentUser?.barangay}
            />
          )}
          
          {currentView === 'reports' && (
            <Reports 
              children={children}
              mothers={mothers}
              programs={programs}
            />
          )}
          
          {currentView === 'child-profile' && selectedChild && (
            <ChildProfile 
              child={selectedChild} 
              onBack={() => setCurrentView('children')}
              onUpdateChild={(updatedChild) => {
                setChildren(children.map(c => c.id === updatedChild.id ? updatedChild : c));
              }}
            />
          )}

          {currentView === 'edit-child' && selectedChild && (
            <EditChildForm 
              child={selectedChild} 
              onUpdateChild={(updatedChild) => {
                setChildren(children.map(c => c.id === updatedChild.id ? updatedChild : c));
                setCurrentView('children');
              }}
              onCancel={() => setCurrentView('children')}
              households={households}
            />
          )}

          {currentView === 'edit-household' && selectedHousehold && (
            <EditHouseholdForm 
              household={selectedHousehold} 
              onUpdateHousehold={(updatedHousehold) => {
                setHouseholds(households.map(h => h.id === updatedHousehold.id ? updatedHousehold : h));
                setCurrentView('households');
              }}
              onCancel={() => setCurrentView('households')}
            />
          )}

          {currentView === 'edit-mother' && selectedMother && (
            <EditMotherForm 
              mother={selectedMother} 
              onUpdateMother={(updatedMother) => {
                setMothers(mothers.map(m => m.id === updatedMother.id ? updatedMother : m));
                setCurrentView('maternal');
              }}
              onCancel={() => setCurrentView('maternal')}
            />
          )}
          
        </main>
    </div>

    {/* Chat Widget - Floating Chatbot - Outside Main Container */}
    <ChatWidget />
    </>
  );
}