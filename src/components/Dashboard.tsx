import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer
} from 'recharts';
import { 
  Users, 
  Activity as ActivityIcon, 
  TrendingUp, 
  Eye, 
  Heart,
  Baby,
  UserCheck,
  AlertTriangle,
  CheckCircle,
  Syringe,
  Scale
} from 'lucide-react';
import { Child, Mother, CommunityProgram, User, Household, Activity } from '../App';

interface DashboardProps {
  children: Child[];
  mothers: Mother[];
  programs: CommunityProgram[];
  households: Household[];
  activities: Activity[];
  currentUser: User;
  onViewChild: (childId: string) => void;
  onNavigate: (view: 'maternal' | 'children' | 'community' | 'reports' | 'households') => void;
}

export function Dashboard({ children, mothers, programs, households, activities, currentUser, onViewChild, onNavigate }: DashboardProps) {
  const totalChildren = children.length;
  const totalMothers = mothers.length;
  
  const pregnantMothers = mothers.filter(mother => 
    mother.pregnancyRecords.some(record => record.type === 'prenatal')
  ).length;

  // Calculate immunizations due this week
  const today = new Date();
  const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  
  const immunizationsDue = children.filter(child => {
    const birthDate = new Date(child.dateOfBirth);
    const ageInMonths = Math.floor((today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 30.44));
    
    // Check if child is due for specific vaccines based on age
    const dueAges = [2, 3, 4, 6, 9, 12, 18, 24, 36, 48, 60]; // months when vaccines are due
    return dueAges.some(dueAge => {
      const dueDate = new Date(birthDate.getTime() + dueAge * 30.44 * 24 * 60 * 60 * 1000);
      return dueDate >= today && dueDate <= nextWeek;
    });
  }).length;

  // Alerts for underweight/malnourished children
  const undernourishedChildren = children.filter(child => {
    const nutritionRecords = child.nutritionRecords || [];
    if (nutritionRecords.length === 0) return false;
    const latestNutrition = nutritionRecords
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
    return latestNutrition && ['underweight', 'stunted', 'wasted'].includes(latestNutrition.nutritionalStatus);
  });

  // Statistics data
  const vitaminACoverage = children.filter(child => 
    (child.nutritionRecords || []).some(record => record.vitaminA)
  ).length;
  
  const dewormingCoverage = children.filter(child => 
    (child.nutritionRecords || []).some(record => record.deworming)
  ).length;
  
  const maternalCheckups = mothers.reduce((sum, mother) => 
    sum + (mother.pregnancyRecords || []).filter(record => record.type === 'prenatal').length, 0
  );

  const upcomingPrograms = programs.filter(program => 
    program.status === 'planned' && new Date(program.date) >= today
  );

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-4 lg:p-6 text-white">
        <h2 className="text-xl lg:text-2xl font-semibold mb-2">Welcome, {currentUser.name}!</h2>
        <p className="text-blue-100 text-sm lg:text-base">
          Health monitoring overview for {currentUser.barangay}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Children</CardTitle>
            <Baby className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl lg:text-2xl font-bold">{totalChildren}</div>
            <p className="text-xs text-muted-foreground">Enrolled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pregnant Mothers</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl lg:text-2xl font-bold">{pregnantMothers}</div>
            <p className="text-xs text-muted-foreground">Monitored</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Immunizations Due</CardTitle>
            <Syringe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl lg:text-2xl font-bold">{immunizationsDue}</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Programs</CardTitle>
            <ActivityIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl lg:text-2xl font-bold">{upcomingPrograms.length}</div>
            <p className="text-xs text-muted-foreground">Scheduled</p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts Section */}
      {undernourishedChildren.length > 0 && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Nutrition Alert:</strong> {undernourishedChildren.length} children requiring immediate attention for malnutrition.
            <Button 
              variant="outline" 
              size="sm" 
              className="ml-2 text-orange-700 border-orange-300 hover:bg-orange-100"
              onClick={() => onNavigate('children')}
            >
              View Details
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Statistics */}
      {/* Recent Activities and Upcoming Programs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest actions (add, edit, delete)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activities.length > 0 ? (
                activities.slice(0, 5).map((activity) => {
                  const getActionColor = (action: string) => {
                    switch (action) {
                      case 'add': return 'bg-green-100 text-green-800';
                      case 'edit': return 'bg-blue-100 text-blue-800';
                      case 'delete': return 'bg-red-100 text-red-800';
                      default: return 'bg-gray-100 text-gray-800';
                    }
                  };

                  const getActionIcon = (action: string) => {
                    switch (action) {
                      case 'add': return '+';
                      case 'edit': return '✎';
                      case 'delete': return '✕';
                      default: return '•';
                    }
                  };

                  return (
                    <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge className={getActionColor(activity.action)}>
                            {getActionIcon(activity.action)} {activity.action}
                          </Badge>
                          <span className="text-sm font-medium truncate">{activity.entityName}</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          {new Date(activity.timestamp).toLocaleTimeString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-xs ml-2 capitalize">
                        {activity.entityType}
                      </Badge>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500 text-center py-8">No recent activities</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Programs */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Programs</CardTitle>
            <CardDescription>Scheduled community health programs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingPrograms.length > 0 ? (
                upcomingPrograms.slice(0, 4).map((program) => (
                  <div key={program.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 text-sm truncate">{program.name}</h4>
                      <p className="text-xs text-gray-600">{new Date(program.date).toLocaleDateString()}</p>
                      <p className="text-xs text-gray-500">{program.location}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {program.type.replace('_', ' ')}
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No upcoming programs</p>
              )}
              <Button 
                variant="outline" 
                className="w-full mt-4" 
                onClick={() => onNavigate('community')}
              >
                View All Programs
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>


    </div>
  );
}