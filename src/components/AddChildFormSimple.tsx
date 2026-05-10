import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import { Child, Household } from '../App';

interface AddChildFormSimpleProps {
  onAddChild: (child: Omit<Child, 'id' | 'registrationDate' | 'healthRecords' | 'immunizations' | 'nutritionRecords' | 'notes'>) => Promise<void>;
  onCancel: () => void;
  households: Household[];
}

export function AddChildFormSimple({ onAddChild, onCancel, households }: AddChildFormSimpleProps) {
  const [formData, setFormData] = useState({
    householdId: 'none',
    familySerialNumber: '',
    firstName: '',
    lastName: '',
    middleInitial: '',
    dateOfBirth: '',
    gender: '' as 'male' | 'female' | '',
    motherFirstName: '',
    motherLastName: '',
    motherMiddleInitial: '',
    address: '',
    seStatus: '' as 'NHTS' | 'Non-NHTS' | '',

    tt2Td2Given: false,
    tt3Td3ToTt5Td5Given: false,
    // Newborn tracking fields
    lengthAtBirth: '',
    weightAtBirth: '',
    birthWeightStatus: '' as 'L' | 'N' | 'U' | '',
    breastfeedingInitiatedDate: '',
    bcgImmunizationDate: '',
    hepaBbdImmunizationDate: '',
    // 1-3 months nutritional status tracking
    nutritionalAgeInMonths: '',
    nutritionalLength: '',
    nutritionalLengthDate: '',
    nutritionalWeight: '',
    nutritionalWeightDate: '',
    nutritionalStatus: '' as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N' | '',
    // Low birth weight given iron
    lowBirthWeightIron1Month: '',
    lowBirthWeightIron2Months: '',
    lowBirthWeightIron3Months: '',
    // 1-3 months immunization tracking
    dptHibHepB1stDose: '',
    dptHibHepB2ndDose: '',
    dptHibHepB3rdDose: '',
    opv1stDose: '',
    opv2ndDose: '',
    opv3rdDose: '',
    pcv1stDose: '',
    pcv2ndDose: '',
    pcv3rdDose: '',
    ipv3rdDose: '',
    // Exclusive breastfeeding tracking
    ebf1_5MonthsStatus: '' as 'Y' | 'N' | '',
    ebf1_5MonthsDate: '',
    ebf2_5MonthsStatus: '' as 'Y' | 'N' | '',
    ebf2_5MonthsDate: '',
    ebf3_5MonthsStatus: '' as 'Y' | 'N' | '',
    ebf3_5MonthsDate: '',
    ebf4_5MonthsStatus: '' as 'Y' | 'N' | '',
    ebf4_5MonthsDate: '',
    // 6-11 months old tracking
    nutritional6_11AgeInMonths: '',
    nutritional6_11Length: '',
    nutritional6_11LengthDate: '',
    nutritional6_11Weight: '',
    nutritional6_11WeightDate: '',
    nutritional6_11Status: '' as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N' | '',
    ebfUpTo6Months: '' as 'Y' | 'N' | '',
    ebfUpTo6MonthsDate: '',
    complementaryFeedingIntroduced: '' as 'Y' | 'N' | '',
    complementaryFeedingType: '' as '1' | '2' | '',
    vitaminADate: '',
    mnpDate: '',
    mmrDose1Date: '',
    // Birth and Mother Information
    birthWeight: '',
    birthPlace: '',
    attendedBy: '',
    guardianName: '',
    guardianPhone: '',
    // 12 months old tracking
    nutritional12AgeInMonths: '',
    nutritional12Length: '',
    nutritional12LengthDate: '',
    nutritional12Weight: '',
    nutritional12WeightDate: '',
    nutritional12Status: '' as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N' | '',
    mmrDose2Date: '',
    ficDate: '',
    // 12-23 months old tracking
    cicDate: '',
    nutritional12_23Status: '' as 'S' | 'W-MAM' | 'W-SAM' | 'O' | 'N' | '',
    mnp180SachetsDate: '',
    vitaminA12_23_1stDose: '',
    vitaminA12_23_2ndDose: '',
    deworming12_23_1stDose: '',
    deworming12_23_2ndDose: '',
    deworming12_23_Complete: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // No validation - all fields are optional
    
    try {
      const childData = {
        householdId: formData.householdId && formData.householdId !== 'none' ? formData.householdId : undefined,
        familySerialNumber: formData.familySerialNumber || undefined,
        firstName: formData.firstName || 'Not specified',
        lastName: formData.lastName || 'Not specified',
        middleInitial: formData.middleInitial || undefined,
        dateOfBirth: formData.dateOfBirth || new Date().toISOString().split('T')[0],
        gender: (formData.gender as 'male' | 'female') || 'male',
        motherFirstName: formData.motherFirstName || 'Not specified',
        motherLastName: formData.motherLastName || 'Not specified',
        motherMiddleInitial: formData.motherMiddleInitial || undefined,
        address: formData.address || 'Not specified',
        seStatus: (formData.seStatus as 'NHTS' | 'Non-NHTS') || 'Non-NHTS',
        cpab: formData.tt2Td2Given || formData.tt3Td3ToTt5Td5Given,
        tt2Td2Given: formData.tt2Td2Given,
        tt3Td3ToTt5Td5Given: formData.tt3Td3ToTt5Td5Given,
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
        // Birth and Mother Information
        birthWeight: formData.birthWeight ? parseFloat(formData.birthWeight) : undefined,
        birthPlace: formData.birthPlace || undefined,
        attendedBy: formData.attendedBy || undefined,
        guardianName: formData.guardianName || undefined,
        guardianPhone: formData.guardianPhone || undefined,
        // 12 months old tracking
        nutritional12AgeInMonths: formData.nutritional12AgeInMonths ? Number(formData.nutritional12AgeInMonths) : undefined,
        nutritional12Length: formData.nutritional12Length ? Number(formData.nutritional12Length) : undefined,
        nutritional12LengthDate: formData.nutritional12LengthDate || undefined,
        nutritional12Weight: formData.nutritional12Weight ? Number(formData.nutritional12Weight) : undefined,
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
        deworming12_23_Complete: formData.deworming12_23_Complete || false
      };

      // Call parent callback and wait for persistence
      await onAddChild(childData);
    } catch (error: any) {
      toast.error(error.message || 'Failed to save child record. Please try again.');
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleHouseholdChange = (householdId: string) => {
    if (householdId === 'none') {
      // Clear household-related fields when no household is selected
      setFormData(prev => ({
        ...prev,
        householdId: '',
        familySerialNumber: '',
        address: prev.address // Keep existing address if manually entered
      }));
    } else {
      const household = households.find(h => h.id === householdId);
      if (household) {
        const childrenCount = household.members.filter(m => m.isChild).length;
        const serialNumber = `${household.householdId}-${String(childrenCount + 1).padStart(3, '0')}`;
        setFormData(prev => ({
          ...prev,
          householdId,
          familySerialNumber: serialNumber,
          address: household.address
        }));
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onCancel} className="p-2">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Register New Child</h2>
          <p className="text-gray-600">Add a new child to the Target Client List</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>All fields are optional - enter only the information you have available</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="householdId">Household (optional)</Label>
                <Select value={formData.householdId} onValueChange={handleHouseholdChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select household (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No household (independent registration)</SelectItem>
                    {households.map((household) => (
                      <SelectItem key={household.id} value={household.id}>
                        {household.householdId} - {household.familyHead}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="familySerialNumber">Family Serial Number (Auto-generated)</Label>
                <Input
                  id="familySerialNumber"
                  value={formData.familySerialNumber}
                  readOnly
                  disabled
                  placeholder="Auto-generated based on household"
                  className="bg-gray-100 cursor-not-allowed"
                />
                <p className="text-xs text-gray-600">Automatically assigned based on your household selection</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  placeholder="Enter first name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  placeholder="Enter last name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="middleInitial">Middle Initial</Label>
                <Input
                  id="middleInitial"
                  value={formData.middleInitial}
                  onChange={(e) => handleInputChange('middleInitial', e.target.value)}
                  placeholder="M.I."
                  maxLength={1}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Sex</Label>
                <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select sex" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Complete address"
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="seStatus">SE Status</Label>
              <Select value={formData.seStatus} onValueChange={(value) => handleInputChange('seStatus', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select SE Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NHTS">NHTS</SelectItem>
                  <SelectItem value="Non-NHTS">Non-NHTS</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Birth & Mother Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="motherFirstName">Mother's First Name</Label>
                <Input
                  id="motherFirstName"
                  value={formData.motherFirstName}
                  onChange={(e) => handleInputChange('motherFirstName', e.target.value)}
                  placeholder="Enter mother's first name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="motherLastName">Mother's Last Name</Label>
                <Input
                  id="motherLastName"
                  value={formData.motherLastName}
                  onChange={(e) => handleInputChange('motherLastName', e.target.value)}
                  placeholder="Enter mother's last name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="motherMiddleInitial">Mother's M.I.</Label>
                <Input
                  id="motherMiddleInitial"
                  value={formData.motherMiddleInitial}
                  onChange={(e) => handleInputChange('motherMiddleInitial', e.target.value)}
                  placeholder="M.I."
                  maxLength={1}
                />
              </div>
            </div>



            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Child Protected at Birth (CPAB)</Label>
                <p className="text-xs text-gray-500 mb-3">Counts should be consistent with Maternal TCL Livebirths</p>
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
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Newborn Tracking (0-28 days old)</CardTitle>
            <CardDescription>
              Specific data collection for newborn health monitoring
            </CardDescription>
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

        <Card>
          <CardHeader>
            <CardTitle>1-3 Months Old Tracking</CardTitle>
            <CardDescription>
              Nutritional status, immunization, and exclusive breastfeeding monitoring for infants 1-3 months old
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Nutritional Status Assessment Section */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Nutritional Status Assessment</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-amber-200">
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

        {/* 12 months old tracking */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">12 Months Old</CardTitle>
            <CardDescription>Nutritional status assessment and immunizations at 12 months</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Nutritional Status Assessment (12 months) */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Nutritional Status Assessment</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pl-4 border-l-2 border-purple-200">
                <div className="space-y-2">
                  <Label htmlFor="nutritional12AgeInMonths" className="text-xs">Age in months</Label>
                  <Input
                    id="nutritional12AgeInMonths"
                    type="number"
                    min="0"
                    max="24"
                    value={formData.nutritional12AgeInMonths}
                    onChange={(e) => handleInputChange('nutritional12AgeInMonths', e.target.value)}
                    placeholder="e.g., 12"
                  />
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
                    placeholder="e.g., 9.2"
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
                <div className="space-y-2">
                  <Label htmlFor="nutritional12Status" className="text-xs">Status</Label>
                  <Select value={formData.nutritional12Status} onValueChange={(value) => handleInputChange('nutritional12Status', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="S">S: Stunted</SelectItem>
                      <SelectItem value="W-MAM">W-MAM: Wasted-MAM</SelectItem>
                      <SelectItem value="W-SAM">W-SAM: Wasted-SAM</SelectItem>
                      <SelectItem value="O">O: Obese/overweight</SelectItem>
                      <SelectItem value="N">N: Normal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* MMR Dose 2 and FIC */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Immunizations</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-indigo-200">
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
                  <Label htmlFor="ficDate" className="text-xs">FIC (date given)</Label>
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

        {/* 12-23 months old tracking */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">12-23 Months Old</CardTitle>
            <CardDescription>Nutritional status, micronutrient supplementation, and deworming services</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* CIC and Nutritional Status */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Assessment and Status</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 border-l-2 border-green-200">
                <div className="space-y-2">
                  <Label htmlFor="cicDate" className="text-xs">CIC (date)</Label>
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
                      <SelectItem value="S">S: Stunted</SelectItem>
                      <SelectItem value="W-MAM">W-MAM: Wasted-MAM</SelectItem>
                      <SelectItem value="W-SAM">W-SAM: Wasted-SAM</SelectItem>
                      <SelectItem value="O">O: Obese/overweight</SelectItem>
                      <SelectItem value="N">N: Normal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Nutrition Services Micronutrient Supplementation */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Nutrition Services Micronutrient Supplementation</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-orange-200">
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
                  <Label htmlFor="vitaminA12_23_1stDose" className="text-xs">Vitamin A - 1st dose</Label>
                  <Input
                    id="vitaminA12_23_1stDose"
                    type="date"
                    value={formData.vitaminA12_23_1stDose}
                    onChange={(e) => handleInputChange('vitaminA12_23_1stDose', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vitaminA12_23_2ndDose" className="text-xs">Vitamin A - 2nd dose</Label>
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4 border-l-2 border-red-200">
                <div className="space-y-2">
                  <Label htmlFor="deworming12_23_1stDose" className="text-xs">1st dose (date given)</Label>
                  <Input
                    id="deworming12_23_1stDose"
                    type="date"
                    value={formData.deworming12_23_1stDose}
                    onChange={(e) => handleInputChange('deworming12_23_1stDose', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deworming12_23_2ndDose" className="text-xs">2nd dose (date given)</Label>
                  <Input
                    id="deworming12_23_2ndDose"
                    type="date"
                    value={formData.deworming12_23_2ndDose}
                    onChange={(e) => handleInputChange('deworming12_23_2ndDose', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deworming12_23_Complete" className="text-xs">Child Given 2 doses</Label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="deworming12_23_Complete"
                      checked={formData.deworming12_23_Complete || false}
                      onChange={(e) => handleInputChange('deworming12_23_Complete', e.target.checked)}
                      className="rounded border-gray-300"
                    />
                    <span className="text-xs text-gray-600">✓ Check if complete</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
            <UserPlus className="h-4 w-4 mr-2" />
            Register Child
          </Button>
        </div>
      </form>
    </div>
  );
}