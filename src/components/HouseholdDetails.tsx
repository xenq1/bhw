import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  ArrowLeft,
  MapPin,
  Phone,
  Calendar,
  Users,
  Baby,
  Heart,
  User,
  Edit2,
  Trash2
} from 'lucide-react';
import { Household, Child, Mother, HouseholdMember } from '../App';
import { EditMemberForm } from './EditMemberForm';

interface HouseholdDetailsProps {
  household: Household;
  children: Child[];
  mothers: Mother[];
  onBack: () => void;
  onUpdateHousehold: (household: Household) => void;
}

export function HouseholdDetails({ household, children, mothers, onBack, onUpdateHousehold }: HouseholdDetailsProps) {
  const [editingMember, setEditingMember] = useState<HouseholdMember | null>(null);
  const householdChildren = children.filter(child => child.householdId === household.id);
  const householdMothers = mothers.filter(mother => mother.householdId === household.id);

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    return Math.floor((today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
  };

  const getRelationshipColor = (relationship: string) => {
    switch (relationship.toLowerCase()) {
      case 'head': return 'bg-blue-100 text-blue-800';
      case 'spouse': return 'bg-purple-100 text-purple-800';
      case 'child': case 'daughter': case 'son': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleEditMember = (memberId: string) => {
    const member = household.members.find(m => m.id === memberId);
    if (member) {
      setEditingMember(member);
    }
  };

  const handleSaveEdit = (updatedMember: HouseholdMember) => {
    const updatedMembers = household.members.map(member => 
      member.id === updatedMember.id ? updatedMember : member
    );
    const updatedHousehold = { ...household, members: updatedMembers };
    onUpdateHousehold(updatedHousehold);
    setEditingMember(null);
  };

  const handleCancelEdit = () => {
    setEditingMember(null);
  };

  const handleDeleteMember = (memberId: string) => {
    if (confirm('Are you sure you want to remove this family member?')) {
      const updatedMembers = household.members.filter(member => member.id !== memberId);
      const updatedHousehold = { ...household, members: updatedMembers };
      onUpdateHousehold(updatedHousehold);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack} className="p-2">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Household Details</h2>
          <p className="text-gray-600">Complete family information and health records</p>
        </div>
      </div>

      {/* Household Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span>{household.familyHead}</span>
                <Badge variant="outline">{household.householdId}</Badge>
              </CardTitle>
              <CardDescription>Family Head</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">Address</p>
                <p className="text-sm text-gray-600">{household.address}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">Contact Info</p>
                <p className="text-sm text-gray-600">{household.contactInfo}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Calendar className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">Registration Date</p>
                <p className="text-sm text-gray-600">{new Date(household.registrationDate).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">Total Members</p>
                <p className="text-sm text-gray-600">{household.members.length} family members</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Family Members */}
      <Card>
        <CardHeader>
          <CardTitle>Family Members</CardTitle>
          <CardDescription>All registered members of this household</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {household.members.map((member, index) => (
              <div key={member.id}>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-10 h-10 bg-white rounded-full border-2 border-gray-200">
                      <User className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-gray-900">
                          {member.firstName} {member.lastName}
                        </h4>
                        <Badge className={getRelationshipColor(member.relationship)} variant="secondary">
                          {member.relationship}
                        </Badge>
                        {member.isChild && (
                          <Badge className="bg-green-100 text-green-800" variant="secondary">
                            <Baby className="h-3 w-3 mr-1" />
                            Child
                          </Badge>
                        )}
                        {member.isMother && (
                          <Badge className="bg-pink-100 text-pink-800" variant="secondary">
                            <Heart className="h-3 w-3 mr-1" />
                            Mother
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                        <span>{member.gender === 'male' ? 'Male' : 'Female'}</span>
                        <span>•</span>
                        <span>{calculateAge(member.dateOfBirth)} years old</span>
                        <span>•</span>
                        <span>Born {new Date(member.dateOfBirth).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditMember(member.id)}
                      className="text-blue-600 border-blue-200 hover:bg-blue-50"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteMember(member.id)}
                      className="text-red-600 border-red-200 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {index < household.members.length - 1 && <Separator className="my-2" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Health Monitoring Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Children Health Records */}
        {householdChildren.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Baby className="h-5 w-5 text-blue-600" />
                <span>Children Health Records</span>
              </CardTitle>
              <CardDescription>Health monitoring for children in this household</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {householdChildren.map((child) => (
                  <div key={child.id} className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{child.firstName} {child.lastName}</h4>
                      <Badge variant="outline" className="text-xs">
                        {calculateAge(child.dateOfBirth)} years
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-blue-600">{child.healthRecords.length}</p>
                        <p className="text-gray-600 text-xs">Health Records</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-blue-600">{child.immunizations.length}</p>
                        <p className="text-gray-600 text-xs">Immunizations</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-blue-600">{child.nutritionRecords.length}</p>
                        <p className="text-gray-600 text-xs">Nutrition Records</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Maternal Health Records */}
        {householdMothers.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-pink-600" />
                <span>Maternal Health Records</span>
              </CardTitle>
              <CardDescription>Maternal care monitoring for mothers in this household</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {householdMothers.map((mother) => (
                  <div key={mother.id} className="p-3 bg-pink-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{mother.firstName} {mother.lastName}</h4>
                      <Badge variant="outline" className="text-xs">
                        Pregnancy #{mother.pregnancyNumber}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-pink-600">{mother.pregnancyRecords.length}</p>
                        <p className="text-gray-600 text-xs">Pregnancy Records</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-pink-600">{mother.riskFactors.length}</p>
                        <p className="text-gray-600 text-xs">Risk Factors</p>
                      </div>
                    </div>
                    {mother.edc && (
                      <div className="mt-2 text-sm text-gray-600">
                        <span>Expected Delivery: {new Date(mother.edc).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Edit Member Modal */}
      {editingMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <EditMemberForm
              member={editingMember}
              onSave={handleSaveEdit}
              onCancel={handleCancelEdit}
            />
          </div>
        </div>
      )}
    </div>
  );
}