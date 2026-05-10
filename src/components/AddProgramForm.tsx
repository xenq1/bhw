import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { ArrowLeft, Users } from 'lucide-react';
import { CommunityProgram } from '../App';

interface AddProgramFormProps {
  onAddProgram: (program: CommunityProgram | Omit<CommunityProgram, 'id'>) => void;
  onCancel: () => void;
  initialData?: CommunityProgram;
}

export function AddProgramForm({ onAddProgram, onCancel, initialData }: AddProgramFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    type: (initialData?.type || '') as 'immunization' | 'nutrition' | 'health_education' | 'disease_prevention' | '',
    date: initialData?.date || '',
    location: initialData?.location || '',
    participants: initialData?.participants?.toString() || '',
    description: initialData?.description || '',
    status: (initialData?.status || 'planned') as 'planned' | 'ongoing' | 'completed'
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const programTypes = [
    { value: 'immunization', label: 'Immunization Drive' },
    { value: 'nutrition', label: 'Nutrition Program' },
    { value: 'health_education', label: 'Health Education' },
    { value: 'disease_prevention', label: 'Disease Prevention' }
  ];

  const statusOptions = [
    { value: 'planned', label: 'Planned' },
    { value: 'ongoing', label: 'Ongoing' },
    { value: 'completed', label: 'Completed' }
  ];

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Program name is required';
    }

    if (!formData.type) {
      newErrors.type = 'Program type is required';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (formData.participants && (isNaN(Number(formData.participants)) || Number(formData.participants) < 0)) {
      newErrors.participants = 'Participants must be a valid number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const programData = {
        name: formData.name.trim(),
        type: formData.type as 'immunization' | 'nutrition' | 'health_education' | 'disease_prevention',
        date: formData.date,
        location: formData.location.trim(),
        participants: Number(formData.participants) || 0,
        description: formData.description.trim(),
        status: formData.status
      };
      
      if (initialData) {
        // When editing, pass the full object with id
        onAddProgram({
          ...programData,
          id: initialData.id
        });
      } else {
        // When creating, pass without id (will be added by parent)
        onAddProgram(programData);
      }
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onCancel} className="p-2">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            {initialData ? 'Edit Program' : 'Create New Program'}
          </h2>
          <p className="text-gray-600">
            {initialData ? 'Update community health program details' : 'Add a new community health program'}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-green-600" />
            <span>Program Details</span>
          </CardTitle>
          <CardDescription>
            Please provide complete information for the health program
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Program Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter program name (e.g., Monthly Immunization Drive)"
                  className={errors.name ? 'border-red-500' : ''}
                />
                {errors.name && (
                  <p className="text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Program Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => handleInputChange('type', value)}
                  >
                    <SelectTrigger className={errors.type ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select program type" />
                    </SelectTrigger>
                    <SelectContent>
                      {programTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.type && (
                    <p className="text-sm text-red-600">{errors.type}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => handleInputChange('status', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statusOptions.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className={errors.date ? 'border-red-500' : ''}
                  />
                  {errors.date && (
                    <p className="text-sm text-red-600">{errors.date}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="participants">Expected/Actual Participants</Label>
                  <Input
                    id="participants"
                    type="number"
                    min="0"
                    value={formData.participants}
                    onChange={(e) => handleInputChange('participants', e.target.value)}
                    placeholder="0"
                    className={errors.participants ? 'border-red-500' : ''}
                  />
                  {errors.participants && (
                    <p className="text-sm text-red-600">{errors.participants}</p>
                  )}
                  <p className="text-xs text-gray-500">Leave empty if not yet determined</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="Enter location (e.g., Barangay Health Center, Community Center)"
                  className={errors.location ? 'border-red-500' : ''}
                />
                {errors.location && (
                  <p className="text-sm text-red-600">{errors.location}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Program Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe the program objectives, activities, and target beneficiaries"
                  className={errors.description ? 'border-red-500' : ''}
                  rows={4}
                />
                {errors.description && (
                  <p className="text-sm text-red-600">{errors.description}</p>
                )}
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col-reverse sm:flex-row justify-end space-y-2 space-y-reverse sm:space-y-0 sm:space-x-4 pt-6 border-t">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit" className="bg-green-600 hover:bg-green-700">
                <Users className="h-4 w-4 mr-2" />
                {initialData ? 'Save Changes' : 'Create Program'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}