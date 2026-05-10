import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { ArrowLeft, Save } from 'lucide-react';
import { Household } from '../App';
import * as api from '../utils/supabase/api';

interface EditHouseholdFormProps {
  household: Household;
  onUpdateHousehold: (household: Household) => void;
  onCancel: () => void;
}

export function EditHouseholdForm({ household, onUpdateHousehold, onCancel }: EditHouseholdFormProps) {
  const [formData, setFormData] = useState({
    householdId: household.householdId,
    address: household.address,
    familyHead: household.familyHead,
    contactInfo: household.contactInfo
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset form data when household changes
  useEffect(() => {
    setFormData({
      householdId: household.householdId,
      address: household.address,
      familyHead: household.familyHead,
      contactInfo: household.contactInfo
    });
    setErrors({});
  }, [household]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.householdId.trim()) newErrors.householdId = 'Household ID is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.familyHead.trim()) newErrors.familyHead = 'Family head name is required';
    if (!formData.contactInfo.trim()) newErrors.contactInfo = 'Contact information is required';

    // Validate phone number format (basic validation)
    const phoneRegex = /^(\+63|0)?[0-9]{10}$/;
    if (formData.contactInfo && !phoneRegex.test(formData.contactInfo.replace(/[-\s]/g, ''))) {
      newErrors.contactInfo = 'Please enter a valid phone number';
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

      const updatedHousehold: Household = {
        ...household,
        householdId: formData.householdId.trim(),
        address: formData.address.trim(),
        familyHead: formData.familyHead.trim(),
        contactInfo: formData.contactInfo.trim()
      };

      onUpdateHousehold(updatedHousehold);
      
      // Call API to update in Supabase
      api.updateHousehold(updatedHousehold)
        .catch(error => {
          console.warn('Failed to update household in Supabase:', error);
        });
    } catch (error) {
      console.error('Error updating household:', error);
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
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
            <h2 className="text-2xl font-semibold text-gray-900">Edit Household</h2>
            <p className="text-gray-600">Update household information and details</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Household Information</CardTitle>
            <CardDescription>Update the basic household details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="householdId">Household ID *</Label>
              <Input
                id="householdId"
                value={formData.householdId}
                onChange={(e) => handleInputChange('householdId', e.target.value)}
                className={errors.householdId ? 'border-red-500' : ''}
                placeholder="e.g., HH-001"
              />
              {errors.householdId && <p className="text-sm text-red-600">{errors.householdId}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="familyHead">Family Head *</Label>
              <Input
                id="familyHead"
                value={formData.familyHead}
                onChange={(e) => handleInputChange('familyHead', e.target.value)}
                className={errors.familyHead ? 'border-red-500' : ''}
                placeholder="Full name of family head"
              />
              {errors.familyHead && <p className="text-sm text-red-600">{errors.familyHead}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Complete Address *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className={errors.address ? 'border-red-500' : ''}
                placeholder="Purok, Barangay, Municipality"
              />
              {errors.address && <p className="text-sm text-red-600">{errors.address}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactInfo">Contact Information *</Label>
              <Input
                id="contactInfo"
                value={formData.contactInfo}
                onChange={(e) => handleInputChange('contactInfo', e.target.value)}
                className={errors.contactInfo ? 'border-red-500' : ''}
                placeholder="Phone number"
              />
              {errors.contactInfo && <p className="text-sm text-red-600">{errors.contactInfo}</p>}
            </div>
          </CardContent>
        </Card>

        {/* Household Members Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Household Members</CardTitle>
            <CardDescription>Current members in this household</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">{household.members.length}</div>
                <div className="text-sm text-blue-800">Total Members</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">
                  {household.members.filter(m => m.isChild).length}
                </div>
                <div className="text-sm text-green-800">Children</div>
              </div>
              <div className="bg-pink-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-pink-600">
                  {household.members.filter(m => m.isMother).length}
                </div>
                <div className="text-sm text-pink-800">Mothers</div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {household.members.map((member, index) => (
                <div key={member.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div>
                    <span className="font-medium">{member.firstName} {member.lastName}</span>
                    <span className="text-sm text-gray-500 ml-2">({member.relationship})</span>
                  </div>
                  <div className="flex space-x-1">
                    {member.isChild && (
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Child</span>
                    )}
                    {member.isMother && (
                      <span className="text-xs bg-pink-100 text-pink-800 px-2 py-1 rounded">Mother</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-4">
              To edit household members, use the member management section in the household details view.
            </p>
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-4 pt-6 border-t">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}