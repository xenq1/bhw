import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';
import { 
  Search, 
  Plus, 
  Users, 
  MapPin, 
  Phone,
  Building2,
  Eye,
  Baby,
  Heart,
  User,
  Edit,
  Trash2
} from 'lucide-react';
import { Household, Child, Mother } from '../App';
import { AddHouseholdForm } from './AddHouseholdForm';
import { HouseholdDetails } from './HouseholdDetails';
import * as api from '../utils/supabase/api';

interface HouseholdRegistryProps {
  households: Household[];
  setHouseholds: React.Dispatch<React.SetStateAction<Household[]>>;
  children: Child[];
  mothers: Mother[];
  onEditHousehold: (householdId: string) => void;
  onDeleteHousehold: (householdId: string) => void;
  barangay?: string;
}

export function HouseholdRegistry({ households, setHouseholds, children, mothers, onEditHousehold, onDeleteHousehold, barangay }: HouseholdRegistryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'households' | 'add-household' | 'household-details'>('overview');
  const [selectedHouseholdId, setSelectedHouseholdId] = useState<string | null>(null);

  const filteredHouseholds = households.filter(household =>
    household.householdId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    household.familyHead.toLowerCase().includes(searchTerm.toLowerCase()) ||
    household.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalMembers = households.reduce((sum, household) => sum + household.members.length, 0);
  const totalChildren = households.reduce((sum, household) => 
    sum + household.members.filter(member => member.isChild).length, 0
  );
  const totalMothers = households.reduce((sum, household) => 
    sum + household.members.filter(member => member.isMother).length, 0
  );

  const getHouseholdChildren = (householdId: string) => {
    return children.filter(child => child.householdId === householdId);
  };

  const getHouseholdMothers = (householdId: string) => {
    return mothers.filter(mother => mother.householdId === householdId);
  };

  const handleAddHousehold = async (newHousehold: Omit<Household, 'id' | 'registrationDate'>) => {
    const household: Household = {
      ...newHousehold,
      id: Date.now().toString(),
      registrationDate: new Date().toISOString().split('T')[0]
    };
    
    try {
      // Save to Supabase first
      await api.createHousehold(household);
      
      // Update local state after successful save
      setHouseholds((prev: Household[]) => [...prev, household]);
      toast.success('Household added successfully');
      setActiveTab('households');
    } catch (error) {
      console.error('Error adding household:', error);
      toast.error('Failed to add household');
    }
  };

  const handleViewHousehold = (householdId: string) => {
    setSelectedHouseholdId(householdId);
    setActiveTab('household-details');
  };

  const handleBackFromDetails = () => {
    setSelectedHouseholdId(null);
    setActiveTab('households');
  };

  const handleUpdateHousehold = (updatedHousehold: Household) => {
    setHouseholds(prev => prev.map(h => h.id === updatedHousehold.id ? updatedHousehold : h));
    
    // Update in Supabase
    api.updateHousehold(updatedHousehold)
      .then(() => {
        toast.success('Household updated successfully');
      })
      .catch(error => {
        console.error('Error updating household in Supabase:', error);
        toast.error('Failed to update household. Please try again.');
      });
  };

  const selectedHousehold = selectedHouseholdId 
    ? households.find(h => h.id === selectedHouseholdId) 
    : null;

  if (activeTab === 'add-household') {
    return (
      <AddHouseholdForm
        onAddHousehold={handleAddHousehold}
        onCancel={() => setActiveTab('households')}
        existingHouseholds={households}
      />
    );
  }

  if (activeTab === 'household-details' && selectedHousehold) {
    return (
      <HouseholdDetails
        household={selectedHousehold}
        children={children}
        mothers={mothers}
        onBack={handleBackFromDetails}
        onUpdateHousehold={handleUpdateHousehold}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Household Registry</h2>
          <p className="text-gray-600 mt-1">Manage families and household members</p>
        </div>
        <Button 
          onClick={() => setActiveTab('add-household')}
          className="bg-blue-600 hover:bg-blue-700 w-full lg:w-auto"
        >
          <Plus className="h-4 w-4 mr-2" />
          Register Household
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="households">Households ({households.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Households</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{households.length}</div>
                <p className="text-xs text-muted-foreground">Registered families</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalMembers}</div>
                <p className="text-xs text-muted-foreground">Family members</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Children</CardTitle>
                <Baby className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalChildren}</div>
                <p className="text-xs text-muted-foreground">Under monitoring</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mothers</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalMothers}</div>
                <p className="text-xs text-muted-foreground">In maternal care</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Registrations */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Household Registrations</CardTitle>
              <CardDescription>Latest families added to the registry</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {households
                  .sort((a, b) => new Date(b.registrationDate).getTime() - new Date(a.registrationDate).getTime())
                  .slice(0, 5)
                  .map((household) => (
                    <div key={household.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant="outline">{household.householdId}</Badge>
                          <span className="font-medium">{household.familyHead}</span>
                        </div>
                        <p className="text-sm text-gray-600">{household.address}</p>
                        <p className="text-xs text-gray-500">
                          {household.members.length} members • Registered {new Date(household.registrationDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                {households.length === 0 && (
                  <p className="text-gray-500 text-center py-8">No household registrations yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="households" className="space-y-6 mt-6">
          {/* Search */}
          <Card>
            <CardHeader>
              <CardTitle>Search Households</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by household ID, family head, or address..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Results Summary */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {filteredHouseholds.length} of {households.length} households
            </p>
          </div>

          {/* Households List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredHouseholds.map((household) => {
              const householdChildren = getHouseholdChildren(household.id);
              const householdMothers = getHouseholdMothers(household.id);
              
              return (
                <Card key={household.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant="outline" className="text-xs">
                            {household.householdId}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg">{household.familyHead}</CardTitle>
                        <CardDescription className="mt-1">Family Head</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                        {household.address}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="h-4 w-4 mr-2 text-gray-400" />
                        {household.contactInfo}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-2 text-gray-400" />
                        {household.members.length} family members
                      </div>
                    </div>

                    {/* Member Summary */}
                    <div className="border-t pt-3">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{household.members.filter(m => m.isChild).length}</p>
                          <p className="text-xs text-gray-600">Children</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{household.members.filter(m => m.isMother).length}</p>
                          <p className="text-xs text-gray-600">Mothers</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{household.members.filter(m => !m.isChild && !m.isMother).length}</p>
                          <p className="text-xs text-gray-600">Adults</p>
                        </div>
                      </div>
                    </div>

                    {/* Health Records Summary */}
                    {(householdChildren.length > 0 || householdMothers.length > 0) && (
                      <div className="border-t pt-3">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Health Monitoring</h4>
                        <div className="space-y-1">
                          {householdChildren.length > 0 && (
                            <div className="flex items-center space-x-2">
                              <Baby className="h-3 w-3 text-blue-600" />
                              <span className="text-xs text-gray-600">
                                {householdChildren.length} children with {householdChildren.reduce((sum, child) => sum + child.healthRecords.length, 0)} health records
                              </span>
                            </div>
                          )}
                          {householdMothers.length > 0 && (
                            <div className="flex items-center space-x-2">
                              <Heart className="h-3 w-3 text-pink-600" />
                              <span className="text-xs text-gray-600">
                                {householdMothers.length} mothers with {householdMothers.reduce((sum, mother) => sum + mother.pregnancyRecords.length, 0)} pregnancy records
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex space-x-2 mt-4">
                      <Button 
                        className="flex-1" 
                        variant="outline"
                        onClick={() => handleViewHousehold(household.id)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button 
                        className="flex-1" 
                        variant="outline"
                        onClick={() => onEditHousehold(household.id)}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button 
                        className="flex-1" 
                        variant="outline"
                        onClick={() => onDeleteHousehold(household.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredHouseholds.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <div className="text-gray-500">
                  <Building2 className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No households found matching your search criteria.</p>
                  <p className="text-sm mt-1">Try adjusting your search terms.</p>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}