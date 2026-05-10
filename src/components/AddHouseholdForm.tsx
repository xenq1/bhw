import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { ArrowLeft, Building2, Plus, Trash2 } from 'lucide-react';
import { Household, HouseholdMember } from '../App';

interface AddHouseholdFormProps {
  onAddHousehold: (household: Omit<Household, 'id' | 'registrationDate'>) => void;
  onCancel: () => void;
  existingHouseholds?: Array<{ householdId: string }>;
}

export function AddHouseholdForm({ onAddHousehold, onCancel, existingHouseholds = [] }: AddHouseholdFormProps) {
  // Auto-generate next household ID
  const nextHouseholdId = useMemo(() => {
    const householdNumbers = existingHouseholds
      .map(h => {
        const match = h.householdId.match(/HH-(\d+)/);
        return match ? parseInt(match[1]) : 0;
      })
      .filter(n => n > 0);
    
    const nextNumber = (Math.max(...householdNumbers, 0) + 1).toString().padStart(3, '0');
    return `HH-${nextNumber}`;
  }, [existingHouseholds]);

  const [formData, setFormData] = useState({
    householdId: nextHouseholdId,
    address: '',
    familyHead: '',
    contactInfo: ''
  });

  const [members, setMembers] = useState<Omit<HouseholdMember, 'id'>[]>([
    {
      firstName: '',
      lastName: '',
      relationship: 'Head',
      dateOfBirth: '',
      gender: 'male' as 'male' | 'female',
      isChild: false,
      isMother: false
    }
  ]);

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const relationships = [
    'Head', 'Spouse', 'Son', 'Daughter', 'Father', 'Mother', 
    'Brother', 'Sister', 'Grandfather', 'Grandmother', 'Other'
  ];

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.familyHead.trim()) {
      newErrors.familyHead = 'Family head name is required';
    }

    if (!formData.contactInfo.trim()) {
      newErrors.contactInfo = 'Contact information is required';
    } else if (!/^\+?63[\d\s\-\(\)]+$/.test(formData.contactInfo.replace(/\s/g, ''))) {
      newErrors.contactInfo = 'Please enter a valid Philippine phone number';
    }

    // Validate members
    members.forEach((member, index) => {
      if (!member.firstName.trim()) {
        newErrors[`member_${index}_firstName`] = 'First name is required';
      }
      if (!member.lastName.trim()) {
        newErrors[`member_${index}_lastName`] = 'Last name is required';
      }
      if (!member.dateOfBirth) {
        newErrors[`member_${index}_dateOfBirth`] = 'Date of birth is required';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const membersWithIds: HouseholdMember[] = members.map((member, index) => ({
        ...member,
        id: (Date.now() + index).toString()
      }));

      onAddHousehold({
        householdId: formData.householdId.trim(),
        address: formData.address.trim(),
        familyHead: formData.familyHead.trim(),
        contactInfo: formData.contactInfo.trim(),
        members: membersWithIds
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleMemberChange = (index: number, field: string, value: string | boolean) => {
    const updatedMembers = [...members];
    updatedMembers[index] = { ...updatedMembers[index], [field]: value };
    
    // Auto-determine child/mother status based on age and gender
    if (field === 'dateOfBirth' || field === 'gender') {
      const birthDate = new Date(field === 'dateOfBirth' ? value as string : updatedMembers[index].dateOfBirth);
      const age = Math.floor((new Date().getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
      
      updatedMembers[index].isChild = age < 18;
      updatedMembers[index].isMother = updatedMembers[index].gender === 'female' && age >= 15 && age <= 49;
    }
    
    setMembers(updatedMembers);
    
    // Clear member-specific errors
    const errorKey = `member_${index}_${field}`;
    if (errors[errorKey]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }
  };

  const addMember = () => {
    setMembers([...members, {
      firstName: '',
      lastName: '',
      relationship: 'Other',
      dateOfBirth: '',
      gender: 'male',
      isChild: false,
      isMother: false
    }]);
  };

  const removeMember = (index: number) => {
    if (members.length > 1) {
      setMembers(members.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onCancel} className="p-2">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Register New Household</h2>
          <p className="text-gray-600">Add a new household to the family registry</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            <span>Household Information</span>
          </CardTitle>
          <CardDescription>
            Please provide complete household and family member information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Household Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Household Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="householdId">Household ID (Auto-generated)</Label>
                  <Input
                    id="householdId"
                    value={formData.householdId}
                    readOnly
                    disabled
                    className="bg-gray-100 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-600">This ID is automatically assigned</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="familyHead">Family Head *</Label>
                  <Input
                    id="familyHead"
                    value={formData.familyHead}
                    onChange={(e) => handleInputChange('familyHead', e.target.value)}
                    placeholder="Enter family head name"
                    className={errors.familyHead ? 'border-red-500' : ''}
                  />
                  {errors.familyHead && (
                    <p className="text-sm text-red-600">{errors.familyHead}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Complete Address *</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address (e.g., Purok 1, Barangay San Miguel, Municipality, Province)"
                  className={errors.address ? 'border-red-500' : ''}
                  rows={3}
                />
                {errors.address && (
                  <p className="text-sm text-red-600">{errors.address}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactInfo">Contact Information *</Label>
                <Input
                  id="contactInfo"
                  value={formData.contactInfo}
                  onChange={(e) => handleInputChange('contactInfo', e.target.value)}
                  placeholder="Enter phone number (e.g., +63 912 345 6789)"
                  className={errors.contactInfo ? 'border-red-500' : ''}
                />
                {errors.contactInfo && (
                  <p className="text-sm text-red-600">{errors.contactInfo}</p>
                )}
              </div>
            </div>

            {/* Family Members */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">Family Members</h3>
                <Button type="button" onClick={addMember} variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Member
                </Button>
              </div>

              <div className="space-y-4">
                {members.map((member, index) => (
                  <Card key={index} className="border border-gray-200">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">Member {index + 1}</CardTitle>
                        {members.length > 1 && (
                          <Button
                            type="button"
                            onClick={() => removeMember(index)}
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label>First Name *</Label>
                          <Input
                            value={member.firstName}
                            onChange={(e) => handleMemberChange(index, 'firstName', e.target.value)}
                            placeholder="First name"
                            className={errors[`member_${index}_firstName`] ? 'border-red-500' : ''}
                          />
                          {errors[`member_${index}_firstName`] && (
                            <p className="text-sm text-red-600">{errors[`member_${index}_firstName`]}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label>Last Name *</Label>
                          <Input
                            value={member.lastName}
                            onChange={(e) => handleMemberChange(index, 'lastName', e.target.value)}
                            placeholder="Last name"
                            className={errors[`member_${index}_lastName`] ? 'border-red-500' : ''}
                          />
                          {errors[`member_${index}_lastName`] && (
                            <p className="text-sm text-red-600">{errors[`member_${index}_lastName`]}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label>Relationship</Label>
                          <Select
                            value={member.relationship}
                            onValueChange={(value) => handleMemberChange(index, 'relationship', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {relationships.map((rel) => (
                                <SelectItem key={rel} value={rel}>
                                  {rel}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Date of Birth *</Label>
                          <Input
                            type="date"
                            value={member.dateOfBirth}
                            onChange={(e) => handleMemberChange(index, 'dateOfBirth', e.target.value)}
                            className={errors[`member_${index}_dateOfBirth`] ? 'border-red-500' : ''}
                          />
                          {errors[`member_${index}_dateOfBirth`] && (
                            <p className="text-sm text-red-600">{errors[`member_${index}_dateOfBirth`]}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label>Gender</Label>
                          <Select
                            value={member.gender}
                            onValueChange={(value) => handleMemberChange(index, 'gender', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Status</Label>
                          <div className="flex space-x-2">
                            {member.isChild && (
                              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Child</span>
                            )}
                            {member.isMother && (
                              <span className="text-xs bg-pink-100 text-pink-800 px-2 py-1 rounded">Mother</span>
                            )}
                            {!member.isChild && !member.isMother && (
                              <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">Adult</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col-reverse sm:flex-row justify-end space-y-2 space-y-reverse sm:space-y-0 sm:space-x-4 pt-6 border-t">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                <Building2 className="h-4 w-4 mr-2" />
                Register Household
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}