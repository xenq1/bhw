import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { ArrowLeft, Save } from 'lucide-react';
import { Child, Household } from '../App';
import * as api from '../utils/supabase/api';

interface EditChildFormProps {
  child: Child;
  onUpdateChild: (child: Child) => void;
  onCancel: () => void;
  households: Household[];
}

export function EditChildForm({ child, onUpdateChild, onCancel, households }: EditChildFormProps) {
  const [formData, setFormData] = useState({
    firstName: child.firstName || '',
    lastName: child.lastName || '',
    middleInitial: child.middleInitial || '',
    dateOfBirth: child.dateOfBirth || '',
    gender: child.gender || 'male',
    motherFirstName: child.motherFirstName || '',
    motherLastName: child.motherLastName || '',
    motherMiddleInitial: child.motherMiddleInitial || '',
    address: child.address || '',
    seStatus: child.seStatus || 'Non-NHTS',
    tt2Td2Given: child.tt2Td2Given || false,
    tt3Td3ToTt5Td5Given: child.tt3Td3ToTt5Td5Given || false,
    familySerialNumber: child.familySerialNumber || '',
    householdId: child.householdId || '',
    // Newborn tracking fields
    lengthAtBirth: child.lengthAtBirth?.toString() || '',
    weightAtBirth: child.weightAtBirth?.toString() || '',
    birthWeightStatus: child.birthWeightStatus || '',
    breastfeedingInitiatedDate: child.breastfeedingInitiatedDate || '',
    bcgImmunizationDate: child.bcgImmunizationDate || '',
    hepaBbdImmunizationDate: child.hepaBbdImmunizationDate || '',
    // 1-3 months nutritional status tracking
    nutritionalAgeInMonths: child.nutritionalAgeInMonths?.toString() || '',
    nutritionalLength: child.nutritionalLength?.toString() || '',
    nutritionalLengthDate: child.nutritionalLengthDate || '',
    nutritionalWeight: child.nutritionalWeight?.toString() || '',
    nutritionalWeightDate: child.nutritionalWeightDate || '',
    nutritionalStatus: child.nutritionalStatus || '',
    // Low birth weight given iron
    lowBirthWeightIron1Month: child.lowBirthWeightIron1Month || '',
    lowBirthWeightIron2Months: child.lowBirthWeightIron2Months || '',
    lowBirthWeightIron3Months: child.lowBirthWeightIron3Months || '',
    // 1-3 months immunization tracking
    dptHibHepB1stDose: child.dptHibHepB1stDose || '',
    dptHibHepB2ndDose: child.dptHibHepB2ndDose || '',
    dptHibHepB3rdDose: child.dptHibHepB3rdDose || '',
    opv1stDose: child.opv1stDose || '',
    opv2ndDose: child.opv2ndDose || '',
    opv3rdDose: child.opv3rdDose || '',
    pcv1stDose: child.pcv1stDose || '',
    pcv2ndDose: child.pcv2ndDose || '',
    pcv3rdDose: child.pcv3rdDose || '',
    ipv3rdDose: child.ipv3rdDose || '',
    // Exclusive breastfeeding tracking
    ebf1_5MonthsStatus: child.ebf1_5MonthsStatus || '',
    ebf1_5MonthsDate: child.ebf1_5MonthsDate || '',
    ebf2_5MonthsStatus: child.ebf2_5MonthsStatus || '',
    ebf2_5MonthsDate: child.ebf2_5MonthsDate || '',
    ebf3_5MonthsStatus: child.ebf3_5MonthsStatus || '',
    ebf3_5MonthsDate: child.ebf3_5MonthsDate || '',
    ebf4_5MonthsStatus: child.ebf4_5MonthsStatus || '',
    ebf4_5MonthsDate: child.ebf4_5MonthsDate || '',
    // 6-11 months old tracking
    nutritional6_11AgeInMonths: child.nutritional6_11AgeInMonths?.toString() || '',
    nutritional6_11Length: child.nutritional6_11Length?.toString() || '',
    nutritional6_11LengthDate: child.nutritional6_11LengthDate || '',
    nutritional6_11Weight: child.nutritional6_11Weight?.toString() || '',
    nutritional6_11WeightDate: child.nutritional6_11WeightDate || '',
    nutritional6_11Status: child.nutritional6_11Status || '',
    ebfUpTo6Months: child.ebfUpTo6Months || '',
    ebfUpTo6MonthsDate: child.ebfUpTo6MonthsDate || '',
    complementaryFeedingIntroduced: child.complementaryFeedingIntroduced || '',
    complementaryFeedingType: child.complementaryFeedingType || '',
    vitaminADate: child.vitaminADate || '',
    mnpDate: child.mnpDate || '',
    mmrDose1Date: child.mmrDose1Date || '',
    // 12 months old tracking
    nutritional12AgeInMonths: child.nutritional12AgeInMonths?.toString() || '',
    nutritional12Length: child.nutritional12Length?.toString() || '',
    nutritional12LengthDate: child.nutritional12LengthDate || '',
    nutritional12Weight: child.nutritional12Weight?.toString() || '',
    nutritional12WeightDate: child.nutritional12WeightDate || '',
    nutritional12Status: child.nutritional12Status || '',
    mmrDose2Date: child.mmrDose2Date || '',
    ficDate: child.ficDate || '',
    // 12-23 months old tracking
    cicDate: child.cicDate || '',
    nutritional12_23Status: child.nutritional12_23Status || '',
    mnp180SachetsDate: child.mnp180SachetsDate || '',
    vitaminA12_23_1stDose: child.vitaminA12_23_1stDose || '',
    vitaminA12_23_2ndDose: child.vitaminA12_23_2ndDose || '',
    deworming12_23_1stDose: child.deworming12_23_1stDose || '',
    deworming12_23_2ndDose: child.deworming12_23_2ndDose || '',
    deworming12_23_Complete: child.deworming12_23_Complete || false,
    // 24-35 months old tracking
    cic24_35Date: child.cic24_35Date || '',
    nutritional24_35Status: child.nutritional24_35Status || '',
    mnp24_35_180SachetsDate: child.mnp24_35_180SachetsDate || '',
    vitaminA24_35_1stDose: child.vitaminA24_35_1stDose || '',
    vitaminA24_35_2ndDose: child.vitaminA24_35_2ndDose || '',
    deworming24_35_1stDose: child.deworming24_35_1stDose || '',
    deworming24_35_2ndDose: child.deworming24_35_2ndDose || '',
    deworming24_35_Complete: child.deworming24_35_Complete || false,
    // 36-47 months old tracking
    cic36_47Date: child.cic36_47Date || '',
    nutritional36_47Status: child.nutritional36_47Status || '',
    mnp36_47_180SachetsDate: child.mnp36_47_180SachetsDate || '',
    vitaminA36_47_1stDose: child.vitaminA36_47_1stDose || '',
    vitaminA36_47_2ndDose: child.vitaminA36_47_2ndDose || '',
    deworming36_47_1stDose: child.deworming36_47_1stDose || '',
    deworming36_47_2ndDose: child.deworming36_47_2ndDose || '',
    deworming36_47_Complete: child.deworming36_47_Complete || false,
    // 48-59 months old tracking
    cic48_59Date: child.cic48_59Date || '',
    nutritional48_59Status: child.nutritional48_59Status || '',
    mnp48_59_180SachetsDate: child.mnp48_59_180SachetsDate || '',
    vitaminA48_59_1stDose: child.vitaminA48_59_1stDose || '',
    vitaminA48_59_2ndDose: child.vitaminA48_59_2ndDose || '',
    deworming48_59_1stDose: child.deworming48_59_1stDose || '',
    deworming48_59_2ndDose: child.deworming48_59_2ndDose || '',
    deworming48_59_Complete: child.deworming48_59_Complete || false,
    // Birth and Mother Information
    birthWeight: child.birthWeight?.toString() || '',
    birthPlace: child.birthPlace || '',
    attendedBy: child.attendedBy || '',
    guardianName: child.guardianName || '',
    guardianPhone: child.guardianPhone || ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset form data when child changes
  useEffect(() => {
    setFormData({
      firstName: child.firstName || '',
      lastName: child.lastName || '',
      middleInitial: child.middleInitial || '',
      dateOfBirth: child.dateOfBirth || '',
      gender: child.gender || 'male',
      birthWeight: child.birthWeight?.toString() || '',
      birthPlace: child.birthPlace || '',
      attendedBy: child.attendedBy || '',
      guardianName: child.guardianName || '',
      guardianPhone: child.guardianPhone || '',
      motherFirstName: child.motherFirstName || '',
      motherLastName: child.motherLastName || '',
      motherMiddleInitial: child.motherMiddleInitial || '',
      address: child.address || '',
      seStatus: child.seStatus || 'Non-NHTS',
      tt2Td2Given: child.tt2Td2Given || false,
      tt3Td3ToTt5Td5Given: child.tt3Td3ToTt5Td5Given || false,
      familySerialNumber: child.familySerialNumber || '',
      householdId: child.householdId || '',
      // Newborn tracking fields
      lengthAtBirth: child.lengthAtBirth?.toString() || '',
      weightAtBirth: child.weightAtBirth?.toString() || '',
      birthWeightStatus: child.birthWeightStatus || '',
      breastfeedingInitiatedDate: child.breastfeedingInitiatedDate || '',
      bcgImmunizationDate: child.bcgImmunizationDate || '',
      hepaBbdImmunizationDate: child.hepaBbdImmunizationDate || '',
      // 1-3 months nutritional status tracking
      nutritionalAgeInMonths: child.nutritionalAgeInMonths?.toString() || '',
      nutritionalLength: child.nutritionalLength?.toString() || '',
      nutritionalLengthDate: child.nutritionalLengthDate || '',
      nutritionalWeight: child.nutritionalWeight?.toString() || '',
      nutritionalWeightDate: child.nutritionalWeightDate || '',
      nutritionalStatus: child.nutritionalStatus || '',
      // Low birth weight given iron
      lowBirthWeightIron1Month: child.lowBirthWeightIron1Month || '',
      lowBirthWeightIron2Months: child.lowBirthWeightIron2Months || '',
      lowBirthWeightIron3Months: child.lowBirthWeightIron3Months || '',
      // 1-3 months immunization tracking
      dptHibHepB1stDose: child.dptHibHepB1stDose || '',
      dptHibHepB2ndDose: child.dptHibHepB2ndDose || '',
      dptHibHepB3rdDose: child.dptHibHepB3rdDose || '',
      opv1stDose: child.opv1stDose || '',
      opv2ndDose: child.opv2ndDose || '',
      opv3rdDose: child.opv3rdDose || '',
      pcv1stDose: child.pcv1stDose || '',
      pcv2ndDose: child.pcv2ndDose || '',
      pcv3rdDose: child.pcv3rdDose || '',
      ipv3rdDose: child.ipv3rdDose || '',
      // Exclusive breastfeeding tracking
      ebf1_5MonthsStatus: child.ebf1_5MonthsStatus || '',
      ebf1_5MonthsDate: child.ebf1_5MonthsDate || '',
      ebf2_5MonthsStatus: child.ebf2_5MonthsStatus || '',
      ebf2_5MonthsDate: child.ebf2_5MonthsDate || '',
      ebf3_5MonthsStatus: child.ebf3_5MonthsStatus || '',
      ebf3_5MonthsDate: child.ebf3_5MonthsDate || '',
      ebf4_5MonthsStatus: child.ebf4_5MonthsStatus || '',
      ebf4_5MonthsDate: child.ebf4_5MonthsDate || '',
      // 6-11 months old tracking
      nutritional6_11AgeInMonths: child.nutritional6_11AgeInMonths?.toString() || '',
      nutritional6_11Length: child.nutritional6_11Length?.toString() || '',
      nutritional6_11LengthDate: child.nutritional6_11LengthDate || '',
      nutritional6_11Weight: child.nutritional6_11Weight?.toString() || '',
      nutritional6_11WeightDate: child.nutritional6_11WeightDate || '',
      nutritional6_11Status: child.nutritional6_11Status || '',
      ebfUpTo6Months: child.ebfUpTo6Months || '',
      ebfUpTo6MonthsDate: child.ebfUpTo6MonthsDate || '',
      complementaryFeedingIntroduced: child.complementaryFeedingIntroduced || '',
      complementaryFeedingType: child.complementaryFeedingType || '',
      vitaminADate: child.vitaminADate || '',
      mnpDate: child.mnpDate || '',
      mmrDose1Date: child.mmrDose1Date || '',
      // 12 months old tracking
      nutritional12AgeInMonths: child.nutritional12AgeInMonths?.toString() || '',
      nutritional12Length: child.nutritional12Length?.toString() || '',
      nutritional12LengthDate: child.nutritional12LengthDate || '',
      nutritional12Weight: child.nutritional12Weight?.toString() || '',
      nutritional12WeightDate: child.nutritional12WeightDate || '',
      nutritional12Status: child.nutritional12Status || '',
      mmrDose2Date: child.mmrDose2Date || '',
      ficDate: child.ficDate || '',
      // 12-23 months old tracking
      cicDate: child.cicDate || '',
      nutritional12_23Status: child.nutritional12_23Status || '',
      mnp180SachetsDate: child.mnp180SachetsDate || '',
      vitaminA12_23_1stDose: child.vitaminA12_23_1stDose || '',
      vitaminA12_23_2ndDose: child.vitaminA12_23_2ndDose || '',
      deworming12_23_1stDose: child.deworming12_23_1stDose || '',
      deworming12_23_2ndDose: child.deworming12_23_2ndDose || '',
      deworming12_23_Complete: child.deworming12_23_Complete || false,
      // 24-35 months old tracking
      cic24_35Date: child.cic24_35Date || '',
      nutritional24_35Status: child.nutritional24_35Status || '',
      mnp24_35_180SachetsDate: child.mnp24_35_180SachetsDate || '',
      vitaminA24_35_1stDose: child.vitaminA24_35_1stDose || '',
      vitaminA24_35_2ndDose: child.vitaminA24_35_2ndDose || '',
      deworming24_35_1stDose: child.deworming24_35_1stDose || '',
      deworming24_35_2ndDose: child.deworming24_35_2ndDose || '',
      deworming24_35_Complete: child.deworming24_35_Complete || false,
      // 36-47 months old tracking
      cic36_47Date: child.cic36_47Date || '',
      nutritional36_47Status: child.nutritional36_47Status || '',
      mnp36_47_180SachetsDate: child.mnp36_47_180SachetsDate || '',
      vitaminA36_47_1stDose: child.vitaminA36_47_1stDose || '',
      vitaminA36_47_2ndDose: child.vitaminA36_47_2ndDose || '',
      deworming36_47_1stDose: child.deworming36_47_1stDose || '',
      deworming36_47_2ndDose: child.deworming36_47_2ndDose || '',
      deworming36_47_Complete: child.deworming36_47_Complete || false,
      // 48-59 months old tracking
      cic48_59Date: child.cic48_59Date || '',
      nutritional48_59Status: child.nutritional48_59Status || '',
      mnp48_59_180SachetsDate: child.mnp48_59_180SachetsDate || '',
      vitaminA48_59_1stDose: child.vitaminA48_59_1stDose || '',
      vitaminA48_59_2ndDose: child.vitaminA48_59_2ndDose || '',
      deworming48_59_1stDose: child.deworming48_59_1stDose || '',
      deworming48_59_2ndDose: child.deworming48_59_2ndDose || '',
      deworming48_59_Complete: child.deworming48_59_Complete || false
    });
    setErrors({});
  }, [child]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.motherFirstName.trim()) newErrors.motherFirstName = 'Mother first name is required';
    if (!formData.motherLastName.trim()) newErrors.motherLastName = 'Mother last name is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';

    // Validate age (should be 0-59 months) - but allow existing children even if older
    if (formData.dateOfBirth) {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      
      if (birthDate > today) {
        newErrors.dateOfBirth = 'Date of birth cannot be in the future';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    try {
      if (!validateForm()) {
        setIsSubmitting(false);
        return;
      }

      const updatedChild: Child = {
        ...child,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        middleInitial: formData.middleInitial ? formData.middleInitial.trim() : undefined,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        motherFirstName: formData.motherFirstName.trim(),
        motherLastName: formData.motherLastName.trim(),
        motherMiddleInitial: formData.motherMiddleInitial ? formData.motherMiddleInitial.trim() : undefined,
        address: formData.address.trim(),
        seStatus: formData.seStatus,
        cpab: formData.tt2Td2Given || formData.tt3Td3ToTt5Td5Given,
        tt2Td2Given: formData.tt2Td2Given,
        tt3Td3ToTt5Td5Given: formData.tt3Td3ToTt5Td5Given,
        familySerialNumber: formData.familySerialNumber ? formData.familySerialNumber.trim() : undefined,
        householdId: formData.householdId || undefined,
        // Newborn tracking fields
        lengthAtBirth: formData.lengthAtBirth ? Number(formData.lengthAtBirth) : undefined,
        weightAtBirth: formData.weightAtBirth ? Number(formData.weightAtBirth) : undefined,
        birthWeightStatus: (formData.birthWeightStatus as 'L' | 'N' | 'U') || undefined,
        breastfeedingInitiatedDate: formData.breastfeedingInitiatedDate || undefined,
        bcgImmunizationDate: formData.bcgImmunizationDate || undefined,
        hepaBbdImmunizationDate: formData.hepaBbdImmunizationDate || undefined,
        // 1-3 months nutritional status tracking
        nutritionalAgeInMonths: formData.nutritionalAgeInMonths ? Number(formData.nutritionalAgeInMonths) : undefined,
        nutritionalLength: formData.nutritionalLength ? Number(formData.nutritionalLength) : undefined,
        nutritionalLengthDate: formData.nutritionalLengthDate || undefined,
        nutritionalWeight: formData.nutritionalWeight ? Number(formData.nutritionalWeight) : undefined,
        nutritionalWeightDate: formData.nutritionalWeightDate || undefined,
        nutritionalStatus: (formData.nutritionalStatus as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N') || undefined,
        // Low birth weight given iron
        lowBirthWeightIron1Month: formData.lowBirthWeightIron1Month || undefined,
        lowBirthWeightIron2Months: formData.lowBirthWeightIron2Months || undefined,
        lowBirthWeightIron3Months: formData.lowBirthWeightIron3Months || undefined,
        // 1-3 months immunization tracking
        dptHibHepB1stDose: formData.dptHibHepB1stDose || undefined,
        dptHibHepB2ndDose: formData.dptHibHepB2ndDose || undefined,
        dptHibHepB3rdDose: formData.dptHibHepB3rdDose || undefined,
        opv1stDose: formData.opv1stDose || undefined,
        opv2ndDose: formData.opv2ndDose || undefined,
        opv3rdDose: formData.opv3rdDose || undefined,
        pcv1stDose: formData.pcv1stDose || undefined,
        pcv2ndDose: formData.pcv2ndDose || undefined,
        pcv3rdDose: formData.pcv3rdDose || undefined,
        ipv3rdDose: formData.ipv3rdDose || undefined,
        // Exclusive breastfeeding tracking
        ebf1_5MonthsStatus: (formData.ebf1_5MonthsStatus as 'Y' | 'N') || undefined,
        ebf1_5MonthsDate: formData.ebf1_5MonthsDate || undefined,
        ebf2_5MonthsStatus: (formData.ebf2_5MonthsStatus as 'Y' | 'N') || undefined,
        ebf2_5MonthsDate: formData.ebf2_5MonthsDate || undefined,
        ebf3_5MonthsStatus: (formData.ebf3_5MonthsStatus as 'Y' | 'N') || undefined,
        ebf3_5MonthsDate: formData.ebf3_5MonthsDate || undefined,
        ebf4_5MonthsStatus: (formData.ebf4_5MonthsStatus as 'Y' | 'N') || undefined,
        ebf4_5MonthsDate: formData.ebf4_5MonthsDate || undefined,
        // 6-11 months old tracking
        nutritional6_11AgeInMonths: formData.nutritional6_11AgeInMonths ? parseFloat(formData.nutritional6_11AgeInMonths) : undefined,
        nutritional6_11Length: formData.nutritional6_11Length ? parseFloat(formData.nutritional6_11Length) : undefined,
        nutritional6_11LengthDate: formData.nutritional6_11LengthDate || undefined,
        nutritional6_11Weight: formData.nutritional6_11Weight ? parseFloat(formData.nutritional6_11Weight) : undefined,
        nutritional6_11WeightDate: formData.nutritional6_11WeightDate || undefined,
        nutritional6_11Status: (formData.nutritional6_11Status as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N') || undefined,
        ebfUpTo6Months: (formData.ebfUpTo6Months as 'Y' | 'N') || undefined,
        ebfUpTo6MonthsDate: formData.ebfUpTo6MonthsDate || undefined,
        complementaryFeedingIntroduced: (formData.complementaryFeedingIntroduced as 'Y' | 'N') || undefined,
        complementaryFeedingType: (formData.complementaryFeedingType as '1' | '2') || undefined,
        vitaminADate: formData.vitaminADate || undefined,
        mnpDate: formData.mnpDate || undefined,
        mmrDose1Date: formData.mmrDose1Date || undefined,
        // 12 months old tracking
        nutritional12AgeInMonths: formData.nutritional12AgeInMonths ? parseFloat(formData.nutritional12AgeInMonths) : undefined,
        nutritional12Length: formData.nutritional12Length ? parseFloat(formData.nutritional12Length) : undefined,
        nutritional12LengthDate: formData.nutritional12LengthDate || undefined,
        nutritional12Weight: formData.nutritional12Weight ? parseFloat(formData.nutritional12Weight) : undefined,
        nutritional12WeightDate: formData.nutritional12WeightDate || undefined,
        nutritional12Status: (formData.nutritional12Status as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N') || undefined,
        mmrDose2Date: formData.mmrDose2Date || undefined,
        ficDate: formData.ficDate || undefined,
        // 12-23 months old tracking
        cicDate: formData.cicDate || undefined,
        nutritional12_23Status: (formData.nutritional12_23Status as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N') || undefined,
        mnp180SachetsDate: formData.mnp180SachetsDate || undefined,
        vitaminA12_23_1stDose: formData.vitaminA12_23_1stDose || undefined,
        vitaminA12_23_2ndDose: formData.vitaminA12_23_2ndDose || undefined,
        deworming12_23_1stDose: formData.deworming12_23_1stDose || undefined,
        deworming12_23_2ndDose: formData.deworming12_23_2ndDose || undefined,
        deworming12_23_Complete: formData.deworming12_23_Complete || undefined,
        // 24-35 months old tracking
        cic24_35Date: formData.cic24_35Date || undefined,
        nutritional24_35Status: (formData.nutritional24_35Status as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N') || undefined,
        mnp24_35_180SachetsDate: formData.mnp24_35_180SachetsDate || undefined,
        vitaminA24_35_1stDose: formData.vitaminA24_35_1stDose || undefined,
        vitaminA24_35_2ndDose: formData.vitaminA24_35_2ndDose || undefined,
        deworming24_35_1stDose: formData.deworming24_35_1stDose || undefined,
        deworming24_35_2ndDose: formData.deworming24_35_2ndDose || undefined,
        deworming24_35_Complete: formData.deworming24_35_Complete || undefined,
        // 36-47 months old tracking
        cic36_47Date: formData.cic36_47Date || undefined,
        nutritional36_47Status: (formData.nutritional36_47Status as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N') || undefined,
        mnp36_47_180SachetsDate: formData.mnp36_47_180SachetsDate || undefined,
        vitaminA36_47_1stDose: formData.vitaminA36_47_1stDose || undefined,
        vitaminA36_47_2ndDose: formData.vitaminA36_47_2ndDose || undefined,
        deworming36_47_1stDose: formData.deworming36_47_1stDose || undefined,
        deworming36_47_2ndDose: formData.deworming36_47_2ndDose || undefined,
        deworming36_47_Complete: formData.deworming36_47_Complete || undefined,
        // 48-59 months old tracking
        cic48_59Date: formData.cic48_59Date || undefined,
        nutritional48_59Status: (formData.nutritional48_59Status as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N') || undefined,
        mnp48_59_180SachetsDate: formData.mnp48_59_180SachetsDate || undefined,
        vitaminA48_59_1stDose: formData.vitaminA48_59_1stDose || undefined,
        vitaminA48_59_2ndDose: formData.vitaminA48_59_2ndDose || undefined,
        deworming48_59_1stDose: formData.deworming48_59_1stDose || undefined,
        deworming48_59_2ndDose: formData.deworming48_59_2ndDose || undefined,
        deworming48_59_Complete: formData.deworming48_59_Complete || undefined,
        // Birth and Mother Information
        birthWeight: formData.birthWeight ? parseFloat(formData.birthWeight) : undefined,
        birthPlace: formData.birthPlace ? formData.birthPlace.trim() : undefined,
        attendedBy: formData.attendedBy ? formData.attendedBy.trim() : undefined,
        guardianName: formData.guardianName ? formData.guardianName.trim() : undefined,
        guardianPhone: formData.guardianPhone ? formData.guardianPhone.trim() : undefined
      };

      onUpdateChild(updatedChild);
      
      // Call API to update in Supabase
      api.updateChild(updatedChild)
        .catch(error => {
          console.warn('Failed to update child in Supabase:', error);
        });
    } catch (error) {
      console.error('Error updating child:', error);
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onCancel} className="p-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Edit Child Information</h2>
            <p className="text-gray-600">Update child details and health information</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Child's personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className={errors.firstName ? 'border-red-500' : ''}
                  />
                  {errors.firstName && <p className="text-sm text-red-600">{errors.firstName}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className={errors.lastName ? 'border-red-500' : ''}
                  />
                  {errors.lastName && <p className="text-sm text-red-600">{errors.lastName}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="middleInitial">Middle Initial</Label>
                <Input
                  id="middleInitial"
                  value={formData.middleInitial}
                  onChange={(e) => handleInputChange('middleInitial', e.target.value.slice(0, 1))}
                  maxLength={1}
                  placeholder="Optional"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    className={errors.dateOfBirth ? 'border-red-500' : ''}
                  />
                  {errors.dateOfBirth && <p className="text-sm text-red-600">{errors.dateOfBirth}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender *</Label>
                  <Select value={formData.gender} onValueChange={(value: 'male' | 'female') => handleInputChange('gender', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Complete Address *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className={errors.address ? 'border-red-500' : ''}
                />
                {errors.address && <p className="text-sm text-red-600">{errors.address}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Birth Information */}
          <Card>
            <CardHeader>
              <CardTitle>Birth Information</CardTitle>
              <CardDescription>Details about the child's birth</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="birthWeight">Birth Weight (kg)</Label>
                <Input
                  id="birthWeight"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.birthWeight}
                  onChange={(e) => handleInputChange('birthWeight', e.target.value)}
                  placeholder="e.g., 3.2"
                  className={errors.birthWeight ? 'border-red-500' : ''}
                />
                {errors.birthWeight && <p className="text-sm text-red-600">{errors.birthWeight}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthPlace">Birth Place *</Label>
                <Input
                  id="birthPlace"
                  value={formData.birthPlace}
                  onChange={(e) => handleInputChange('birthPlace', e.target.value)}
                  className={errors.birthPlace ? 'border-red-500' : ''}
                />
                {errors.birthPlace && <p className="text-sm text-red-600">{errors.birthPlace}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="attendedBy">Attended By *</Label>
                <Input
                  id="attendedBy"
                  value={formData.attendedBy}
                  onChange={(e) => handleInputChange('attendedBy', e.target.value)}
                  className={errors.attendedBy ? 'border-red-500' : ''}
                />
                {errors.attendedBy && <p className="text-sm text-red-600">{errors.attendedBy}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Guardian Information */}
          <Card>
            <CardHeader>
              <CardTitle>Guardian Information</CardTitle>
              <CardDescription>Primary caregiver details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="guardianName">Guardian Name *</Label>
                <Input
                  id="guardianName"
                  value={formData.guardianName}
                  onChange={(e) => handleInputChange('guardianName', e.target.value)}
                  className={errors.guardianName ? 'border-red-500' : ''}
                />
                {errors.guardianName && <p className="text-sm text-red-600">{errors.guardianName}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="guardianPhone">Guardian Phone *</Label>
                <Input
                  id="guardianPhone"
                  value={formData.guardianPhone}
                  onChange={(e) => handleInputChange('guardianPhone', e.target.value)}
                  className={errors.guardianPhone ? 'border-red-500' : ''}
                />
                {errors.guardianPhone && <p className="text-sm text-red-600">{errors.guardianPhone}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Mother Information */}
          <Card>
            <CardHeader>
              <CardTitle>Mother Information</CardTitle>
              <CardDescription>Biological mother details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="motherFirstName">Mother's First Name *</Label>
                  <Input
                    id="motherFirstName"
                    value={formData.motherFirstName}
                    onChange={(e) => handleInputChange('motherFirstName', e.target.value)}
                    className={errors.motherFirstName ? 'border-red-500' : ''}
                  />
                  {errors.motherFirstName && <p className="text-sm text-red-600">{errors.motherFirstName}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="motherLastName">Mother's Last Name *</Label>
                  <Input
                    id="motherLastName"
                    value={formData.motherLastName}
                    onChange={(e) => handleInputChange('motherLastName', e.target.value)}
                    className={errors.motherLastName ? 'border-red-500' : ''}
                  />
                  {errors.motherLastName && <p className="text-sm text-red-600">{errors.motherLastName}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="motherMiddleInitial">Mother's Middle Initial</Label>
                <Input
                  id="motherMiddleInitial"
                  value={formData.motherMiddleInitial}
                  onChange={(e) => handleInputChange('motherMiddleInitial', e.target.value.slice(0, 1))}
                  maxLength={1}
                  placeholder="Optional"
                />
              </div>
            </CardContent>
          </Card>

          {/* Health Status */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Health & Registration Status</CardTitle>
              <CardDescription>Administrative and health protection information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="familySerialNumber">Family Serial Number (optional)</Label>
                    <Input
                      id="familySerialNumber"
                      value={formData.familySerialNumber}
                      onChange={(e) => handleInputChange('familySerialNumber', e.target.value)}
                      className={errors.familySerialNumber ? 'border-red-500' : ''}
                    />
                    {errors.familySerialNumber && <p className="text-sm text-red-600">{errors.familySerialNumber}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="seStatus">SE Status</Label>
                    <Select value={formData.seStatus} onValueChange={(value: 'NHTS' | 'Non-NHTS') => handleInputChange('seStatus', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NHTS">NHTS</SelectItem>
                        <SelectItem value="Non-NHTS">Non-NHTS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-3">
                    <Label>Child Protected at Birth (CPAB)</Label>
                    <p className="text-xs text-gray-500">Counts should be consistent with Maternal TCL Livebirths</p>
                    <div className="space-y-3 pl-4 border-l-2 border-gray-200">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="tt2Td2Given"
                          checked={formData.tt2Td2Given}
                          onCheckedChange={(checked) => handleInputChange('tt2Td2Given', checked as boolean)}
                        />
                        <Label htmlFor="tt2Td2Given" className="text-sm">
                          TT2/Td2 given to the mother a month prior to delivery (for mothers pregnant for the first time)
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="tt3Td3ToTt5Td5Given"
                          checked={formData.tt3Td3ToTt5Td5Given}
                          onCheckedChange={(checked) => handleInputChange('tt3Td3ToTt5Td5Given', checked as boolean)}
                        />
                        <Label htmlFor="tt3Td3ToTt5Td5Given" className="text-sm">
                          TT3/Td3 to TT5/Td5 (or TT1/Td1 to TT5/Td5) given to the mother anytime prior to delivery
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Newborn Tracking Card */}
          <Card>
            <CardHeader>
              <CardTitle>Newborn Tracking (0-28 days old)</CardTitle>
              <CardDescription>Specific data collection for newborn health monitoring</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="lengthAtBirth">Length at Birth (cm)</Label>
                  <Input
                    id="lengthAtBirth"
                    type="number"
                    step="0.1"
                    value={formData.lengthAtBirth}
                    onChange={(e) => handleInputChange('lengthAtBirth', e.target.value)}
                    placeholder="e.g., 50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weightAtBirth">Weight at Birth (kg)</Label>
                  <Input
                    id="weightAtBirth"
                    type="number"
                    step="0.1"
                    value={formData.weightAtBirth}
                    onChange={(e) => handleInputChange('weightAtBirth', e.target.value)}
                    placeholder="e.g., 3.2"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthWeightStatus">Birth Weight Status</Label>
                  <Select value={formData.birthWeightStatus} onValueChange={(value) => handleInputChange('birthWeightStatus', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="L">L: Low (&lt;2.5kg)</SelectItem>
                      <SelectItem value="N">N: Normal (≥2.5kg)</SelectItem>
                      <SelectItem value="U">U: Unknown</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="breastfeedingInitiatedDate">Breastfeeding Initiated Date</Label>
                <Input
                  id="breastfeedingInitiatedDate"
                  type="date"
                  value={formData.breastfeedingInitiatedDate}
                  onChange={(e) => handleInputChange('breastfeedingInitiatedDate', e.target.value)}
                />
                <p className="text-xs text-gray-500">
                  Date when breastfeeding was initiated immediately after birth (lasting for 90 minutes)
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bcgImmunizationDate">BCG Immunization Date</Label>
                  <Input
                    id="bcgImmunizationDate"
                    type="date"
                    value={formData.bcgImmunizationDate}
                    onChange={(e) => handleInputChange('bcgImmunizationDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hepaBbdImmunizationDate">Hepa B-BD Immunization Date</Label>
                  <Input
                    id="hepaBbdImmunizationDate"
                    type="date"
                    value={formData.hepaBbdImmunizationDate}
                    onChange={(e) => handleInputChange('hepaBbdImmunizationDate', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 1-3 Months Tracking Card */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>1-3 Months Old Tracking</CardTitle>
              <CardDescription>Nutritional status, immunization, and exclusive breastfeeding monitoring for infants 1-3 months old</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Nutritional Status Assessment Section */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Nutritional Status Assessment</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pl-4 border-l-2 border-amber-200">
                  <div className="space-y-2">
                    <Label htmlFor="nutritionalAgeInMonths" className="text-xs">Age in months</Label>
                    <Input
                      id="nutritionalAgeInMonths"
                      type="number"
                      step="0.1"
                      value={formData.nutritionalAgeInMonths}
                      onChange={(e) => handleInputChange('nutritionalAgeInMonths', e.target.value)}
                      placeholder="e.g., 2.5"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritionalLength" className="text-xs">Length (cm)</Label>
                    <Input
                      id="nutritionalLength"
                      type="number"
                      step="0.1"
                      value={formData.nutritionalLength}
                      onChange={(e) => handleInputChange('nutritionalLength', e.target.value)}
                      placeholder="e.g., 55.5"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritionalLengthDate" className="text-xs">Date length taken</Label>
                    <Input
                      id="nutritionalLengthDate"
                      type="date"
                      value={formData.nutritionalLengthDate}
                      onChange={(e) => handleInputChange('nutritionalLengthDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritionalWeight" className="text-xs">Weight (kg)</Label>
                    <Input
                      id="nutritionalWeight"
                      type="number"
                      step="0.1"
                      value={formData.nutritionalWeight}
                      onChange={(e) => handleInputChange('nutritionalWeight', e.target.value)}
                      placeholder="e.g., 4.2"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritionalWeightDate" className="text-xs">Date weight taken</Label>
                    <Input
                      id="nutritionalWeightDate"
                      type="date"
                      value={formData.nutritionalWeightDate}
                      onChange={(e) => handleInputChange('nutritionalWeightDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritionalStatus" className="text-xs">Nutritional Status</Label>
                    <Select value={formData.nutritionalStatus} onValueChange={(value) => handleInputChange('nutritionalStatus', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="N">N: Normal</SelectItem>
                        <SelectItem value="S">S: Stunted</SelectItem>
                        <SelectItem value="W-MAM">W-MAM: Wasted-MAM</SelectItem>
                        <SelectItem value="W-SAM">W-SAM: Wasted-SAM</SelectItem>
                        <SelectItem value="O">O: Obese/Overweight</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">S=stunted W-MAM=wasted-MAM W-SAM=wasted-SAM O=obese/overweight N=normal</p>
                  </div>
                </div>
              </div>

              {/* Low Birth Weight Iron Section */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Low Birth Weight Given Iron</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-red-200">
                  <div className="space-y-2">
                    <Label htmlFor="lowBirthWeightIron1Month" className="text-xs">1 month</Label>
                    <Input
                      id="lowBirthWeightIron1Month"
                      type="date"
                      value={formData.lowBirthWeightIron1Month}
                      onChange={(e) => handleInputChange('lowBirthWeightIron1Month', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lowBirthWeightIron2Months" className="text-xs">2 months</Label>
                    <Input
                      id="lowBirthWeightIron2Months"
                      type="date"
                      value={formData.lowBirthWeightIron2Months}
                      onChange={(e) => handleInputChange('lowBirthWeightIron2Months', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lowBirthWeightIron3Months" className="text-xs">3 months</Label>
                    <Input
                      id="lowBirthWeightIron3Months"
                      type="date"
                      value={formData.lowBirthWeightIron3Months}
                      onChange={(e) => handleInputChange('lowBirthWeightIron3Months', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Immunization Section */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Immunization</h4>
                
                {/* DPT-HiB-HepB */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-gray-700">DPT-HiB-HepB</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-blue-200">
                    <div className="space-y-2">
                      <Label htmlFor="dptHibHepB1stDose" className="text-xs">1st dose (1 1/2 months)</Label>
                      <Input
                        id="dptHibHepB1stDose"
                        type="date"
                        value={formData.dptHibHepB1stDose}
                        onChange={(e) => handleInputChange('dptHibHepB1stDose', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dptHibHepB2ndDose" className="text-xs">2nd dose (2 1/2 months)</Label>
                      <Input
                        id="dptHibHepB2ndDose"
                        type="date"
                        value={formData.dptHibHepB2ndDose}
                        onChange={(e) => handleInputChange('dptHibHepB2ndDose', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dptHibHepB3rdDose" className="text-xs">3rd dose (3 1/2 months)</Label>
                      <Input
                        id="dptHibHepB3rdDose"
                        type="date"
                        value={formData.dptHibHepB3rdDose}
                        onChange={(e) => handleInputChange('dptHibHepB3rdDose', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* OPV */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-gray-700">OPV (Oral Polio Vaccine)</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-green-200">
                    <div className="space-y-2">
                      <Label htmlFor="opv1stDose" className="text-xs">1st dose (1 1/2 months)</Label>
                      <Input
                        id="opv1stDose"
                        type="date"
                        value={formData.opv1stDose}
                        onChange={(e) => handleInputChange('opv1stDose', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="opv2ndDose" className="text-xs">2nd dose (2 1/2 months)</Label>
                      <Input
                        id="opv2ndDose"
                        type="date"
                        value={formData.opv2ndDose}
                        onChange={(e) => handleInputChange('opv2ndDose', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="opv3rdDose" className="text-xs">3rd dose (3 1/2 months)</Label>
                      <Input
                        id="opv3rdDose"
                        type="date"
                        value={formData.opv3rdDose}
                        onChange={(e) => handleInputChange('opv3rdDose', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* PCV */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-gray-700">PCV (Pneumococcal Conjugate Vaccine)</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-purple-200">
                    <div className="space-y-2">
                      <Label htmlFor="pcv1stDose" className="text-xs">1st dose (1 1/2 months)</Label>
                      <Input
                        id="pcv1stDose"
                        type="date"
                        value={formData.pcv1stDose}
                        onChange={(e) => handleInputChange('pcv1stDose', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pcv2ndDose" className="text-xs">2nd dose (2 1/2 months)</Label>
                      <Input
                        id="pcv2ndDose"
                        type="date"
                        value={formData.pcv2ndDose}
                        onChange={(e) => handleInputChange('pcv2ndDose', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pcv3rdDose" className="text-xs">3rd dose (3 1/2 months)</Label>
                      <Input
                        id="pcv3rdDose"
                        type="date"
                        value={formData.pcv3rdDose}
                        onChange={(e) => handleInputChange('pcv3rdDose', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* IPV */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-gray-700">IPV (Inactivated Polio Vaccine)</Label>
                  <div className="pl-4 border-l-2 border-orange-200">
                    <div className="space-y-2 max-w-64">
                      <Label htmlFor="ipv3rdDose" className="text-xs">3 1/2 months</Label>
                      <Input
                        id="ipv3rdDose"
                        type="date"
                        value={formData.ipv3rdDose}
                        onChange={(e) => handleInputChange('ipv3rdDose', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Exclusive Breastfeeding Section */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900">Exclusive Breastfeeding (EBF)</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    During the following immunization visits of the child at 1 1/2, 2 1/2 and 3 1/2 months old (or at 4-5 mos.), 
                    ask the mother if the child continues to be exclusively breastfed. Write Y if still EBF or N if no longer EBF 
                    then write the date below when the infant was assessed.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-4 border-l-2 border-pink-200">
                  <div className="space-y-4">
                    <Label className="text-sm font-medium">1 1/2 months</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label htmlFor="ebf1_5MonthsStatus" className="text-xs">EBF Status</Label>
                        <Select value={formData.ebf1_5MonthsStatus} onValueChange={(value) => handleInputChange('ebf1_5MonthsStatus', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Y/N" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Y">Y: Still EBF</SelectItem>
                            <SelectItem value="N">N: No longer EBF</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ebf1_5MonthsDate" className="text-xs">Assessment Date</Label>
                        <Input
                          id="ebf1_5MonthsDate"
                          type="date"
                          value={formData.ebf1_5MonthsDate}
                          onChange={(e) => handleInputChange('ebf1_5MonthsDate', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-medium">2 1/2 months</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label htmlFor="ebf2_5MonthsStatus" className="text-xs">EBF Status</Label>
                        <Select value={formData.ebf2_5MonthsStatus} onValueChange={(value) => handleInputChange('ebf2_5MonthsStatus', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Y/N" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Y">Y: Still EBF</SelectItem>
                            <SelectItem value="N">N: No longer EBF</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ebf2_5MonthsDate" className="text-xs">Assessment Date</Label>
                        <Input
                          id="ebf2_5MonthsDate"
                          type="date"
                          value={formData.ebf2_5MonthsDate}
                          onChange={(e) => handleInputChange('ebf2_5MonthsDate', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-medium">3 1/2 months</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label htmlFor="ebf3_5MonthsStatus" className="text-xs">EBF Status</Label>
                        <Select value={formData.ebf3_5MonthsStatus} onValueChange={(value) => handleInputChange('ebf3_5MonthsStatus', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Y/N" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Y">Y: Still EBF</SelectItem>
                            <SelectItem value="N">N: No longer EBF</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ebf3_5MonthsDate" className="text-xs">Assessment Date</Label>
                        <Input
                          id="ebf3_5MonthsDate"
                          type="date"
                          value={formData.ebf3_5MonthsDate}
                          onChange={(e) => handleInputChange('ebf3_5MonthsDate', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-medium">4-5 months</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label htmlFor="ebf4_5MonthsStatus" className="text-xs">EBF Status</Label>
                        <Select value={formData.ebf4_5MonthsStatus} onValueChange={(value) => handleInputChange('ebf4_5MonthsStatus', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Y/N" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Y">Y: Still EBF</SelectItem>
                            <SelectItem value="N">N: No longer EBF</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ebf4_5MonthsDate" className="text-xs">Assessment Date</Label>
                        <Input
                          id="ebf4_5MonthsDate"
                          type="date"
                          value={formData.ebf4_5MonthsDate}
                          onChange={(e) => handleInputChange('ebf4_5MonthsDate', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 6-11 Months Old Tracking */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>6-11 Months Old Tracking</CardTitle>
              <CardDescription>
                Nutritional status, complementary feeding, vitamin supplementation, and immunization monitoring for infants 6-11 months old
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Nutritional Status Assessment Section (6-11 months) */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Nutritional Status Assessment (6-11 months)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-orange-200">
                  <div className="space-y-2">
                    <Label htmlFor="nutritional6_11AgeInMonths" className="text-xs">Age in months</Label>
                    <Input
                      id="nutritional6_11AgeInMonths"
                      type="number"
                      step="0.1"
                      value={formData.nutritional6_11AgeInMonths}
                      onChange={(e) => handleInputChange('nutritional6_11AgeInMonths', e.target.value)}
                      placeholder="e.g., 8.5"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional6_11Status" className="text-xs">Nutritional Status</Label>
                    <Select value={formData.nutritional6_11Status} onValueChange={(value) => handleInputChange('nutritional6_11Status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="N">N: Normal</SelectItem>
                        <SelectItem value="S">S: Stunted</SelectItem>
                        <SelectItem value="W-MAM">W-MAM: Wasted-MAM</SelectItem>
                        <SelectItem value="W-SAM">W-SAM: Wasted-SAM</SelectItem>
                        <SelectItem value="O">O: Obese/Overweight</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">S=stunted W-MAM=wasted-MAM W-SAM=wasted-SAM O=obese/overweight N=normal</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional6_11Length" className="text-xs">Length (cm)</Label>
                    <Input
                      id="nutritional6_11Length"
                      type="number"
                      step="0.1"
                      value={formData.nutritional6_11Length}
                      onChange={(e) => handleInputChange('nutritional6_11Length', e.target.value)}
                      placeholder="e.g., 68.5"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional6_11LengthDate" className="text-xs">Date taken (Length)</Label>
                    <Input
                      id="nutritional6_11LengthDate"
                      type="date"
                      value={formData.nutritional6_11LengthDate}
                      onChange={(e) => handleInputChange('nutritional6_11LengthDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional6_11Weight" className="text-xs">Weight (kg)</Label>
                    <Input
                      id="nutritional6_11Weight"
                      type="number"
                      step="0.1"
                      value={formData.nutritional6_11Weight}
                      onChange={(e) => handleInputChange('nutritional6_11Weight', e.target.value)}
                      placeholder="e.g., 8.2"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional6_11WeightDate" className="text-xs">Date taken (Weight)</Label>
                    <Input
                      id="nutritional6_11WeightDate"
                      type="date"
                      value={formData.nutritional6_11WeightDate}
                      onChange={(e) => handleInputChange('nutritional6_11WeightDate', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Exclusively Breastfed up to 6 months */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Exclusively Breastfed up to 6 months</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-purple-200">
                  <div className="space-y-2">
                    <Label htmlFor="ebfUpTo6Months" className="text-xs">Was the child exclusively breastfed up to 6 months?</Label>
                    <Select value={formData.ebfUpTo6Months} onValueChange={(value) => handleInputChange('ebfUpTo6Months', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Y/N" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Y">Y: Yes</SelectItem>
                        <SelectItem value="N">N: No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ebfUpTo6MonthsDate" className="text-xs">Date assessed</Label>
                    <Input
                      id="ebfUpTo6MonthsDate"
                      type="date"
                      value={formData.ebfUpTo6MonthsDate}
                      onChange={(e) => handleInputChange('ebfUpTo6MonthsDate', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Introduction of Complementary Feeding */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Introduction of Complementary Feeding at 6 months old</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-teal-200">
                  <div className="space-y-2">
                    <Label htmlFor="complementaryFeedingIntroduced" className="text-xs">Complementary feeding introduced at 6 months?</Label>
                    <Select value={formData.complementaryFeedingIntroduced} onValueChange={(value) => handleInputChange('complementaryFeedingIntroduced', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Y/N" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Y">Y: Yes</SelectItem>
                        <SelectItem value="N">N: No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="complementaryFeedingType" className="text-xs">Breastfeeding Status</Label>
                    <Select value={formData.complementaryFeedingType} onValueChange={(value) => handleInputChange('complementaryFeedingType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1: With continuous breastfeeding</SelectItem>
                        <SelectItem value="2">2: No longer breastfeeding or never breastfed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Supplementation and Immunization */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Supplementation and Immunization</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-indigo-200">
                  <div className="space-y-2">
                    <Label htmlFor="vitaminADate" className="text-xs">Vitamin A (date given)</Label>
                    <Input
                      id="vitaminADate"
                      type="date"
                      value={formData.vitaminADate}
                      onChange={(e) => handleInputChange('vitaminADate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mnpDate" className="text-xs">MNP (date when 90 sachets given)</Label>
                    <Input
                      id="mnpDate"
                      type="date"
                      value={formData.mnpDate}
                      onChange={(e) => handleInputChange('mnpDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mmrDose1Date" className="text-xs">MMR Dose 1 at 9th month (date given)</Label>
                    <Input
                      id="mmrDose1Date"
                      type="date"
                      value={formData.mmrDose1Date}
                      onChange={(e) => handleInputChange('mmrDose1Date', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Birth and Mother Information */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Birth and Mother Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-green-200">
                  <div className="space-y-2">
                    <Label htmlFor="birthWeight" className="text-xs">Birth Weight (kg)</Label>
                    <Input
                      id="birthWeight"
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      value={formData.birthWeight}
                      onChange={(e) => handleInputChange('birthWeight', e.target.value)}
                      placeholder="e.g., 3.2"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birthPlace" className="text-xs">Birth Place</Label>
                    <Input
                      id="birthPlace"
                      type="text"
                      value={formData.birthPlace}
                      onChange={(e) => handleInputChange('birthPlace', e.target.value)}
                      placeholder="e.g., Hospital, Health Center, Home"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="attendedBy" className="text-xs">Attended By</Label>
                    <Input
                      id="attendedBy"
                      type="text"
                      value={formData.attendedBy}
                      onChange={(e) => handleInputChange('attendedBy', e.target.value)}
                      placeholder="e.g., Doctor, Midwife, TBA"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guardianName" className="text-xs">Guardian Name</Label>
                    <Input
                      id="guardianName"
                      type="text"
                      value={formData.guardianName}
                      onChange={(e) => handleInputChange('guardianName', e.target.value)}
                      placeholder="e.g., Maria Santos"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="guardianPhone" className="text-xs">Guardian Phone</Label>
                    <Input
                      id="guardianPhone"
                      type="tel"
                      value={formData.guardianPhone}
                      onChange={(e) => handleInputChange('guardianPhone', e.target.value)}
                      placeholder="e.g., +63 912 345 6789"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 12 Months Old Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>12 Months Old Tracking</CardTitle>
              <CardDescription>
                Nutritional status assessment and immunization monitoring for 12-month-old infants
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Nutritional Status Assessment Section (12 months) */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Nutritional Status Assessment (12 months)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-cyan-200">
                  <div className="space-y-2">
                    <Label htmlFor="nutritional12AgeInMonths" className="text-xs">Age in months</Label>
                    <Input
                      id="nutritional12AgeInMonths"
                      type="number"
                      step="0.1"
                      value={formData.nutritional12AgeInMonths}
                      onChange={(e) => handleInputChange('nutritional12AgeInMonths', e.target.value)}
                      placeholder="e.g., 12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional12Status" className="text-xs">Nutritional Status</Label>
                    <Select value={formData.nutritional12Status} onValueChange={(value) => handleInputChange('nutritional12Status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="N">N: Normal</SelectItem>
                        <SelectItem value="S">S: Stunted</SelectItem>
                        <SelectItem value="W-MAM">W-MAM: Wasted-MAM</SelectItem>
                        <SelectItem value="W-SAM">W-SAM: Wasted-SAM</SelectItem>
                        <SelectItem value="O">O: Obese/Overweight</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">S=stunted W-MAM=wasted-MAM W-SAM=wasted-SAM O=obese/overweight N=normal</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional12Length" className="text-xs">Length (cm)</Label>
                    <Input
                      id="nutritional12Length"
                      type="number"
                      step="0.1"
                      value={formData.nutritional12Length}
                      onChange={(e) => handleInputChange('nutritional12Length', e.target.value)}
                      placeholder="e.g., 75.5"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional12LengthDate" className="text-xs">Date taken (Length)</Label>
                    <Input
                      id="nutritional12LengthDate"
                      type="date"
                      value={formData.nutritional12LengthDate}
                      onChange={(e) => handleInputChange('nutritional12LengthDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional12Weight" className="text-xs">Weight (kg)</Label>
                    <Input
                      id="nutritional12Weight"
                      type="number"
                      step="0.1"
                      value={formData.nutritional12Weight}
                      onChange={(e) => handleInputChange('nutritional12Weight', e.target.value)}
                      placeholder="e.g., 9.5"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional12WeightDate" className="text-xs">Date taken (Weight)</Label>
                    <Input
                      id="nutritional12WeightDate"
                      type="date"
                      value={formData.nutritional12WeightDate}
                      onChange={(e) => handleInputChange('nutritional12WeightDate', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Immunization */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Immunization</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-pink-200">
                  <div className="space-y-2">
                    <Label htmlFor="mmrDose2Date" className="text-xs">MMR Dose 2 at 12th month (date given)</Label>
                    <Input
                      id="mmrDose2Date"
                      type="date"
                      value={formData.mmrDose2Date}
                      onChange={(e) => handleInputChange('mmrDose2Date', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ficDate" className="text-xs">FIC (Fully Immunized Child) - Date</Label>
                    <Input
                      id="ficDate"
                      type="date"
                      value={formData.ficDate}
                      onChange={(e) => handleInputChange('ficDate', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 12-23 Months Old Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>12-23 Months Old Tracking</CardTitle>
              <CardDescription>
                CIC status, nutritional assessment, vitamin supplementation, and deworming services for children 12-23 months old
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* CIC and Nutritional Status */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">CIC and Nutritional Status</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-blue-200">
                  <div className="space-y-2">
                    <Label htmlFor="cicDate" className="text-xs">CIC (Completely Immunized Child) - Date</Label>
                    <Input
                      id="cicDate"
                      type="date"
                      value={formData.cicDate}
                      onChange={(e) => handleInputChange('cicDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional12_23Status" className="text-xs">Nutritional Status</Label>
                    <Select value={formData.nutritional12_23Status} onValueChange={(value) => handleInputChange('nutritional12_23Status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="N">N: Normal</SelectItem>
                        <SelectItem value="S">S: Stunted</SelectItem>
                        <SelectItem value="W-MAM">W-MAM: Wasted-MAM</SelectItem>
                        <SelectItem value="W-SAM">W-SAM: Wasted-SAM</SelectItem>
                        <SelectItem value="O">O: Obese/Overweight</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">S=stunted W-MAM=wasted-MAM W-SAM=wasted-SAM O=obese/overweight N=normal</p>
                  </div>
                </div>
              </div>

              {/* Nutrition Services - Micronutrient Supplementation */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Nutrition Services - Micronutrient Supplementation</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-yellow-200">
                  <div className="space-y-2">
                    <Label htmlFor="mnp180SachetsDate" className="text-xs">MNP (date when 180 sachets given)</Label>
                    <Input
                      id="mnp180SachetsDate"
                      type="date"
                      value={formData.mnp180SachetsDate}
                      onChange={(e) => handleInputChange('mnp180SachetsDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vitaminA12_23_1stDose" className="text-xs">Vitamin A - 1st Dose (date given)</Label>
                    <Input
                      id="vitaminA12_23_1stDose"
                      type="date"
                      value={formData.vitaminA12_23_1stDose}
                      onChange={(e) => handleInputChange('vitaminA12_23_1stDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vitaminA12_23_2ndDose" className="text-xs">Vitamin A - 2nd Dose (date given)</Label>
                    <Input
                      id="vitaminA12_23_2ndDose"
                      type="date"
                      value={formData.vitaminA12_23_2ndDose}
                      onChange={(e) => handleInputChange('vitaminA12_23_2ndDose', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Deworming Services */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Deworming Services</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-green-200">
                  <div className="space-y-2">
                    <Label htmlFor="deworming12_23_1stDose" className="text-xs">1st Dose (date given)</Label>
                    <Input
                      id="deworming12_23_1stDose"
                      type="date"
                      value={formData.deworming12_23_1stDose}
                      onChange={(e) => handleInputChange('deworming12_23_1stDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deworming12_23_2ndDose" className="text-xs">2nd Dose (date given)</Label>
                    <Input
                      id="deworming12_23_2ndDose"
                      type="date"
                      value={formData.deworming12_23_2ndDose}
                      onChange={(e) => handleInputChange('deworming12_23_2ndDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deworming12_23_Complete" className="text-xs">Child given 2 doses of deworming drug</Label>
                    <div className="flex items-center space-x-2 pt-2">
                      <Checkbox
                        id="deworming12_23_Complete"
                        checked={formData.deworming12_23_Complete}
                        onCheckedChange={(checked) => handleInputChange('deworming12_23_Complete', checked as boolean)}
                      />
                      <Label htmlFor="deworming12_23_Complete" className="text-sm font-normal">
                        Complete (✓)
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 24-35 Months Old Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>24-35 Months Old Tracking</CardTitle>
              <CardDescription>
                CIC status, nutritional assessment, vitamin supplementation, and deworming services for children 24-35 months old
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* CIC and Nutritional Status */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">CIC and Nutritional Status</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-blue-200">
                  <div className="space-y-2">
                    <Label htmlFor="cic24_35Date" className="text-xs">CIC (Completely Immunized Child) - Date</Label>
                    <Input
                      id="cic24_35Date"
                      type="date"
                      value={formData.cic24_35Date}
                      onChange={(e) => handleInputChange('cic24_35Date', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional24_35Status" className="text-xs">Nutritional Status</Label>
                    <Select value={formData.nutritional24_35Status} onValueChange={(value) => handleInputChange('nutritional24_35Status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="N">N: Normal</SelectItem>
                        <SelectItem value="S">S: Stunted</SelectItem>
                        <SelectItem value="W-MAM">W-MAM: Wasted-MAM</SelectItem>
                        <SelectItem value="W-SAM">W-SAM: Wasted-SAM</SelectItem>
                        <SelectItem value="O">O: Obese/Overweight</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">S=stunted W-MAM=wasted-MAM W-SAM=wasted-SAM O=obese/overweight N=normal</p>
                  </div>
                </div>
              </div>

              {/* Nutrition Services - Micronutrient Supplementation */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Nutrition Services - Micronutrient Supplementation</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-yellow-200">
                  <div className="space-y-2">
                    <Label htmlFor="mnp24_35_180SachetsDate" className="text-xs">MNP (date when 180 sachets given)</Label>
                    <Input
                      id="mnp24_35_180SachetsDate"
                      type="date"
                      value={formData.mnp24_35_180SachetsDate}
                      onChange={(e) => handleInputChange('mnp24_35_180SachetsDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vitaminA24_35_1stDose" className="text-xs">Vitamin A - 1st Dose (date given)</Label>
                    <Input
                      id="vitaminA24_35_1stDose"
                      type="date"
                      value={formData.vitaminA24_35_1stDose}
                      onChange={(e) => handleInputChange('vitaminA24_35_1stDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vitaminA24_35_2ndDose" className="text-xs">Vitamin A - 2nd Dose (date given)</Label>
                    <Input
                      id="vitaminA24_35_2ndDose"
                      type="date"
                      value={formData.vitaminA24_35_2ndDose}
                      onChange={(e) => handleInputChange('vitaminA24_35_2ndDose', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Deworming Services */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Deworming Services</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-green-200">
                  <div className="space-y-2">
                    <Label htmlFor="deworming24_35_1stDose" className="text-xs">1st Dose (date given)</Label>
                    <Input
                      id="deworming24_35_1stDose"
                      type="date"
                      value={formData.deworming24_35_1stDose}
                      onChange={(e) => handleInputChange('deworming24_35_1stDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deworming24_35_2ndDose" className="text-xs">2nd Dose (date given)</Label>
                    <Input
                      id="deworming24_35_2ndDose"
                      type="date"
                      value={formData.deworming24_35_2ndDose}
                      onChange={(e) => handleInputChange('deworming24_35_2ndDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deworming24_35_Complete" className="text-xs">Child given 2 doses of deworming drug</Label>
                    <div className="flex items-center space-x-2 pt-2">
                      <Checkbox
                        id="deworming24_35_Complete"
                        checked={formData.deworming24_35_Complete}
                        onCheckedChange={(checked) => handleInputChange('deworming24_35_Complete', checked as boolean)}
                      />
                      <Label htmlFor="deworming24_35_Complete" className="text-sm font-normal">
                        Complete (✓)
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 36-47 Months Old Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>36-47 Months Old Tracking</CardTitle>
              <CardDescription>
                CIC status, nutritional assessment, vitamin supplementation, and deworming services for children 36-47 months old
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* CIC and Nutritional Status */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">CIC and Nutritional Status</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-blue-200">
                  <div className="space-y-2">
                    <Label htmlFor="cic36_47Date" className="text-xs">CIC (Completely Immunized Child) - Date</Label>
                    <Input
                      id="cic36_47Date"
                      type="date"
                      value={formData.cic36_47Date}
                      onChange={(e) => handleInputChange('cic36_47Date', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional36_47Status" className="text-xs">Nutritional Status</Label>
                    <Select value={formData.nutritional36_47Status} onValueChange={(value) => handleInputChange('nutritional36_47Status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="N">N: Normal</SelectItem>
                        <SelectItem value="S">S: Stunted</SelectItem>
                        <SelectItem value="W-MAM">W-MAM: Wasted-MAM</SelectItem>
                        <SelectItem value="W-SAM">W-SAM: Wasted-SAM</SelectItem>
                        <SelectItem value="O">O: Obese/Overweight</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">S=stunted W-MAM=wasted-MAM W-SAM=wasted-SAM O=obese/overweight N=normal</p>
                  </div>
                </div>
              </div>

              {/* Nutrition Services - Micronutrient Supplementation */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Nutrition Services - Micronutrient Supplementation</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-yellow-200">
                  <div className="space-y-2">
                    <Label htmlFor="mnp36_47_180SachetsDate" className="text-xs">MNP (date when 180 sachets given)</Label>
                    <Input
                      id="mnp36_47_180SachetsDate"
                      type="date"
                      value={formData.mnp36_47_180SachetsDate}
                      onChange={(e) => handleInputChange('mnp36_47_180SachetsDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vitaminA36_47_1stDose" className="text-xs">Vitamin A - 1st Dose (date given)</Label>
                    <Input
                      id="vitaminA36_47_1stDose"
                      type="date"
                      value={formData.vitaminA36_47_1stDose}
                      onChange={(e) => handleInputChange('vitaminA36_47_1stDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vitaminA36_47_2ndDose" className="text-xs">Vitamin A - 2nd Dose (date given)</Label>
                    <Input
                      id="vitaminA36_47_2ndDose"
                      type="date"
                      value={formData.vitaminA36_47_2ndDose}
                      onChange={(e) => handleInputChange('vitaminA36_47_2ndDose', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Deworming Services */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Deworming Services</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-green-200">
                  <div className="space-y-2">
                    <Label htmlFor="deworming36_47_1stDose" className="text-xs">1st Dose (date given)</Label>
                    <Input
                      id="deworming36_47_1stDose"
                      type="date"
                      value={formData.deworming36_47_1stDose}
                      onChange={(e) => handleInputChange('deworming36_47_1stDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deworming36_47_2ndDose" className="text-xs">2nd Dose (date given)</Label>
                    <Input
                      id="deworming36_47_2ndDose"
                      type="date"
                      value={formData.deworming36_47_2ndDose}
                      onChange={(e) => handleInputChange('deworming36_47_2ndDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deworming36_47_Complete" className="text-xs">Child given 2 doses of deworming drug</Label>
                    <div className="flex items-center space-x-2 pt-2">
                      <Checkbox
                        id="deworming36_47_Complete"
                        checked={formData.deworming36_47_Complete}
                        onCheckedChange={(checked) => handleInputChange('deworming36_47_Complete', checked as boolean)}
                      />
                      <Label htmlFor="deworming36_47_Complete" className="text-sm font-normal">
                        Complete (✓)
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 48-59 Months Old Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>48-59 Months Old Tracking</CardTitle>
              <CardDescription>
                CIC status, nutritional assessment, vitamin supplementation, and deworming services for children 48-59 months old
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* CIC and Nutritional Status */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">CIC and Nutritional Status</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-blue-200">
                  <div className="space-y-2">
                    <Label htmlFor="cic48_59Date" className="text-xs">CIC (Completely Immunized Child) - Date</Label>
                    <Input
                      id="cic48_59Date"
                      type="date"
                      value={formData.cic48_59Date}
                      onChange={(e) => handleInputChange('cic48_59Date', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nutritional48_59Status" className="text-xs">Nutritional Status</Label>
                    <Select value={formData.nutritional48_59Status} onValueChange={(value) => handleInputChange('nutritional48_59Status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="N">N: Normal</SelectItem>
                        <SelectItem value="S">S: Stunted</SelectItem>
                        <SelectItem value="W-MAM">W-MAM: Wasted-MAM</SelectItem>
                        <SelectItem value="W-SAM">W-SAM: Wasted-SAM</SelectItem>
                        <SelectItem value="O">O: Obese/Overweight</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">S=stunted W-MAM=wasted-MAM W-SAM=wasted-SAM O=obese/overweight N=normal</p>
                  </div>
                </div>
              </div>

              {/* Nutrition Services - Micronutrient Supplementation */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Nutrition Services - Micronutrient Supplementation</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-yellow-200">
                  <div className="space-y-2">
                    <Label htmlFor="mnp48_59_180SachetsDate" className="text-xs">MNP (date when 180 sachets given)</Label>
                    <Input
                      id="mnp48_59_180SachetsDate"
                      type="date"
                      value={formData.mnp48_59_180SachetsDate}
                      onChange={(e) => handleInputChange('mnp48_59_180SachetsDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vitaminA48_59_1stDose" className="text-xs">Vitamin A - 1st Dose (date given)</Label>
                    <Input
                      id="vitaminA48_59_1stDose"
                      type="date"
                      value={formData.vitaminA48_59_1stDose}
                      onChange={(e) => handleInputChange('vitaminA48_59_1stDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vitaminA48_59_2ndDose" className="text-xs">Vitamin A - 2nd Dose (date given)</Label>
                    <Input
                      id="vitaminA48_59_2ndDose"
                      type="date"
                      value={formData.vitaminA48_59_2ndDose}
                      onChange={(e) => handleInputChange('vitaminA48_59_2ndDose', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Deworming Services */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Deworming Services</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-green-200">
                  <div className="space-y-2">
                    <Label htmlFor="deworming48_59_1stDose" className="text-xs">1st Dose (date given)</Label>
                    <Input
                      id="deworming48_59_1stDose"
                      type="date"
                      value={formData.deworming48_59_1stDose}
                      onChange={(e) => handleInputChange('deworming48_59_1stDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deworming48_59_2ndDose" className="text-xs">2nd Dose (date given)</Label>
                    <Input
                      id="deworming48_59_2ndDose"
                      type="date"
                      value={formData.deworming48_59_2ndDose}
                      onChange={(e) => handleInputChange('deworming48_59_2ndDose', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deworming48_59_Complete" className="text-xs">Child given 2 doses of deworming drug</Label>
                    <div className="flex items-center space-x-2 pt-2">
                      <Checkbox
                        id="deworming48_59_Complete"
                        checked={formData.deworming48_59_Complete}
                        onCheckedChange={(checked) => handleInputChange('deworming48_59_Complete', checked as boolean)}
                      />
                      <Label htmlFor="deworming48_59_Complete" className="text-sm font-normal">
                        Complete (✓)
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-4 pt-6 border-t">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}