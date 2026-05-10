import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Activity,
  CheckCircle,
  Clock,
  Target,
  BarChart3,
  Edit,
  Share,
  Copy,
  FileText,
  UserCheck,
  TrendingUp
} from 'lucide-react';
import { CommunityProgram } from '../App';

interface ProgramDetailsProps {
  program: CommunityProgram;
  onBack: () => void;
  onEditProgram?: (program: CommunityProgram) => void;
}

export function ProgramDetails({ program, onBack, onEditProgram }: ProgramDetailsProps) {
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
      case 'completed': return <CheckCircle className="h-5 w-5" />;
      case 'ongoing': return <Activity className="h-5 w-5" />;
      case 'planned': return <Clock className="h-5 w-5" />;
      default: return <Calendar className="h-5 w-5" />;
    }
  };

  const getTypeDescription = (type: string) => {
    switch (type) {
      case 'immunization': return 'Vaccination and immunization campaigns for disease prevention';
      case 'nutrition': return 'Nutritional support and supplementation programs';
      case 'health_education': return 'Community education on health practices and disease prevention';
      case 'disease_prevention': return 'Programs focused on preventing specific diseases and health conditions';
      default: return 'Community health program';
    }
  };

  const calculateDaysFromDate = (dateString: string) => {
    const programDate = new Date(dateString);
    const today = new Date();
    const diffTime = programDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysFromToday = calculateDaysFromDate(program.date);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack} className="p-2">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Program Details</h2>
          <p className="text-gray-600">Complete information about this community health program</p>
        </div>
      </div>

      {/* Program Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">{program.name}</CardTitle>
              <CardDescription className="mt-1">
                {getTypeDescription(program.type)}
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className={getStatusColor(program.status)} variant="secondary">
                {getStatusIcon(program.status)}
                <span className="ml-1">{program.status}</span>
              </Badge>
              <Badge className={getTypeColor(program.type)} variant="outline">
                {program.type.replace('_', ' ')}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Calendar className="h-6 w-6 mx-auto mb-2 text-blue-600" />
              <p className="text-lg font-semibold text-blue-600">
                {new Date(program.date).toLocaleDateString()}
              </p>
              <p className="text-sm text-blue-700">
                {daysFromToday > 0 ? `In ${daysFromToday} days` : 
                 daysFromToday === 0 ? 'Today' : 
                 `${Math.abs(daysFromToday)} days ago`}
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Users className="h-6 w-6 mx-auto mb-2 text-green-600" />
              <p className="text-lg font-semibold text-green-600">{program.participants}</p>
              <p className="text-sm text-green-700">Participants</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <MapPin className="h-6 w-6 mx-auto mb-2 text-purple-600" />
              <p className="text-lg font-semibold text-purple-600 text-sm">{program.location}</p>
              <p className="text-sm text-purple-700">Location</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Target className="h-6 w-6 mx-auto mb-2 text-orange-600" />
              <p className="text-lg font-semibold text-orange-600 capitalize">{program.type.replace('_', ' ')}</p>
              <p className="text-sm text-orange-700">Program Type</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Program Description */}
      <Card>
        <CardHeader>
          <CardTitle>Program Description</CardTitle>
          <CardDescription>Detailed information about this health program</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{program.description}</p>
        </CardContent>
      </Card>

      {/* Program Timeline and Status */}
      <Card>
        <CardHeader>
          <CardTitle>Timeline & Status</CardTitle>
          <CardDescription>Program execution timeline and current status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Scheduled Date</p>
                  <p className="text-sm text-gray-600">{new Date(program.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</p>
                </div>
              </div>
              <Badge className={getStatusColor(program.status)} variant="secondary">
                {program.status}
              </Badge>
            </div>

            {program.status === 'completed' && (
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-800">Program Completed Successfully</h4>
                    <p className="text-sm text-green-600 mt-1">
                      This program has been completed with {program.participants} participants.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {program.status === 'ongoing' && (
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start space-x-3">
                  <Activity className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-800">Program Currently Active</h4>
                    <p className="text-sm text-blue-600 mt-1">
                      This program is currently being implemented.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {program.status === 'planned' && daysFromToday > 0 && (
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-start space-x-3">
                  <Clock className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-800">Upcoming Program</h4>
                    <p className="text-sm text-yellow-600 mt-1">
                      This program is scheduled to start in {daysFromToday} day{daysFromToday === 1 ? '' : 's'}.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Location Details */}
      <Card>
        <CardHeader>
          <CardTitle>Location & Logistics</CardTitle>
          <CardDescription>Venue and logistical information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-start space-x-3">
            <MapPin className="h-5 w-5 text-gray-400 mt-1" />
            <div>
              <h4 className="font-medium text-gray-900">Program Venue</h4>
              <p className="text-gray-600">{program.location}</p>
              <p className="text-sm text-gray-500 mt-1">
                Ensure the venue is accessible and has adequate facilities for {program.participants} participants.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Participation Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Participation Analysis</CardTitle>
          <CardDescription>Community engagement and participation metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <UserCheck className="h-6 w-6 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-blue-600">{program.participants}</p>
              <p className="text-sm text-blue-700">Total Participants</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <TrendingUp className="h-6 w-6 mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-bold text-green-600">
                {program.participants > 50 ? 'High' : program.participants > 20 ? 'Medium' : 'Low'}
              </p>
              <p className="text-sm text-green-700">Engagement Level</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <BarChart3 className="h-6 w-6 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-purple-600">
                {program.status === 'completed' ? '100%' : program.status === 'ongoing' ? '50%' : '0%'}
              </p>
              <p className="text-sm text-purple-700">Completion Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Program Impact */}
      <Card>
        <CardHeader>
          <CardTitle>Expected Impact</CardTitle>
          <CardDescription>Community health outcomes and benefits</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {program.type === 'immunization' && (
              <div className="p-3 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-800">Disease Prevention</h4>
                <p className="text-sm text-blue-600 mt-1">
                  Protects {program.participants} individuals from vaccine-preventable diseases, contributing to community immunity.
                </p>
              </div>
            )}
            {program.type === 'nutrition' && (
              <div className="p-3 bg-green-50 rounded-lg">
                <h4 className="font-medium text-green-800">Nutritional Health</h4>
                <p className="text-sm text-green-600 mt-1">
                  Improves nutritional status and reduces malnutrition rates among {program.participants} beneficiaries.
                </p>
              </div>
            )}
            {program.type === 'health_education' && (
              <div className="p-3 bg-purple-50 rounded-lg">
                <h4 className="font-medium text-purple-800">Health Awareness</h4>
                <p className="text-sm text-purple-600 mt-1">
                  Increases health knowledge and promotes healthy behaviors among {program.participants} community members.
                </p>
              </div>
            )}
            {program.type === 'disease_prevention' && (
              <div className="p-3 bg-red-50 rounded-lg">
                <h4 className="font-medium text-red-800">Disease Control</h4>
                <p className="text-sm text-red-600 mt-1">
                  Reduces disease transmission and promotes preventive measures among {program.participants} participants.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>Actions</CardTitle>
          <CardDescription>Available actions for this program</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="sm" onClick={() => onEditProgram && onEditProgram(program)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Program
            </Button>
            <Button variant="outline" size="sm">
              <Copy className="h-4 w-4 mr-2" />
              Duplicate Program
            </Button>
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share Details
            </Button>
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            {program.status === 'planned' && (
              <Button variant="outline" size="sm">
                <Activity className="h-4 w-4 mr-2" />
                Start Program
              </Button>
            )}
            {program.status === 'ongoing' && (
              <Button variant="outline" size="sm">
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark Complete
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}