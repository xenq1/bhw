import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, Plus, Calendar, User, Phone, MapPin, Activity, Weight, Ruler, Thermometer } from 'lucide-react';
import { Child, HealthRecord } from '../App';
import { AddHealthRecordForm } from './AddHealthRecordForm';
import * as api from '../utils/supabase/api';

interface ChildProfileProps {
  child: Child;
  onBack: () => void;
  onUpdateChild: (child: Child) => void;
}

export function ChildProfile({ child, onBack, onUpdateChild }: ChildProfileProps) {
  const [showAddRecord, setShowAddRecord] = useState(false);

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    const ageInMs = today.getTime() - birthDate.getTime();
    const ageInDays = Math.floor(ageInMs / (1000 * 60 * 60 * 24));
    
    if (ageInDays < 365) {
      const months = Math.floor(ageInDays / 30);
      return months > 0 ? `${months} months` : `${ageInDays} days`;
    } else {
      const years = Math.floor(ageInDays / 365);
      const remainingMonths = Math.floor((ageInDays % 365) / 30);
      return remainingMonths > 0 ? `${years}y ${remainingMonths}m` : `${years} years`;
    }
  };

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case 'checkup': return 'bg-green-100 text-green-800';
      case 'vaccination': return 'bg-blue-100 text-blue-800';
      case 'illness': return 'bg-red-100 text-red-800';
      case 'growth': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRecordIcon = (type: string) => {
    switch (type) {
      case 'checkup': return <Activity className="h-4 w-4" />;
      case 'vaccination': return <Calendar className="h-4 w-4" />;
      case 'illness': return <Thermometer className="h-4 w-4" />;
      case 'growth': return <Weight className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const sortedHealthRecords = [...child.healthRecords].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const getLatestMeasurement = (type: 'weight' | 'height') => {
    const recordsWithMeasurement = child.healthRecords
      .filter(record => record.measurements?.[type])
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return recordsWithMeasurement.length > 0 ? recordsWithMeasurement[0].measurements![type] : null;
  };

  const handleAddHealthRecord = (newRecord: Omit<HealthRecord, 'id'>) => {
    const record: HealthRecord = {
      ...newRecord,
      id: Date.now().toString()
    };
    
    const updatedChild = {
      ...child,
      healthRecords: [...child.healthRecords, record]
    };
    
    onUpdateChild(updatedChild);
    
    // Call API to update in Supabase
    api.updateChild(updatedChild)
      .catch(error => {
        console.warn('Failed to update child in Supabase:', error);
      });
    
    setShowAddRecord(false);
  };

  if (showAddRecord) {
    return (
      <AddHealthRecordForm
        childName={`${child.firstName} ${child.lastName}`}
        onAddRecord={handleAddHealthRecord}
        onCancel={() => setShowAddRecord(false)}
      />
    );
  }

  const age = calculateAge(child.dateOfBirth);
  const latestWeight = getLatestMeasurement('weight');
  const latestHeight = getLatestMeasurement('height');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onBack} className="p-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              {child.firstName} {child.lastName}
            </h2>
            <p className="text-gray-600">{age} • Registered {new Date(child.registrationDate).toLocaleDateString()}</p>
          </div>
        </div>
        <Button onClick={() => setShowAddRecord(true)} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Health Record
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Child Information */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Child Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Date of Birth</label>
                <p className="text-sm">{new Date(child.dateOfBirth).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Gender</label>
                <p className="text-sm capitalize">{child.gender}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Guardian</label>
                <p className="text-sm">{child.guardianName}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Phone</label>
                <p className="text-sm">{child.guardianPhone}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Address</label>
                <p className="text-sm">{child.address}</p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Current Measurements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Weight className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Weight</span>
                </div>
                <span className="font-medium">
                  {latestWeight ? `${latestWeight} kg` : 'Not recorded'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Ruler className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Height</span>
                </div>
                <span className="font-medium">
                  {latestHeight ? `${latestHeight} cm` : 'Not recorded'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Activity className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Total Records</span>
                </div>
                <span className="font-medium">{child.healthRecords.length}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Health Records */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Health Records Timeline</CardTitle>
              <CardDescription>Complete medical history and health monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              {sortedHealthRecords.length > 0 ? (
                <div className="space-y-4">
                  {sortedHealthRecords.map((record, index) => (
                    <div key={record.id} className="relative">
                      {index < sortedHealthRecords.length - 1 && (
                        <div className="absolute left-6 top-12 w-0.5 h-8 bg-gray-200"></div>
                      )}
                      <div className="flex space-x-4">
                        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                          record.type === 'checkup' ? 'bg-green-100' :
                          record.type === 'vaccination' ? 'bg-blue-100' :
                          record.type === 'illness' ? 'bg-red-100' : 'bg-purple-100'
                        }`}>
                          {getRecordIcon(record.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge className={getRecordTypeColor(record.type)}>
                              {record.type}
                            </Badge>
                            <span className="text-sm text-gray-500">
                              {new Date(record.date).toLocaleDateString()}
                            </span>
                          </div>
                          <h4 className="font-medium text-gray-900 mb-1">{record.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{record.description}</p>
                          
                          {record.measurements && (
                            <div className="bg-gray-50 rounded-lg p-3 mb-2">
                              <div className="grid grid-cols-3 gap-4 text-sm">
                                {record.measurements.weight && (
                                  <div>
                                    <span className="text-gray-600">Weight:</span>
                                    <span className="ml-1 font-medium">{record.measurements.weight} kg</span>
                                  </div>
                                )}
                                {record.measurements.height && (
                                  <div>
                                    <span className="text-gray-600">Height:</span>
                                    <span className="ml-1 font-medium">{record.measurements.height} cm</span>
                                  </div>
                                )}
                                {record.measurements.temperature && (
                                  <div>
                                    <span className="text-gray-600">Temperature:</span>
                                    <span className="ml-1 font-medium">{record.measurements.temperature}°C</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                          
                          {record.notes && (
                            <div className="bg-blue-50 rounded-lg p-3 mb-2">
                              <p className="text-sm text-blue-800">{record.notes}</p>
                            </div>
                          )}
                          
                          <p className="text-xs text-gray-500">Provider: {record.provider}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Activity className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">No health records yet</p>
                  <p className="text-sm text-gray-400 mt-1">Add the first health record to start tracking</p>
                  <Button 
                    onClick={() => setShowAddRecord(true)}
                    className="mt-4"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Record
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}