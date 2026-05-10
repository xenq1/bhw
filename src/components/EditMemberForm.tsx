import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { HouseholdMember } from '../App';

interface EditMemberFormProps {
  member: HouseholdMember;
  onSave: (updatedMember: HouseholdMember) => void;
  onCancel: () => void;
}

export function EditMemberForm({ member, onSave, onCancel }: EditMemberFormProps) {
  const [formData, setFormData] = useState<HouseholdMember>(member);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    // Calculate age to automatically set isChild flag for children under 18
    const today = new Date();
    const birthDate = new Date(formData.dateOfBirth);
    const age = Math.floor((today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
    
    const updatedFormData = {
      ...formData,
      // Auto-set isChild flag for members under 18
      isChild: age < 18 ? true : formData.isChild
    };
    
    onSave(updatedFormData);
  };

  return (
    <Card className="border-0 shadow-none">
      <CardHeader>
        <CardTitle>Edit Family Member</CardTitle>
        <CardDescription>Update member information</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="relationship">Relationship</Label>
            <Select
              value={formData.relationship}
              onValueChange={(value) => setFormData({ ...formData, relationship: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select relationship" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Head">Head</SelectItem>
                <SelectItem value="Spouse">Spouse</SelectItem>
                <SelectItem value="Child">Child</SelectItem>
                <SelectItem value="Son">Son</SelectItem>
                <SelectItem value="Daughter">Daughter</SelectItem>
                <SelectItem value="Mother">Mother</SelectItem>
                <SelectItem value="Father">Father</SelectItem>
                <SelectItem value="Sibling">Sibling</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="dateOfBirth">Date of Birth</Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="gender">Gender</Label>
            <Select
              value={formData.gender}
              onValueChange={(value: 'male' | 'female') => setFormData({ ...formData, gender: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <div className="space-y-3 p-3 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900">Health Monitoring Categories</h4>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isChild"
                  checked={formData.isChild}
                  onCheckedChange={(checked) => setFormData({ ...formData, isChild: checked === true })}
                />
                <Label htmlFor="isChild" className="text-sm">
                  Include in Child Health Monitoring
                  <span className="block text-xs text-gray-500">For immunizations, nutrition tracking, and growth monitoring</span>
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isMother"
                  checked={formData.isMother}
                  onCheckedChange={(checked) => setFormData({ ...formData, isMother: checked === true })}
                />
                <Label htmlFor="isMother" className="text-sm">
                  Include in Maternal Health Program
                  <span className="block text-xs text-gray-500">For prenatal, delivery, and postnatal care tracking</span>
                </Label>
              </div>
            </div>
          </div>

          <div className="flex space-x-2 pt-4">
            <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}