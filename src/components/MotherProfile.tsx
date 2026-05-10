import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { 
  ArrowLeft,
  MapPin,
  Phone,
  Calendar,
  Heart,
  Activity,
  Plus,
  User,
  AlertTriangle,
  Baby,
  Scale,
  Thermometer
} from 'lucide-react';
import { Mother, Household } from '../App';

interface MotherProfileProps {
  mother: Mother;
  households: Household[];
  onBack: () => void;
  onUpdateMother?: (updatedMother: Mother) => void;
  onAddCheckupRecord?: () => void;
}

export function MotherProfile({ mother, households, onBack, onUpdateMother, onAddCheckupRecord }: MotherProfileProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    return Math.floor((today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
  };

  const household = households.find(h => h.id === mother.householdId);

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case 'prenatal': return 'bg-blue-100 text-blue-800';
      case 'delivery': return 'bg-purple-100 text-purple-800';
      case 'postnatal': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRecordTypeIcon = (type: string) => {
    switch (type) {
      case 'prenatal': return <Heart className="h-4 w-4" />;
      case 'delivery': return <Baby className="h-4 w-4" />;
      case 'postnatal': return <Activity className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  const latestRecord = mother.pregnancyRecords.length > 0 
    ? mother.pregnancyRecords.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]
    : null;

  const isPregnant = mother.pregnancyRecords.some(record => record.type === 'prenatal') && 
                    !mother.pregnancyRecords.some(record => record.type === 'delivery');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack} className="p-2">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Mother Profile</h2>
          <p className="text-gray-600">Complete maternal health information and records</p>
        </div>
      </div>

      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full">
                <Heart className="h-8 w-8 text-pink-600" />
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {mother.firstName} {mother.lastName}
                  </h3>
                  {isPregnant && (
                    <Badge className="bg-pink-100 text-pink-800">
                      Currently Pregnant
                    </Badge>
                  )}
                </div>
                <p className="text-gray-600">{calculateAge(mother.dateOfBirth)} years old</p>
                <p className="text-sm text-gray-500">
                  Registered: {new Date(mother.registrationDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            {onAddCheckupRecord && (
              <Button 
                variant="outline" 
                size="sm"
                onClick={onAddCheckupRecord}
                className="bg-gradient-to-r from-blue-50 to-pink-50 hover:from-blue-100 hover:to-pink-100 border-blue-200"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Check-up
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="records">Records ({mother.pregnancyRecords.length})</TabsTrigger>
          <TabsTrigger value="risk-factors">Risk Factors</TabsTrigger>
          <TabsTrigger value="notes">Notes ({mother.notes.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Personal Information */}
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center space-x-3">
                    <User className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Full Name</p>
                      <p className="text-sm text-gray-600">{mother.firstName} {mother.lastName}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Date of Birth</p>
                      <p className="text-sm text-gray-600">{new Date(mother.dateOfBirth).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Address</p>
                      <p className="text-sm text-gray-600">{mother.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Phone</p>
                      <p className="text-sm text-gray-600">{mother.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Emergency Contact</p>
                      <p className="text-sm text-gray-600">{mother.emergencyContact}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pregnancy Information */}
            <Card>
              <CardHeader>
                <CardTitle>Current Pregnancy Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Pregnancy Number</p>
                    <p className="text-lg font-semibold text-pink-600">#{mother.pregnancyNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Total Records</p>
                    <p className="text-lg font-semibold text-blue-600">{mother.pregnancyRecords.length}</p>
                  </div>
                </div>
                
                {mother.lmp && (
                  <div>
                    <p className="text-sm font-medium text-gray-900">Last Menstrual Period</p>
                    <p className="text-sm text-gray-600">{new Date(mother.lmp).toLocaleDateString()}</p>
                  </div>
                )}
                
                {mother.edc && (
                  <div>
                    <p className="text-sm font-medium text-gray-900">Expected Date of Delivery</p>
                    <p className="text-sm text-gray-600">{new Date(mother.edc).toLocaleDateString()}</p>
                  </div>
                )}

                {household && (
                  <div>
                    <p className="text-sm font-medium text-gray-900">Household</p>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{household.householdId}</Badge>
                      <span className="text-sm text-gray-600">{household.familyHead}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Latest Record */}
          {latestRecord && (
            <Card>
              <CardHeader>
                <CardTitle>Latest Health Record</CardTitle>
                <CardDescription>Most recent maternal health check-up</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                  <Badge className={getRecordTypeColor(latestRecord.type)} variant="secondary">
                    {getRecordTypeIcon(latestRecord.type)}
                    <span className="ml-1">{latestRecord.type}</span>
                  </Badge>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-gray-900">
                        {new Date(latestRecord.date).toLocaleDateString()}
                      </p>
                      {latestRecord.gestationalWeek && (
                        <Badge variant="outline">Week {latestRecord.gestationalWeek}</Badge>
                      )}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      {latestRecord.bloodPressure && (
                        <div>
                          <p className="text-gray-600">Blood Pressure</p>
                          <p className="font-medium">{latestRecord.bloodPressure}</p>
                        </div>
                      )}
                      {latestRecord.weight && (
                        <div>
                          <p className="text-gray-600">Weight</p>
                          <p className="font-medium">{latestRecord.weight} kg</p>
                        </div>
                      )}
                      {latestRecord.ttShots && (
                        <div>
                          <p className="text-gray-600">TT Shots</p>
                          <p className="font-medium">{latestRecord.ttShots}</p>
                        </div>
                      )}
                      {latestRecord.ironFolicAcid !== undefined && (
                        <div>
                          <p className="text-gray-600">Iron/Folic Acid</p>
                          <p className="font-medium">{latestRecord.ironFolicAcid ? 'Yes' : 'No'}</p>
                        </div>
                      )}
                    </div>
                    {latestRecord.notes && (
                      <p className="text-sm text-gray-600 mt-2">{latestRecord.notes}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="records" className="space-y-6 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Pregnancy Records</h3>
            {onAddCheckupRecord && (
              <Button 
                size="sm"
                onClick={onAddCheckupRecord}
                className="bg-gradient-to-r from-blue-600 to-pink-600 hover:from-blue-700 hover:to-pink-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Check-up Record
              </Button>
            )}
          </div>

          <div className="space-y-4">
            {mother.pregnancyRecords
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map((record, index) => (
                <Card key={record.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Badge className={getRecordTypeColor(record.type)} variant="secondary">
                          {getRecordTypeIcon(record.type)}
                          <span className="ml-1">{record.type}</span>
                        </Badge>
                        <div>
                          <p className="font-medium text-gray-900">
                            {new Date(record.date).toLocaleDateString()}
                          </p>
                          <p className="text-sm text-gray-600">Provider: {record.provider}</p>
                        </div>
                      </div>
                      {record.gestationalWeek && (
                        <Badge variant="outline">Week {record.gestationalWeek}</Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      {record.bloodPressure && (
                        <div className="flex items-center space-x-2">
                          <Thermometer className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-gray-600">Blood Pressure</p>
                            <p className="font-medium">{record.bloodPressure}</p>
                          </div>
                        </div>
                      )}
                      {record.weight && (
                        <div className="flex items-center space-x-2">
                          <Scale className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-gray-600">Weight</p>
                            <p className="font-medium">{record.weight} kg</p>
                          </div>
                        </div>
                      )}
                      {record.ttShots && (
                        <div>
                          <p className="text-gray-600">TT Shots</p>
                          <p className="font-medium">{record.ttShots}</p>
                        </div>
                      )}
                      {record.ironFolicAcid !== undefined && (
                        <div>
                          <p className="text-gray-600">Iron/Folic Acid</p>
                          <p className="font-medium">{record.ironFolicAcid ? 'Yes' : 'No'}</p>
                        </div>
                      )}
                    </div>

                    {record.birthOutcome && (
                      <div className="mt-3 p-3 bg-purple-50 rounded-lg">
                        <h4 className="font-medium text-purple-900 mb-2">Birth Outcome</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                          <div>
                            <p className="text-purple-600">Birth Weight</p>
                            <p className="font-medium">{record.birthOutcome.birthWeight} kg</p>
                          </div>
                          <div>
                            <p className="text-purple-600">Delivery Place</p>
                            <p className="font-medium">{record.birthOutcome.deliveryPlace}</p>
                          </div>
                          <div>
                            <p className="text-purple-600">Attended By</p>
                            <p className="font-medium">{record.birthOutcome.attendedBy}</p>
                          </div>
                        </div>
                        {record.birthOutcome.complications && (
                          <div className="mt-2">
                            <p className="text-purple-600 text-sm">Complications</p>
                            <p className="text-sm">{record.birthOutcome.complications}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {record.notes && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700">{record.notes}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}

            {mother.pregnancyRecords.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Heart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-500">No pregnancy records yet</p>
                  <Button className="mt-4" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Record
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="risk-factors" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                <span>Risk Factors</span>
              </CardTitle>
              <CardDescription>Known risk factors for this pregnancy</CardDescription>
            </CardHeader>
            <CardContent>
              {mother.riskFactors.length > 0 ? (
                <div className="space-y-3">
                  {mother.riskFactors.map((factor, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-orange-500" />
                      <span className="text-orange-800">{factor}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-500">No identified risk factors</p>
                  <p className="text-sm text-gray-400 mt-1">This is good news for a healthy pregnancy</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notes" className="space-y-6 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Clinical Notes</h3>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Note
            </Button>
          </div>

          <div className="space-y-4">
            {mother.notes
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map((note) => (
                <Card key={note.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-gray-900">
                        {new Date(note.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-600">by {note.provider}</p>
                    </div>
                    <p className="text-gray-700">{note.content}</p>
                  </CardContent>
                </Card>
              ))}

            {mother.notes.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-500">No clinical notes yet</p>
                  <Button className="mt-4" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Note
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}