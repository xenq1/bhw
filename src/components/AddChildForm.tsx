import { useState, useCallback, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { Child, Household } from '../App';

interface AddChildFormProps {
  onAddChild: (child: Omit<Child, 'id' | 'registrationDate' | 'healthRecords' | 'immunizations' | 'nutritionRecords' | 'notes'>) => void;
  onCancel: () => void;
  households: Household[];
}

export function AddChildForm({ onAddChild, onCancel, households }: AddChildFormProps) {
  const [formData, setFormData] = useState({
    householdId: '',
    familySerialNumber: '',
    firstName: '',
    lastName: '',
    middleInitial: '',
    dateOfBirth: '',
    gender: '' as 'male' | 'female' | '',
    birthWeight: '',
    birthPlace: '',
    attendedBy: '',
    guardianName: '',
    guardianPhone: '',
    motherFirstName: '',
    motherLastName: '',
    motherMiddleInitial: '',
    address: '',
    seStatus: '' as 'NHTS' | 'Non-NHTS' | '',
    cpab: false,
    tt2Td2Given: false,
    tt3Td3ToTt5Td5Given: false
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Auto-generate family serial number based on household selection
  const handleHouseholdChange = useCallback((householdId: string) => {
    const household = households.find(h => h.id === householdId);
    if (household) {
      const childrenInHousehold = household.members.filter(m => m.isChild).length;
      const serialNumber = `${household.householdId}-${String(childrenInHousehold + 1).padStart(3, '0')}`;
      setFormData(prev => ({
        ...prev,
        householdId,
        familySerialNumber: serialNumber,
        address: household.address
      }));
    }
  }, [households]);

  const validateForm = useCallback(() => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.householdId) {
      newErrors.householdId = 'Household is required';
    }

    if (!formData.familySerialNumber.trim()) {
      newErrors.familySerialNumber = 'Please select a household first (serial number is auto-generated)';
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      if (birthDate > today) {
        newErrors.dateOfBirth = 'Date of birth cannot be in the future';
      }
    }

    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }

    if (!formData.birthPlace.trim()) {
      newErrors.birthPlace = 'Birth place is required';
    }

    if (!formData.attendedBy.trim()) {
      newErrors.attendedBy = 'Attended by information is required';
    }

    if (!formData.guardianName.trim()) {
      newErrors.guardianName = 'Guardian name is required';
    }

    if (!formData.guardianPhone.trim()) {
      newErrors.guardianPhone = 'Guardian phone is required';
    } else if (!/^[\+]?[\d\s\-\(\)]+$/.test(formData.guardianPhone)) {
      newErrors.guardianPhone = 'Please enter a valid phone number';
    }

    if (!formData.motherFirstName.trim()) {
      newErrors.motherFirstName = 'Mother\'s first name is required';
    }

    if (!formData.motherLastName.trim()) {
      newErrors.motherLastName = 'Mother\'s last name is required';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.seStatus) {
      newErrors.seStatus = 'SE Status is required';
    }

    if (formData.birthWeight && (isNaN(Number(formData.birthWeight)) || Number(formData.birthWeight) <= 0)) {
      newErrors.birthWeight = 'Please enter a valid birth weight';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onAddChild({
        householdId: formData.householdId,
        familySerialNumber: formData.familySerialNumber.trim(),
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        middleInitial: formData.middleInitial.trim() || undefined,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender as 'male' | 'female',
        birthWeight: formData.birthWeight ? Number(formData.birthWeight) : undefined,
        birthPlace: formData.birthPlace.trim(),
        attendedBy: formData.attendedBy.trim(),
        guardianName: formData.guardianName.trim(),
        guardianPhone: formData.guardianPhone.trim(),
        motherFirstName: formData.motherFirstName.trim(),
        motherLastName: formData.motherLastName.trim(),
        motherMiddleInitial: formData.motherMiddleInitial.trim() || undefined,
        address: formData.address.trim(),
        seStatus: formData.seStatus as 'NHTS' | 'Non-NHTS',
        cpab: formData.cpab,
        tt2Td2Given: formData.tt2Td2Given,
        tt3Td3ToTt5Td5Given: formData.tt3Td3ToTt5Td5Given
      });
    }
  }, [formData, validateForm, onAddChild]);

  const handleInputChange = useCallback((field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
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
        {/* Household Information */}
        <Card>
          <CardHeader>
            <CardTitle>Household Information</CardTitle>
            <CardDescription>
              Select the household and family details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="householdId">Household *</Label>
                <Select
                  value={formData.householdId}
                  onValueChange={handleHouseholdChange}
                >
                  <SelectTrigger className={errors.householdId ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select household" />
                  </SelectTrigger>
                  <SelectContent>
                    {households.map((household) => (
                      <SelectItem key={household.id} value={household.id}>
                        {household.householdId} - {household.familyHead}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.householdId && (
                  <p className="text-sm text-red-600">{errors.householdId}</p>
                )}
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

            <div className="space-y-2">
              <Label htmlFor="address">Complete Address *</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Complete address"
                className={errors.address ? 'border-red-500' : ''}
                rows={2}
              />
              {errors.address && (
                <p className="text-sm text-red-600">{errors.address}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="seStatus">SE Status *</Label>
              <Select
                value={formData.seStatus}
                onValueChange={(value) => handleInputChange('seStatus', value)}
              >
                <SelectTrigger className={errors.seStatus ? 'border-red-500' : ''}>
                  <SelectValue placeholder="Select SE Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NHTS">1: NHTS</SelectItem>
                  <SelectItem value="Non-NHTS">2: Non-NHTS</SelectItem>
                </SelectContent>
              </Select>
              {errors.seStatus && (
                <p className="text-sm text-red-600">{errors.seStatus}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Child Information */}
        <Card>
          <CardHeader>
            <CardTitle>Child Information</CardTitle>
            <CardDescription>
              Complete child details and birth information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  placeholder="Enter first name"
                  className={errors.firstName ? 'border-red-500' : ''}
                />
                {errors.firstName && (
                  <p className="text-sm text-red-600">{errors.firstName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  placeholder="Enter last name"
                  className={errors.lastName ? 'border-red-500' : ''}
                />
                {errors.lastName && (
                  <p className="text-sm text-red-600">{errors.lastName}</p>
                )}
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
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  className={errors.dateOfBirth ? 'border-red-500' : ''}
                />
                {errors.dateOfBirth && (
                  <p className="text-sm text-red-600">{errors.dateOfBirth}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Sex *</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(value) => handleInputChange('gender', value)}
                >
                  <SelectTrigger className={errors.gender ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select sex" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
                {errors.gender && (
                  <p className="text-sm text-red-600">{errors.gender}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                {errors.birthWeight && (
                  <p className="text-sm text-red-600">{errors.birthWeight}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthPlace">Birth Place *</Label>
                <Input
                  id="birthPlace"
                  value={formData.birthPlace}
                  onChange={(e) => handleInputChange('birthPlace', e.target.value)}
                  placeholder="e.g., Rural Health Unit"
                  className={errors.birthPlace ? 'border-red-500' : ''}
                />
                {errors.birthPlace && (
                  <p className="text-sm text-red-600">{errors.birthPlace}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="attendedBy">Attended By *</Label>
                <Input
                  id="attendedBy"
                  value={formData.attendedBy}
                  onChange={(e) => handleInputChange('attendedBy', e.target.value)}
                  placeholder="e.g., Midwife, Doctor"
                  className={errors.attendedBy ? 'border-red-500' : ''}
                />
                {errors.attendedBy && (
                  <p className="text-sm text-red-600">{errors.attendedBy}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mother Information */}
        <Card>
          <CardHeader>
            <CardTitle>Mother Information</CardTitle>
            <CardDescription>
              Complete name of the mother and tetanus protection
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="motherFirstName">Mother's First Name *</Label>
                <Input
                  id="motherFirstName"
                  value={formData.motherFirstName}
                  onChange={(e) => handleInputChange('motherFirstName', e.target.value)}
                  placeholder="Enter mother's first name"
                  className={errors.motherFirstName ? 'border-red-500' : ''}
                />
                {errors.motherFirstName && (
                  <p className="text-sm text-red-600">{errors.motherFirstName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="motherLastName">Mother's Last Name *</Label>
                <Input
                  id="motherLastName"
                  value={formData.motherLastName}
                  onChange={(e) => handleInputChange('motherLastName', e.target.value)}
                  placeholder="Enter mother's last name"
                  className={errors.motherLastName ? 'border-red-500' : ''}
                />
                {errors.motherLastName && (
                  <p className="text-sm text-red-600">{errors.motherLastName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="motherMiddleInitial">Mother's Middle Initial</Label>
                <Input
                  id="motherMiddleInitial"
                  value={formData.motherMiddleInitial}
                  onChange={(e) => handleInputChange('motherMiddleInitial', e.target.value)}
                  placeholder="M.I."
                  maxLength={1}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <Label>Child Protected at Birth (CPAB)</Label>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="cpab"
                    checked={formData.cpab}
                    onCheckedChange={(checked) => handleInputChange('cpab', checked as boolean)}
                  />
                  <Label htmlFor="cpab" className="text-sm">
                    Child is protected at birth
                  </Label>
                </div>
              </div>

              <div className="space-y-3">
                <Label>TT2/Td2 Given</Label>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="tt2Td2Given"
                    checked={formData.tt2Td2Given}
                    onCheckedChange={(checked) => handleInputChange('tt2Td2Given', checked as boolean)}
                  />
                  <Label htmlFor="tt2Td2Given" className="text-sm">
                    TT2/Td2 given to mother a month prior to delivery (first-time mothers)
                  </Label>
                </div>
              </div>

              <div className="space-y-3">
                <Label>TT3/Td3 to TT5/Td5 Given</Label>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="tt3Td3ToTt5Td5Given"
                    checked={formData.tt3Td3ToTt5Td5Given}
                    onCheckedChange={(checked) => handleInputChange('tt3Td3ToTt5Td5Given', checked as boolean)}
                  />
                  <Label htmlFor="tt3Td3ToTt5Td5Given" className="text-sm">
                    TT3/Td3 to TT5/Td5 given to mother anytime prior to delivery
                  </Label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Guardian Information */}
        <Card>
          <CardHeader>
            <CardTitle>Guardian Information</CardTitle>
            <CardDescription>
              Guardian contact and care details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="guardianName">Guardian Full Name *</Label>
                <Input
                  id="guardianName"
                  value={formData.guardianName}
                  onChange={(e) => handleInputChange('guardianName', e.target.value)}
                  placeholder="Enter guardian's full name"
                  className={errors.guardianName ? 'border-red-500' : ''}
                />
                {errors.guardianName && (
                  <p className="text-sm text-red-600">{errors.guardianName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="guardianPhone">Guardian Phone Number *</Label>
                <Input
                  id="guardianPhone"
                  value={formData.guardianPhone}
                  onChange={(e) => handleInputChange('guardianPhone', e.target.value)}
                  placeholder="Enter phone number (e.g., +63 912 345 6789)"
                  className={errors.guardianPhone ? 'border-red-500' : ''}
                />
                {errors.guardianPhone && (
                  <p className="text-sm text-red-600">{errors.guardianPhone}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 pt-6">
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