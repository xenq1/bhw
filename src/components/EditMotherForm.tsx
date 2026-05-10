import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ArrowLeft, Save, Calendar, Heart } from 'lucide-react';
import { Mother } from '../App';
import * as api from '../utils/supabase/api';

interface EditMotherFormProps {
  mother: Mother;
  onUpdateMother: (mother: Mother) => void;
  onCancel: () => void;
}

export function EditMotherForm({ mother, onUpdateMother, onCancel }: EditMotherFormProps) {
  const [formData, setFormData] = useState({
    firstName: mother.firstName,
    lastName: mother.lastName,
    dateOfBirth: mother.dateOfBirth,
    address: mother.address,
    phone: mother.phone,
    emergencyContact: mother.emergencyContact,
    lmp: mother.lmp || '',
    edc: mother.edc || '',
    pregnancyNumber: mother.pregnancyNumber,
    riskFactors: mother.riskFactors.join(', ')
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset form data when mother changes
  useEffect(() => {
    setFormData({
      firstName: mother.firstName,
      lastName: mother.lastName,
      dateOfBirth: mother.dateOfBirth,
      address: mother.address,
      phone: mother.phone,
      emergencyContact: mother.emergencyContact,
      lmp: mother.lmp || '',
      edc: mother.edc || '',
      pregnancyNumber: mother.pregnancyNumber,
      riskFactors: mother.riskFactors.join(', ')
    });
    setErrors({});
  }, [mother]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.emergencyContact.trim()) newErrors.emergencyContact = 'Emergency contact is required';

    // Validate age (mothers should be at least 12 years old and not more than 50)
    if (formData.dateOfBirth) {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      const age = Math.floor((today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
      
      if (age < 12) {
        newErrors.dateOfBirth = 'Mother must be at least 12 years old';
      }
      if (age > 50) {
        newErrors.dateOfBirth = 'Please verify the date of birth (age > 50)';
      }
      if (birthDate > today) {
        newErrors.dateOfBirth = 'Date of birth cannot be in the future';
      }
    }

    // Validate phone number format
    const phoneRegex = /^(\+63|0)?[0-9]{10}$/;
    if (formData.phone && !phoneRegex.test(formData.phone.replace(/[-\s]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (formData.emergencyContact && !phoneRegex.test(formData.emergencyContact.replace(/[-\s]/g, ''))) {
      newErrors.emergencyContact = 'Please enter a valid emergency contact number';
    }

    // Validate pregnancy number
    if (formData.pregnancyNumber < 0 || formData.pregnancyNumber > 20) {
      newErrors.pregnancyNumber = 'Please enter a valid pregnancy number (0-20)';
    }

    // Validate LMP and EDC if provided
    if (formData.lmp && formData.edc) {
      const lmpDate = new Date(formData.lmp);
      const edcDate = new Date(formData.edc);
      
      if (edcDate <= lmpDate) {
        newErrors.edc = 'Expected delivery date must be after last menstrual period';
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

      const updatedMother: Mother = {
        ...mother,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        dateOfBirth: formData.dateOfBirth,
        address: formData.address.trim(),
        phone: formData.phone.trim(),
        emergencyContact: formData.emergencyContact.trim(),
        lmp: formData.lmp || undefined,
        edc: formData.edc || undefined,
        pregnancyNumber: formData.pregnancyNumber,
        riskFactors: formData.riskFactors.split(',').map(rf => rf.trim()).filter(rf => rf.length > 0)
      };

      onUpdateMother(updatedMother);
      
      // Call API to update in Supabase
      api.updateMother(updatedMother)
        .catch(error => {
          console.warn('Failed to update mother in Supabase:', error);
        });
    } catch (error) {
      console.error('Error updating mother:', error);
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    return Math.floor((today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
  };

  const calculateGestationalWeek = () => {
    if (!formData.lmp) return null;
    const lmpDate = new Date(formData.lmp);
    const today = new Date();
    const diffTime = today.getTime() - lmpDate.getTime();
    const diffWeeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7));
    return diffWeeks > 0 && diffWeeks <= 42 ? diffWeeks : null;
  };

  const gestationalWeek = calculateGestationalWeek();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onCancel} className="p-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Edit Mother</h2>
            <p className="text-gray-600">Update maternal health information and details</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Personal details and contact information</CardDescription>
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
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  className={errors.dateOfBirth ? 'border-red-500' : ''}
                />
                {errors.dateOfBirth && <p className="text-sm text-red-600">{errors.dateOfBirth}</p>}
                {formData.dateOfBirth && (
                  <p className="text-sm text-gray-600">Age: {calculateAge(formData.dateOfBirth)} years</p>
                )}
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

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className={errors.phone ? 'border-red-500' : ''}
                  placeholder="09XX XXX XXXX"
                />
                {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact *</Label>
                <Input
                  id="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                  className={errors.emergencyContact ? 'border-red-500' : ''}
                  placeholder="09XX XXX XXXX"
                />
                {errors.emergencyContact && <p className="text-sm text-red-600">{errors.emergencyContact}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Pregnancy Information */}
          <Card>
            <CardHeader>
              <CardTitle>Pregnancy Information</CardTitle>
              <CardDescription>Current and historical pregnancy details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pregnancyNumber">Pregnancy Number</Label>
                <Input
                  id="pregnancyNumber"
                  type="number"
                  min="0"
                  max="20"
                  value={formData.pregnancyNumber}
                  onChange={(e) => handleInputChange('pregnancyNumber', parseInt(e.target.value) || 0)}
                  className={errors.pregnancyNumber ? 'border-red-500' : ''}
                />
                {errors.pregnancyNumber && <p className="text-sm text-red-600">{errors.pregnancyNumber}</p>}
                <p className="text-sm text-gray-600">Total number of pregnancies including current</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lmp">Last Menstrual Period (LMP)</Label>
                <Input
                  id="lmp"
                  type="date"
                  value={formData.lmp}
                  onChange={(e) => handleInputChange('lmp', e.target.value)}
                />
                <p className="text-sm text-gray-600">Leave empty if not currently pregnant</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edc">Expected Date of Confinement (EDC)</Label>
                <Input
                  id="edc"
                  type="date"
                  value={formData.edc}
                  onChange={(e) => handleInputChange('edc', e.target.value)}
                  className={errors.edc ? 'border-red-500' : ''}
                />
                {errors.edc && <p className="text-sm text-red-600">{errors.edc}</p>}
                {gestationalWeek && (
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-pink-100 text-pink-800">
                      Week {gestationalWeek}
                    </Badge>
                    <span className="text-sm text-gray-600">gestational age</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="riskFactors">Risk Factors</Label>
                <Textarea
                  id="riskFactors"
                  value={formData.riskFactors}
                  onChange={(e) => handleInputChange('riskFactors', e.target.value)}
                  placeholder="Separate multiple risk factors with commas (e.g., Hypertension, Diabetes, Previous C-section)"
                  rows={3}
                />
                <p className="text-sm text-gray-600">
                  Enter any pregnancy-related risk factors, separated by commas
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Health Records Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Health Records Summary</CardTitle>
            <CardDescription>Current pregnancy and delivery records</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-pink-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-pink-600">{mother.pregnancyRecords.length}</div>
                <div className="text-sm text-pink-800">Total Records</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">
                  {mother.pregnancyRecords.filter(r => r.type === 'prenatal').length}
                </div>
                <div className="text-sm text-blue-800">Prenatal Visits</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-purple-600">
                  {mother.pregnancyRecords.filter(r => r.type === 'delivery').length}
                </div>
                <div className="text-sm text-purple-800">Deliveries</div>
              </div>
            </div>

            {mother.pregnancyRecords.length > 0 && (
              <div className="mt-4">
                <h4 className="font-medium text-gray-900 mb-2">Recent Records</h4>
                <div className="space-y-2">
                  {mother.pregnancyRecords
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .slice(0, 3)
                    .map((record, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div>
                          <Badge className={
                            record.type === 'prenatal' ? 'bg-pink-100 text-pink-800' :
                            record.type === 'delivery' ? 'bg-purple-100 text-purple-800' :
                            'bg-blue-100 text-blue-800'
                          }>
                            {record.type}
                          </Badge>
                          <span className="ml-2 text-sm">{new Date(record.date).toLocaleDateString()}</span>
                        </div>
                        {record.gestationalWeek && (
                          <span className="text-sm text-gray-600">Week {record.gestationalWeek}</span>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-4 pt-6 border-t">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="bg-pink-600 hover:bg-pink-700" disabled={isSubmitting}>
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}