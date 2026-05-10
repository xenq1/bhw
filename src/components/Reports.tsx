import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  FileText, 
  Download, 
  BarChart3, 
  TrendingUp,
  Users,
  Heart,
  Baby,
  Calendar
} from 'lucide-react';
import { Child, Mother, CommunityProgram } from '../App';

interface ReportsProps {
  children: Child[];
  mothers: Mother[];
  programs: CommunityProgram[];
}

export function Reports({ children, mothers, programs }: ReportsProps) {
  try {
    // Calculate statistics
    const totalChildren = children?.length || 0;
    const totalMothers = mothers?.length || 0;
    const totalPrograms = programs?.length || 0;

    const childrenByAge = {
      infant: (children || []).filter(child => {
        if (!child || !child.dateOfBirth) return false;
        const age = new Date().getFullYear() - new Date(child.dateOfBirth).getFullYear();
        return age < 1;
      }).length,
      toddler: (children || []).filter(child => {
        if (!child || !child.dateOfBirth) return false;
        const age = new Date().getFullYear() - new Date(child.dateOfBirth).getFullYear();
        return age >= 1 && age < 3;
      }).length,
      preschool: (children || []).filter(child => {
        if (!child || !child.dateOfBirth) return false;
        const age = new Date().getFullYear() - new Date(child.dateOfBirth).getFullYear();
        return age >= 3 && age < 6;
      }).length,
      school: (children || []).filter(child => {
        if (!child || !child.dateOfBirth) return false;
        const age = new Date().getFullYear() - new Date(child.dateOfBirth).getFullYear();
        return age >= 6;
      }).length
    };

    const genderDistribution = {
      male: (children || []).filter(child => child && child.gender === 'male').length,
      female: (children || []).filter(child => child && child.gender === 'female').length
    };

    const pregnantMothers = (mothers || []).filter(mother => 
      mother && mother.pregnancyRecords && mother.pregnancyRecords.some(record => record.type === 'prenatal')
    ).length;

    const recentDeliveries = (mothers || []).filter(mother =>
      mother && mother.pregnancyRecords && mother.pregnancyRecords.some(record => {
        const recordDate = new Date(record.date);
        const monthsAgo = new Date();
        monthsAgo.setMonth(monthsAgo.getMonth() - 3);
        return record.type === 'delivery' && recordDate >= monthsAgo;
      })
    ).length;

    const programsByType = {
      immunization: (programs || []).filter(p => p && p.type === 'immunization').length,
      nutrition: (programs || []).filter(p => p && p.type === 'nutrition').length,
      health_education: (programs || []).filter(p => p && p.type === 'health_education').length,
      disease_prevention: (programs || []).filter(p => p && p.type === 'disease_prevention').length,
    };

    const completedPrograms = (programs || []).filter(p => p && p.status === 'completed').length;
    const totalParticipants = (programs || []).reduce((sum, p) => sum + (p?.participants || 0), 0);

    const healthRecords = (children || []).reduce((sum, child) => sum + (child?.healthRecords?.length || 0), 0);
    const pregnancyRecords = (mothers || []).reduce((sum, mother) => sum + (mother?.pregnancyRecords?.length || 0), 0);

    const generateReport = (type: string) => {
      alert(`${type} report would be downloaded in a real implementation`);
    };

    return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Health Reports</h2>
        <p className="text-gray-600 mt-1">View and generate health monitoring reports</p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="children">Children</TabsTrigger>
          <TabsTrigger value="maternal">Maternal</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Children</CardTitle>
                <Baby className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalChildren}</div>
                <p className="text-xs text-muted-foreground">Registered</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Mothers</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalMothers}</div>
                <p className="text-xs text-muted-foreground">Registered</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Programs</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalPrograms}</div>
                <p className="text-xs text-muted-foreground">All time</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Health Records</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{healthRecords + pregnancyRecords}</div>
                <p className="text-xs text-muted-foreground">Total records</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Report Downloads */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Reports</CardTitle>
              <CardDescription>Generate and download common reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => generateReport('Monthly Summary')}
                >
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                  <span>Monthly Summary</span>
                  <span className="text-xs text-gray-500">All services overview</span>
                </Button>

                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => generateReport('Child Health')}
                >
                  <Baby className="h-6 w-6 text-green-600" />
                  <span>Child Health Report</span>
                  <span className="text-xs text-gray-500">Growth & immunization</span>
                </Button>

                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                  onClick={() => generateReport('Maternal Health')}
                >
                  <Heart className="h-6 w-6 text-pink-600" />
                  <span>Maternal Health Report</span>
                  <span className="text-xs text-gray-500">Pregnancy monitoring</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="children" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Age Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Children by Age Group</CardTitle>
                <CardDescription>Distribution of registered children</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Infants (0-1 year)</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${totalChildren > 0 ? (childrenByAge.infant / totalChildren) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{childrenByAge.infant}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Toddlers (1-3 years)</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${totalChildren > 0 ? (childrenByAge.toddler / totalChildren) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{childrenByAge.toddler}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Preschool (3-6 years)</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-purple-600 h-2 rounded-full" 
                          style={{ width: `${totalChildren > 0 ? (childrenByAge.preschool / totalChildren) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{childrenByAge.preschool}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">School Age (6+ years)</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-orange-600 h-2 rounded-full" 
                          style={{ width: `${totalChildren > 0 ? (childrenByAge.school / totalChildren) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{childrenByAge.school}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Gender Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Gender Distribution</CardTitle>
                <CardDescription>Male vs Female children</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Male</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-blue-600 h-3 rounded-full" 
                          style={{ width: `${totalChildren > 0 ? (genderDistribution.male / totalChildren) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{genderDistribution.male}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Female</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-pink-600 h-3 rounded-full" 
                          style={{ width: `${totalChildren > 0 ? (genderDistribution.female / totalChildren) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{genderDistribution.female}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <Button 
                    onClick={() => generateReport('Children Demographics')}
                    className="w-full"
                    variant="outline"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Children Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="maternal" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Maternal Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Maternal Health Statistics</CardTitle>
                <CardDescription>Current maternal care status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-pink-50 rounded-lg">
                    <div>
                      <p className="font-medium">Currently Pregnant</p>
                      <p className="text-sm text-gray-600">Under prenatal care</p>
                    </div>
                    <Badge className="bg-pink-100 text-pink-800">{pregnantMothers}</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium">Recent Deliveries</p>
                      <p className="text-sm text-gray-600">Last 3 months</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">{recentDeliveries}</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">Total Records</p>
                      <p className="text-sm text-gray-600">Pregnancy records</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">{pregnancyRecords}</Badge>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <Button 
                    onClick={() => generateReport('Maternal Health')}
                    className="w-full"
                    variant="outline"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Maternal Report
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Maternal Activities</CardTitle>
                <CardDescription>Latest pregnancy records</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {(mothers || []).flatMap(mother => 
                    mother && mother.pregnancyRecords ? mother.pregnancyRecords.map(record => ({
                      ...record,
                      motherName: mother.firstName && mother.lastName ? `${mother.firstName} ${mother.lastName}` : 'Unknown'
                    })) : []
                  )
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .slice(0, 5)
                  .map((record, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">{record.motherName}</span>
                        <Badge className={
                          record.type === 'prenatal' ? 'bg-pink-100 text-pink-800' :
                          record.type === 'delivery' ? 'bg-purple-100 text-purple-800' :
                          'bg-blue-100 text-blue-800'
                        }>
                          {record.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600">{new Date(record.date).toLocaleDateString()}</p>
                      {record.gestationalWeek && (
                        <p className="text-xs text-gray-600">Week {record.gestationalWeek}</p>
                      )}
                    </div>
                  ))}
                  {pregnancyRecords === 0 && (
                    <p className="text-gray-500 text-center py-4">No maternal records yet</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="community" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Program Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Programs by Type</CardTitle>
                <CardDescription>Community health program distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Immunization</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${totalPrograms > 0 ? (programsByType.immunization / totalPrograms) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{programsByType.immunization}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Nutrition</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${totalPrograms > 0 ? (programsByType.nutrition / totalPrograms) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{programsByType.nutrition}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Health Education</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-purple-600 h-2 rounded-full" 
                          style={{ width: `${totalPrograms > 0 ? (programsByType.health_education / totalPrograms) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{programsByType.health_education}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Disease Prevention</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-red-600 h-2 rounded-full" 
                          style={{ width: `${totalPrograms > 0 ? (programsByType.disease_prevention / totalPrograms) * 100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="font-medium">{programsByType.disease_prevention}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Program Impact */}
            <Card>
              <CardHeader>
                <CardTitle>Program Impact</CardTitle>
                <CardDescription>Community reach and completion</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">Completed Programs</p>
                      <p className="text-sm text-gray-600">Successfully finished</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">{completedPrograms}</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium">Total Participants</p>
                      <p className="text-sm text-gray-600">Community reach</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">{totalParticipants}</Badge>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <Button 
                    onClick={() => generateReport('Community Programs')}
                    className="w-full"
                    variant="outline"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Community Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
    );
  } catch (error) {
    console.error('Reports component error:', error);
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Health Reports</h2>
          <p className="text-gray-600 mt-1">Error loading reports</p>
        </div>
        <Card>
          <CardContent className="pt-6">
            <p className="text-red-600">An error occurred while loading the reports. Please refresh the page.</p>
          </CardContent>
        </Card>
      </div>
    );
  }
}