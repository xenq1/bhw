import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';
import { 
  Plus, 
  Users, 
  Calendar, 
  MapPin,
  Activity,
  CheckCircle,
  Clock,
  BarChart3,
  UserCheck
} from 'lucide-react';
import { CommunityProgram } from '../App';
import { AddProgramForm } from './AddProgramForm';
import { ProgramDetails } from './ProgramDetails';
import * as api from '../utils/supabase/api';

interface CommunityHealthProps {
  programs: CommunityProgram[];
  setPrograms: React.Dispatch<React.SetStateAction<CommunityProgram[]>>;
  barangay?: string;
}

export function CommunityHealth({ programs, setPrograms, barangay }: CommunityHealthProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'programs' | 'add-program' | 'edit-program' | 'program-details'>('overview');
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  const [editingProgramId, setEditingProgramId] = useState<string | null>(null);

  const completedPrograms = programs.filter(p => p.status === 'completed').length;
  const ongoingPrograms = programs.filter(p => p.status === 'ongoing').length;
  const plannedPrograms = programs.filter(p => p.status === 'planned').length;
  const totalParticipants = programs.reduce((sum, p) => sum + p.participants, 0);

  const programsByType = {
    immunization: programs.filter(p => p.type === 'immunization').length,
    nutrition: programs.filter(p => p.type === 'nutrition').length,
    health_education: programs.filter(p => p.type === 'health_education').length,
    disease_prevention: programs.filter(p => p.type === 'disease_prevention').length,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'ongoing': return 'bg-blue-100 text-blue-800';
      case 'planned': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'immunization': return 'bg-blue-100 text-blue-800';
      case 'nutrition': return 'bg-green-100 text-green-800';
      case 'health_education': return 'bg-purple-100 text-purple-800';
      case 'disease_prevention': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'ongoing': return <Activity className="h-4 w-4" />;
      case 'planned': return <Clock className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  const handleAddProgram = async (newProgram: Omit<CommunityProgram, 'id'>) => {
    const program: CommunityProgram = {
      ...newProgram,
      id: Date.now().toString()
    };
    
    try {
      // Save to Supabase first
      await api.createProgram(program);
      
      // Update local state after successful save
      setPrograms((prev: CommunityProgram[]) => [...prev, program]);
      toast.success('Program added successfully');
      setActiveTab('programs');
    } catch (error) {
      console.error('Error adding program:', error);
      toast.error('Failed to add program');
    }
  };

  const handleEditProgram = async (updatedProgram: CommunityProgram) => {
    try {
      // Save to Supabase first
      await api.updateProgram(updatedProgram);
      
      // Update local state after successful save
      setPrograms((prev: CommunityProgram[]) => 
        prev.map(p => p.id === updatedProgram.id ? updatedProgram : p)
      );
      toast.success('Program updated successfully');
      setEditingProgramId(null);
      setActiveTab('programs');
    } catch (error) {
      console.error('Error updating program:', error);
      toast.error('Failed to update program');
    }
  };

  const handleViewProgram = (programId: string) => {
    setSelectedProgramId(programId);
    setActiveTab('program-details');
  };

  const handleBackFromDetails = () => {
    setSelectedProgramId(null);
    setActiveTab('programs');
  };

  const selectedProgram = selectedProgramId 
    ? programs.find(p => p.id === selectedProgramId) 
    : null;

  const editingProgram = editingProgramId 
    ? programs.find(p => p.id === editingProgramId) 
    : null;

  if (activeTab === 'add-program') {
    return (
      <AddProgramForm
        onAddProgram={handleAddProgram}
        onCancel={() => setActiveTab('programs')}
      />
    );
  }

  if (activeTab === 'edit-program' && editingProgram) {
    return (
      <AddProgramForm
        onAddProgram={handleEditProgram}
        onCancel={() => {
          setEditingProgramId(null);
          setActiveTab('program-details');
        }}
        initialData={editingProgram}
      />
    );
  }

  if (activeTab === 'program-details' && selectedProgram) {
    return (
      <ProgramDetails
        program={selectedProgram}
        onBack={handleBackFromDetails}
        onEditProgram={(program) => {
          setEditingProgramId(program.id);
          setActiveTab('edit-program');
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Community Health Programs</h2>
          <p className="text-gray-600 mt-1">Organize and monitor community health initiatives</p>
        </div>
        <Button 
          onClick={() => setActiveTab('add-program')}
          className="bg-green-600 hover:bg-green-700 w-full lg:w-auto"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Program
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="programs">Programs ({programs.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Programs</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-xl lg:text-2xl font-bold">{programs.length}</div>
                <p className="text-xs text-muted-foreground">All time</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completed</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-xl lg:text-2xl font-bold">{completedPrograms}</div>
                <p className="text-xs text-muted-foreground">Programs</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-xl lg:text-2xl font-bold">{ongoingPrograms + plannedPrograms}</div>
                <p className="text-xs text-muted-foreground">Ongoing + Planned</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Participants</CardTitle>
                <UserCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-xl lg:text-2xl font-bold">{totalParticipants}</div>
                <p className="text-xs text-muted-foreground">Total reached</p>
              </CardContent>
            </Card>
          </div>

          {/* Program Types Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Programs by Type</CardTitle>
                <CardDescription>Distribution of health program categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">Immunization</span>
                    </div>
                    <span className="font-medium">{programsByType.immunization}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Nutrition</span>
                    </div>
                    <span className="font-medium">{programsByType.nutrition}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Health Education</span>
                    </div>
                    <span className="font-medium">{programsByType.health_education}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-sm">Disease Prevention</span>
                    </div>
                    <span className="font-medium">{programsByType.disease_prevention}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Programs</CardTitle>
                <CardDescription>Latest community health activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {programs
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .slice(0, 4)
                    .map((program) => (
                      <div key={program.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <Badge className={getStatusColor(program.status)} variant="secondary">
                              {getStatusIcon(program.status)}
                              <span className="ml-1">{program.status}</span>
                            </Badge>
                          </div>
                          <h4 className="font-medium text-gray-900 text-sm truncate">{program.name}</h4>
                          <p className="text-xs text-gray-600">{new Date(program.date).toLocaleDateString()} • {program.participants} participants</p>
                        </div>
                      </div>
                    ))}
                  {programs.length === 0 && (
                    <p className="text-gray-500 text-center py-8">No programs yet</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="programs" className="space-y-6 mt-6">
          {/* Programs List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {programs.map((program) => (
              <Card key={program.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{program.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {new Date(program.date).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(program.status)} variant="secondary">
                      {getStatusIcon(program.status)}
                      <span className="ml-1">{program.status}</span>
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge className={getTypeColor(program.type)} variant="outline">
                      {program.type.replace('_', ' ')}
                    </Badge>
                  </div>

                  <p className="text-sm text-gray-600">{program.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                      {program.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <UserCheck className="h-4 w-4 mr-2 text-gray-400" />
                      {program.participants} participants
                    </div>
                  </div>

                  <Button 
                    className="w-full mt-4" 
                    variant="outline"
                    onClick={() => handleViewProgram(program.id)}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {programs.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <div className="text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No community programs yet</p>
                  <p className="text-sm mt-1">Start by creating your first health program</p>
                  <Button 
                    onClick={() => setActiveTab('add-program')}
                    className="mt-4"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create First Program
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}