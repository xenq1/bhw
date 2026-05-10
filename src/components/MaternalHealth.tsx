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
  Heart, 
  Calendar, 
  Phone, 
  MapPin,
  Activity,
  TrendingUp,
  Eye,
  User,
  Edit,
  Trash2
} from 'lucide-react';
import { Mother, Household, PregnancyRecord } from '../App';
import { AddMotherForm } from './AddMotherForm';
import { MotherProfile } from './MotherProfile';
import { CheckupRecordForm } from './CheckupRecordForm';
import * as api from '../utils/supabase/api';

interface MaternalHealthProps {
  mothers: Mother[];
  setMothers: React.Dispatch<React.SetStateAction<Mother[]>>;
  households: Household[];
  onEditMother: (motherId: string) => void;
  onDeleteMother: (motherId: string) => void;
  barangay?: string;
}

export function MaternalHealth({ mothers, setMothers, households, onEditMother, onDeleteMother, barangay }: MaternalHealthProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'mothers' | 'add-mother' | 'mother-profile' | 'checkup-form'>('overview');
  const [selectedMotherId, setSelectedMotherId] = useState<string | null>(null);

  const filteredMothers = mothers.filter(mother =>
    mother.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mother.lastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pregnantMothers = mothers.filter(mother => 
    mother.pregnancyRecords.some(record => record.type === 'prenatal')
  );

  const recentDeliveries = mothers.filter(mother =>
    mother.pregnancyRecords.some(record => {
      const recordDate = new Date(record.date);
      const monthsAgo = new Date();
      monthsAgo.setMonth(monthsAgo.getMonth() - 3);
      return record.type === 'delivery' && recordDate >= monthsAgo;
    })
  );

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    return Math.floor((today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
  };

  const getLastRecord = (mother: Mother) => {
    if (mother.pregnancyRecords.length === 0) return null;
    return mother.pregnancyRecords
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  };

  const handleAddMother = async (newMother: Omit<Mother, 'id' | 'registrationDate' | 'pregnancyRecords'>) => {
    const mother: Mother = {
      ...newMother,
      id: Date.now().toString(),
      registrationDate: new Date().toISOString().split('T')[0],
      pregnancyRecords: []
    };
    
    try {
      // Save to Supabase first
      await api.createMother(mother);
      
      // Update local state after successful save
      setMothers((prev: Mother[]) => [...prev, mother]);
      toast.success('Mother added successfully');
      setActiveTab('mothers');
    } catch (error) {
      console.error('Error adding mother:', error);
      toast.error('Failed to add mother record');
    }
  };

  const handleViewMother = (motherId: string) => {
    setSelectedMotherId(motherId);
    setActiveTab('mother-profile');
  };

  const handleBackFromProfile = () => {
    setSelectedMotherId(null);
    setActiveTab('mothers');
  };

  const handleAddCheckupRecord = (motherId: string) => {
    setSelectedMotherId(motherId);
    setActiveTab('checkup-form');
  };

  const handleSaveCheckupRecord = (record: Omit<PregnancyRecord, 'id'>) => {
    if (!selectedMotherId) return;

    const updatedMothers = mothers.map(mother => {
      if (mother.id === selectedMotherId) {
        const newRecord: PregnancyRecord = {
          ...record,
          id: Date.now().toString()
        };
        return {
          ...mother,
          pregnancyRecords: [...mother.pregnancyRecords, newRecord]
        };
      }
      return mother;
    });

    setMothers(updatedMothers);
    setActiveTab('mother-profile');
  };

  const handleBackFromCheckupForm = () => {
    setActiveTab('mother-profile');
  };

  const selectedMother = selectedMotherId 
    ? mothers.find(m => m.id === selectedMotherId) 
    : null;

  if (activeTab === 'add-mother') {
    return (
      <AddMotherForm
        onAddMother={handleAddMother}
        onCancel={() => setActiveTab('mothers')}
      />
    );
  }

  if (activeTab === 'mother-profile' && selectedMother) {
    return (
      <MotherProfile
        mother={selectedMother}
        households={households}
        onBack={handleBackFromProfile}
        onUpdateMother={(updatedMother) => {
          setMothers(mothers.map(m => m.id === updatedMother.id ? updatedMother : m));
          
          // Call API to update in Supabase
          api.updateMother(updatedMother)
            .catch(error => {
              console.warn('Failed to update mother in Supabase:', error);
            });
        }}
        onAddCheckupRecord={() => handleAddCheckupRecord(selectedMother.id)}
      />
    );
  }

  if (activeTab === 'checkup-form' && selectedMother) {
    return (
      <CheckupRecordForm
        mother={selectedMother}
        onBack={handleBackFromCheckupForm}
        onSaveRecord={handleSaveCheckupRecord}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Maternal Health</h2>
          <p className="text-gray-600 mt-1">Monitor and manage maternal care services</p>
        </div>
        <Button 
          onClick={() => setActiveTab('add-mother')}
          className="bg-pink-600 hover:bg-pink-700 w-full lg:w-auto"
        >
          <Plus className="h-4 w-4 mr-2" />
          Register Mother
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="mothers">Mothers ({mothers.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Mothers</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mothers.length}</div>
                <p className="text-xs text-muted-foreground">
                  Registered in system
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Currently Pregnant</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{pregnantMothers.length}</div>
                <p className="text-xs text-muted-foreground">
                  Under prenatal care
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Recent Deliveries</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{recentDeliveries.length}</div>
                <p className="text-xs text-muted-foreground">
                  Last 3 months
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Prenatal Checkups */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Prenatal Activities</CardTitle>
              <CardDescription>Latest maternal health records and checkups</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mothers.flatMap(mother => 
                  mother.pregnancyRecords.map(record => ({
                    ...record,
                    motherName: `${mother.firstName} ${mother.lastName}`,
                    motherId: mother.id
                  }))
                )
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .slice(0, 5)
                .map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge className={
                          record.type === 'prenatal' ? 'bg-pink-100 text-pink-800' :
                          record.type === 'delivery' ? 'bg-purple-100 text-purple-800' :
                          'bg-blue-100 text-blue-800'
                        }>
                          {record.type}
                        </Badge>
                        <span className="text-sm font-medium">{record.motherName}</span>
                      </div>
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 text-sm text-gray-600">
                        <span>Date: {new Date(record.date).toLocaleDateString()}</span>
                        {record.gestationalWeek && (
                          <span>Week: {record.gestationalWeek}</span>
                        )}
                        {record.weight && (
                          <span>Weight: {record.weight} kg</span>
                        )}
                      </div>
                      {record.notes && (
                        <p className="text-sm text-gray-600 mt-1">{record.notes}</p>
                      )}
                    </div>
                  </div>
                ))}
                {mothers.length === 0 && (
                  <p className="text-gray-500 text-center py-8">No maternal health records yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mothers" className="space-y-6 mt-6">
          {/* Search */}
          <Card>
            <CardHeader>
              <CardTitle>Search Mothers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by mother's name..."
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
              Showing {filteredMothers.length} of {mothers.length} mothers
            </p>
          </div>

          {/* Mothers List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMothers.map((mother) => {
              const age = calculateAge(mother.dateOfBirth);
              const lastRecord = getLastRecord(mother);
              const isPregnant = mother.pregnancyRecords.some(record => record.type === 'prenatal');
              
              return (
                <Card key={mother.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">
                          {mother.firstName} {mother.lastName}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1">
                          <span>{age} years old</span>
                          {isPregnant && (
                            <Badge className="bg-pink-100 text-pink-800 text-xs">
                              Pregnant
                            </Badge>
                          )}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="h-4 w-4 mr-2 text-gray-400" />
                        {mother.phone}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                        {mother.address}
                      </div>
                    </div>

                    {lastRecord && (
                      <div className="border-t pt-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Last Visit:</span>
                          <div className="flex items-center gap-2">
                            <Badge className={
                              lastRecord.type === 'prenatal' ? 'bg-pink-100 text-pink-800' :
                              lastRecord.type === 'delivery' ? 'bg-purple-100 text-purple-800' :
                              'bg-blue-100 text-blue-800'
                            } variant="secondary">
                              {lastRecord.type}
                            </Badge>
                            <span className="text-gray-900">
                              {new Date(lastRecord.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Records:</span>
                      <span className="font-medium">{mother.pregnancyRecords.length}</span>
                    </div>

                    <div className="flex space-x-2 mt-4">
                      <Button 
                        className="flex-1" 
                        variant="outline"
                        onClick={() => handleViewMother(mother.id)}
                      >
                        <User className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button 
                        className="flex-1" 
                        variant="outline"
                        onClick={() => onEditMother(mother.id)}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button 
                        className="flex-1" 
                        variant="outline"
                        onClick={() => onDeleteMother(mother.id)}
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

          {filteredMothers.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <div className="text-gray-500">
                  <Heart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No mothers found matching your search criteria.</p>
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