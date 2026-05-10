import { useState, useMemo, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Search, Download, Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Child, Household } from '../App';
import { AddChildFormSimple } from './AddChildFormSimple';
import * as api from '../utils/supabase/api';

interface ChildrenListProps {
  children: Child[];
  onViewChild: (childId: string) => void;
  households: Household[];
  onAddChild?: (child: Omit<Child, 'id' | 'registrationDate' | 'healthRecords' | 'immunizations' | 'nutritionRecords' | 'notes'>) => Promise<void>;
  onEditChild?: (childId: string) => void;
  onDeleteChild?: (childId: string) => void;
  userId?: string;
  barangay?: string;
}

export function ChildrenList({ children, onViewChild, households, onAddChild, onEditChild, onDeleteChild, userId, barangay }: ChildrenListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGender, setFilterGender] = useState<'all' | 'male' | 'female'>('all');
  const [filterSEStatus, setFilterSEStatus] = useState<'all' | 'NHTS' | 'Non-NHTS'>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const filteredChildren = useMemo(() => {
    return children.filter(child => {
      const matchesSearch = searchTerm === '' ||
        child.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        child.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        child.motherFirstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        child.motherLastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        child.familySerialNumber?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesGender = filterGender === 'all' || child.gender === filterGender;
      const matchesSEStatus = filterSEStatus === 'all' || child.seStatus === filterSEStatus;
      
      return matchesSearch && matchesGender && matchesSEStatus;
    });
  }, [children, searchTerm, filterGender, filterSEStatus]);

  const formatDate = useCallback((dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: '2-digit'
    });
  }, []);

  const getChildName = useCallback((child: Child) => {
    return `${child.lastName}, ${child.firstName}${child.middleInitial ? ' ' + child.middleInitial + '.' : ''}`;
  }, []);

  const getMotherName = useCallback((child: Child) => {
    return `${child.motherLastName}, ${child.motherFirstName}${child.motherMiddleInitial ? ' ' + child.motherMiddleInitial + '.' : ''}`;
  }, []);

  const getBirthWeightStatusLabel = useCallback((status: string | undefined) => {
    switch (status) {
      case 'L': return 'L: Low';
      case 'N': return 'N: Normal';
      case 'U': return 'U: Unknown';
      default: return 'U: Unknown';
    }
  }, []);

  const handleAddChild = useCallback(async (childData: Omit<Child, 'id' | 'registrationDate' | 'healthRecords' | 'immunizations' | 'nutritionRecords' | 'notes'>) => {
    const newChild: Child = {
      ...childData,
      id: Date.now().toString(),
      registrationDate: new Date().toISOString().split('T')[0],
      healthRecords: [],
      immunizations: [],
      nutritionRecords: [],
      notes: []
    };
    
    try {
      // Call parent handler which saves to Supabase
      if (onAddChild) {
        await onAddChild(newChild);
      }
      setShowAddForm(false);
    } catch (error) {
      console.error('Error adding child:', error);
    }
  }, [onAddChild]);

  if (showAddForm) {
    return (
      <AddChildFormSimple
        onAddChild={handleAddChild}
        onCancel={() => setShowAddForm(false)}
        households={households}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Target Client List - Children (0-59 months old)</h2>
        <p className="text-gray-600 mt-1">Child Health Registry - Spreadsheet View</p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search by child name, mother name, or family serial number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <div className="flex gap-2">
                <Button
                  variant={filterGender === 'all' ? 'default' : 'outline'}
                  onClick={() => setFilterGender('all')}
                  size="sm"
                >
                  All Gender
                </Button>
                <Button
                  variant={filterGender === 'male' ? 'default' : 'outline'}
                  onClick={() => setFilterGender('male')}
                  size="sm"
                >
                  Male
                </Button>
                <Button
                  variant={filterGender === 'female' ? 'default' : 'outline'}
                  onClick={() => setFilterGender('female')}
                  size="sm"
                >
                  Female
                </Button>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filterSEStatus === 'all' ? 'default' : 'outline'}
                  onClick={() => setFilterSEStatus('all')}
                  size="sm"
                >
                  All SE Status
                </Button>
                <Button
                  variant={filterSEStatus === 'NHTS' ? 'default' : 'outline'}
                  onClick={() => setFilterSEStatus('NHTS')}
                  size="sm"
                >
                  NHTS
                </Button>
                <Button
                  variant={filterSEStatus === 'Non-NHTS' ? 'default' : 'outline'}
                  onClick={() => setFilterSEStatus('Non-NHTS')}
                  size="sm"
                >
                  Non-NHTS
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary and Actions */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing {filteredChildren.length} of {children.length} children
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm" onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Child
          </Button>
        </div>
      </div>

      {/* Data Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto relative">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="w-12 text-center border-r border-gray-300" rowSpan={4}>No.</TableHead>
                  <TableHead className="sticky left-0 z-10 bg-gray-50 text-center min-w-48 border-r-2 border-gray-400" rowSpan={4} style={{ boxShadow: '-4px 0 0 0 white, 2px 0 4px rgba(0,0,0,0.1)' }}>Name of Child</TableHead>
                  <TableHead className="min-w-24 border-r border-gray-300" rowSpan={4}>Date of Registration</TableHead>
                  <TableHead className="min-w-24 border-r border-gray-300" rowSpan={4}>Date of Birth</TableHead>
                  <TableHead className="min-w-32 border-r border-gray-300" rowSpan={4}>Family Serial Number</TableHead>
                  <TableHead className="text-center border-r border-gray-300" rowSpan={4}>SE Status</TableHead>
                  <TableHead className="text-center border-r border-gray-300" rowSpan={4}>Sex</TableHead>
                  <TableHead className="min-w-48 border-r border-gray-300" rowSpan={4}>Complete Name of Mother</TableHead>
                  <TableHead className="text-center min-w-64 border-r border-gray-300" rowSpan={4}>Complete Address</TableHead>
                  <TableHead className="text-center text-xs border-r border-gray-300 min-w-64" colSpan={2}>Child Protected at Birth (CPAB)<br/>(counts should be consistent with Maternal TCL Livebirths)</TableHead>
                  <TableHead className="text-center border-l-2 border-blue-200 bg-blue-50 border-r border-gray-300" colSpan={5}>Newborn (0-28 days old)</TableHead>
                  <TableHead className="text-center border-l-2 border-green-200 bg-green-50 border-r border-gray-300" colSpan={15}>1-3 months old</TableHead>
                  <TableHead className="text-center border-l-2 border-orange-200 bg-orange-50 border-r border-gray-300" colSpan={10}>6-11 months old</TableHead>
                  <TableHead className="text-center border-l-2 border-purple-200 bg-purple-50 border-r border-gray-300" colSpan={6}>12 months old</TableHead>
                  <TableHead className="text-center border-l-2 border-indigo-200 bg-indigo-50 border-r border-gray-300" colSpan={8}>12-23 months old</TableHead>
                  <TableHead className="text-center border-l-2 border-teal-200 bg-teal-50 border-r border-gray-300" colSpan={8}>24-35 months old</TableHead>
                  <TableHead className="text-center border-l-2 border-cyan-200 bg-cyan-50 border-r border-gray-300" colSpan={8}>36-47 months old</TableHead>
                  <TableHead className="text-center border-l-2 border-sky-200 bg-sky-50 border-r border-gray-300" colSpan={8}>48-59 months old</TableHead>
                  <TableHead className="sticky right-0 z-20 bg-gray-50 text-center border-l-2 border-gray-400" rowSpan={4} style={{ boxShadow: '-2px 0 4px rgba(0,0,0,0.1)' }}>Action</TableHead>
                </TableRow>
                <TableRow className="bg-gray-50">
                  <TableHead className="text-center text-xs border-r border-gray-300 min-w-32">TT2/Td2</TableHead>
                  <TableHead className="text-center text-xs border-r border-gray-300 min-w-32">TT3/Td3 to TT5/Td5</TableHead>
                  <TableHead className="text-center text-xs border-l-2 border-blue-200 bg-blue-50 min-w-20 border-r border-gray-300" rowSpan={3}>Length at Birth (cm)</TableHead>
                  <TableHead className="text-center text-xs bg-blue-50 min-w-20 border-r border-gray-300" rowSpan={3}>Weight at Birth (kg)</TableHead>
                  <TableHead className="text-center text-xs bg-blue-50 min-w-24 border-r border-gray-300">Status (Birth Weight)</TableHead>
                  <TableHead className="text-center text-xs bg-blue-50 min-w-32 border-r border-gray-300">Breastfeeding Initiated</TableHead>
                  <TableHead className="text-center text-xs bg-blue-50 min-w-32 border-r border-gray-300">Immunization</TableHead>
                  <TableHead className="text-center text-xs border-l-2 border-green-200 bg-green-50 border-r border-gray-300" colSpan={4}>Nutritional Status Assessment</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 border-r border-gray-300" colSpan={3}>Low birth weight given iron</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 border-r border-gray-300" colSpan={4}>Immunization</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 border-r border-gray-300" colSpan={4}>Exclusive Breastfeeding</TableHead>
                  {/* 6-11 months old sub-headers */}
                  <TableHead className="text-center text-xs border-l-2 border-orange-200 bg-orange-50 border-r border-gray-300" colSpan={4}>Nutritional Status Assessment</TableHead>
                  <TableHead className="text-center text-xs bg-orange-50 border-r border-gray-300" rowSpan={3}>Exclusively Breastfed up to 6 months</TableHead>
                  <TableHead className="text-center text-xs bg-orange-50 border-r border-gray-300" colSpan={2}>Introduction of Complementary Feeding at 6 months old</TableHead>
                  <TableHead className="text-center text-xs bg-orange-50 border-r border-gray-300" rowSpan={3}>Vitamin A</TableHead>
                  <TableHead className="text-center text-xs bg-orange-50 border-r border-gray-300" rowSpan={3}>MNP (90 sachets)</TableHead>
                  <TableHead className="text-center text-xs bg-orange-50 border-r border-gray-300" rowSpan={3}>MMR Dose 1 at 9th month</TableHead>
                  {/* 12 months old sub-headers */}
                  <TableHead className="text-center text-xs border-l-2 border-purple-200 bg-purple-50 border-r border-gray-300" colSpan={4}>Nutritional Status Assessment</TableHead>
                  <TableHead className="text-center text-xs bg-purple-50 border-r border-gray-300" rowSpan={3}>MMR Dose 2 at 12th month</TableHead>
                  <TableHead className="text-center text-xs bg-purple-50 border-r border-gray-300" rowSpan={3}>FIC</TableHead>
                  {/* 12-23 months old sub-headers */}
                  <TableHead className="text-center text-xs border-l-2 border-indigo-200 bg-indigo-50 border-r border-gray-300" rowSpan={3}>CIC</TableHead>
                  <TableHead className="text-center text-xs bg-indigo-50 border-r border-gray-300" rowSpan={3}>Nutritional Status<br/>(S=stunted<br/>W-MAM=wasted-MAM<br/>W-SAM=wasted-SAM<br/>O=obese/overweight<br/>N=normal)</TableHead>
                  <TableHead className="text-center text-xs bg-indigo-50 border-r border-gray-300" colSpan={3}>Nutrition Services</TableHead>
                  <TableHead className="text-center text-xs bg-indigo-50 border-r border-gray-300" colSpan={3}>Deworming Services</TableHead>
                  {/* 24-35 months old sub-headers */}
                  <TableHead className="text-center text-xs border-l-2 border-teal-200 bg-teal-50 border-r border-gray-300" rowSpan={3}>CIC</TableHead>
                  <TableHead className="text-center text-xs bg-teal-50 border-r border-gray-300" rowSpan={3}>Nutritional Status<br/>(S=stunted<br/>W-MAM=wasted-MAM<br/>W-SAM=wasted-SAM<br/>O=obese/overweight<br/>N=normal)</TableHead>
                  <TableHead className="text-center text-xs bg-teal-50 border-r border-gray-300" colSpan={3}>Nutrition Services</TableHead>
                  <TableHead className="text-center text-xs bg-teal-50 border-r border-gray-300" colSpan={3}>Deworming Services</TableHead>
                  {/* 36-47 months old sub-headers */}
                  <TableHead className="text-center text-xs border-l-2 border-cyan-200 bg-cyan-50 border-r border-gray-300" rowSpan={3}>CIC</TableHead>
                  <TableHead className="text-center text-xs bg-cyan-50 border-r border-gray-300" rowSpan={3}>Nutritional Status<br/>(S=stunted<br/>W-MAM=wasted-MAM<br/>W-SAM=wasted-SAM<br/>O=obese/overweight<br/>N=normal)</TableHead>
                  <TableHead className="text-center text-xs bg-cyan-50 border-r border-gray-300" colSpan={3}>Nutrition Services</TableHead>
                  <TableHead className="text-center text-xs bg-cyan-50 border-r border-gray-300" colSpan={3}>Deworming Services</TableHead>
                  {/* 48-59 months old sub-headers */}
                  <TableHead className="text-center text-xs border-l-2 border-sky-200 bg-sky-50 border-r border-gray-300" rowSpan={3}>CIC</TableHead>
                  <TableHead className="text-center text-xs bg-sky-50 border-r border-gray-300" rowSpan={3}>Nutritional Status<br/>(S=stunted<br/>W-MAM=wasted-MAM<br/>W-SAM=wasted-SAM<br/>O=obese/overweight<br/>N=normal)</TableHead>
                  <TableHead className="text-center text-xs bg-sky-50 border-r border-gray-300" colSpan={3}>Nutrition Services</TableHead>
                  <TableHead className="text-center text-xs bg-sky-50 border-r border-gray-300" colSpan={3}>Deworming Services</TableHead>
                </TableRow>
                <TableRow className="bg-gray-50">
                  <TableHead className="text-center text-xs border-r border-gray-300" rowSpan={2}>given to the mother a month prior to delivery<br/>(for mothers pregnant for the first time)</TableHead>
                  <TableHead className="text-center text-xs border-r border-gray-300" rowSpan={2}>(or TT1/Td1 to TT5/Td5)<br/>given to the mother anytime prior to delivery</TableHead>
                  <TableHead className="text-center text-xs bg-blue-50 border-r border-gray-300" rowSpan={2}>L: low &lt;2.5kg<br/>N: normal ≥2.5kg<br/>U: unknown</TableHead>
                  <TableHead className="text-center text-xs bg-blue-50 border-r border-gray-300" rowSpan={2}>Date initiated (90 min)</TableHead>
                  <TableHead className="text-center text-xs bg-blue-50 border-r border-gray-300" rowSpan={2}>BCG | Hepa B-BD</TableHead>
                  {/* Nutritional Status Assessment columns */}
                  <TableHead className="text-center text-xs border-l-2 border-green-200 bg-green-50 min-w-16 border-r border-gray-300" rowSpan={2}>Age in months</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-20 border-r border-gray-300" rowSpan={2}>Length (cm)<br/>& date taken</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-20 border-r border-gray-300" rowSpan={2}>Weight (kg)<br/>& date taken</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-20 border-r border-gray-300" rowSpan={2}>Status<br/>S=stunted<br/>W-MAM=wasted-MAM<br/>W-SAM=wasted-SAM<br/>O=obese/overweight<br/>N=normal</TableHead>
                  {/* Low birth weight given iron columns */}
                  <TableHead className="text-center text-xs bg-green-50 min-w-16 border-r border-gray-300" rowSpan={2}>1 mo</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-16 border-r border-gray-300" rowSpan={2}>2 mos</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-16 border-r border-gray-300" rowSpan={2}>3 mos</TableHead>
                  {/* Immunization columns - simplified */}
                  <TableHead className="text-center text-xs bg-green-50 min-w-24 border-r border-gray-300" rowSpan={2}>DPT-HiB-HepB<br/>1st: 1 1/2 mos<br/>2nd: 2 1/2 mos<br/>3rd: 3 1/2 mos</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-24 border-r border-gray-300" rowSpan={2}>OPV<br/>1st: 1 1/2 mos<br/>2nd: 2 1/2 mos<br/>3rd: 3 1/2 mos</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-24 border-r border-gray-300" rowSpan={2}>PCV<br/>1st: 1 1/2 mos<br/>2nd: 2 1/2 mos<br/>3rd: 3 1/2 mos</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-20 border-r border-gray-300" rowSpan={2}>IPV<br/>3 1/2 mos</TableHead>
                  {/* Exclusive Breastfeeding columns */}
                  <TableHead className="text-center text-xs bg-green-50 min-w-20 border-r border-gray-300" rowSpan={2}>EBF<br/>1 1/2 mos</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-20 border-r border-gray-300" rowSpan={2}>EBF<br/>2 1/2 mos</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-20 border-r border-gray-300" rowSpan={2}>EBF<br/>3 1/2 mos</TableHead>
                  <TableHead className="text-center text-xs bg-green-50 min-w-20 border-r border-gray-300" rowSpan={2}>EBF<br/>4-5 mos</TableHead>
                  {/* 6-11 months old detailed columns */}
                  {/* Nutritional Status Assessment (6-11 months) */}
                  <TableHead className="text-center text-xs border-l-2 border-orange-200 bg-orange-50 min-w-16 border-r border-gray-300" rowSpan={2}>Age in months</TableHead>
                  <TableHead className="text-center text-xs bg-orange-50 min-w-20 border-r border-gray-300" rowSpan={2}>Length (cm)<br/>& date taken</TableHead>
                  <TableHead className="text-center text-xs bg-orange-50 min-w-20 border-r border-gray-300" rowSpan={2}>Weight (kg)<br/>& date taken</TableHead>
                  <TableHead className="text-center bg-orange-50/30 border-r border-gray-300" rowSpan={2}>
                    Status<br/>S=stunted<br/>W-MAM=wasted-MAM<br/>W-SAM=wasted-SAM<br/>O=obese/overweight<br/>N=normal
                  </TableHead>
                  {/* Introduction of Complementary Feeding */}
                  <TableHead className="text-center text-xs bg-orange-50 min-w-16 border-r border-gray-300" rowSpan={2}>Y/N</TableHead>
                  <TableHead className="text-center text-xs bg-orange-50 min-w-24 border-r border-gray-300" rowSpan={2}>1 - With continuous breastfeeding<br/>2 - no longer breastfeeding or never breastfed</TableHead>
                  {/* 12 months old detailed columns */}
                  {/* Nutritional Status Assessment (12 months) */}
                  <TableHead className="text-center text-xs border-l-2 border-purple-200 bg-purple-50 min-w-16 border-r border-gray-300" rowSpan={2}>Age in months</TableHead>
                  <TableHead className="text-center text-xs bg-purple-50 min-w-20 border-r border-gray-300" rowSpan={2}>Length (cm)<br/>& date taken</TableHead>
                  <TableHead className="text-center text-xs bg-purple-50 min-w-20 border-r border-gray-300" rowSpan={2}>Weight (kg)<br/>& date taken</TableHead>
                  <TableHead className="text-center bg-purple-50/30 border-r border-gray-300" rowSpan={2}>
                    Status<br/>S=stunted<br/>W-MAM=wasted-MAM<br/>W-SAM=wasted-SAM<br/>O=obese/overweight<br/>N=normal
                  </TableHead>
                  {/* 12-23 months old detailed columns */}
                  {/* Nutrition Services - structured headers */}
                  <TableHead className="text-center text-xs bg-indigo-50 min-w-20 border-r border-gray-300" rowSpan={2}>
                    MNP<br/>(180 sachets)
                  </TableHead>
                  <TableHead className="text-center text-xs bg-indigo-50 min-w-40 border-r border-gray-300" colSpan={2}>
                    Vitamin A
                  </TableHead>
                  {/* Deworming Services sub-headers */}
                  <TableHead className="text-center text-xs bg-indigo-50 min-w-16 border-r border-gray-300" rowSpan={2}>1st dose</TableHead>
                  <TableHead className="text-center text-xs bg-indigo-50 min-w-16 border-r border-gray-300" rowSpan={2}>2nd dose</TableHead>
                  <TableHead className="text-center text-xs bg-indigo-50 min-w-24 border-r border-gray-300" rowSpan={2}>Child Given 2 doses<br/>of deworming drug</TableHead>
                  {/* 24-35 months old Nutrition Services - structured headers */}
                  <TableHead className="text-center text-xs bg-teal-50 min-w-20 border-r border-gray-300" rowSpan={2}>
                    MNP<br/>(180 sachets)
                  </TableHead>
                  <TableHead className="text-center text-xs bg-teal-50 min-w-40 border-r border-gray-300" colSpan={2}>
                    Vitamin A
                  </TableHead>
                  {/* 24-35 months old Deworming Services sub-headers */}
                  <TableHead className="text-center text-xs bg-teal-50 min-w-16 border-r border-gray-300" rowSpan={2}>1st dose</TableHead>
                  <TableHead className="text-center text-xs bg-teal-50 min-w-16 border-r border-gray-300" rowSpan={2}>2nd dose</TableHead>
                  <TableHead className="text-center text-xs bg-teal-50 min-w-24 border-r border-gray-300" rowSpan={2}>Child Given 2 doses<br/>of deworming drug</TableHead>
                  {/* 36-47 months old Nutrition Services - structured headers */}
                  <TableHead className="text-center text-xs bg-cyan-50 min-w-20 border-r border-gray-300" rowSpan={2}>
                    MNP<br/>(180 sachets)
                  </TableHead>
                  <TableHead className="text-center text-xs bg-cyan-50 min-w-40 border-r border-gray-300" colSpan={2}>
                    Vitamin A
                  </TableHead>
                  {/* 36-47 months old Deworming Services sub-headers */}
                  <TableHead className="text-center text-xs bg-cyan-50 min-w-16 border-r border-gray-300" rowSpan={2}>1st dose</TableHead>
                  <TableHead className="text-center text-xs bg-cyan-50 min-w-16 border-r border-gray-300" rowSpan={2}>2nd dose</TableHead>
                  <TableHead className="text-center text-xs bg-cyan-50 min-w-24 border-r border-gray-300" rowSpan={2}>Child Given 2 doses<br/>of deworming drug</TableHead>
                  {/* 48-59 months old Nutrition Services - structured headers */}
                  <TableHead className="text-center text-xs bg-sky-50 min-w-20 border-r border-gray-300" rowSpan={2}>
                    MNP<br/>(180 sachets)
                  </TableHead>
                  <TableHead className="text-center text-xs bg-sky-50 min-w-40 border-r border-gray-300" colSpan={2}>
                    Vitamin A
                  </TableHead>
                  {/* 48-59 months old Deworming Services sub-headers */}
                  <TableHead className="text-center text-xs bg-sky-50 min-w-16 border-r border-gray-300" rowSpan={2}>1st dose</TableHead>
                  <TableHead className="text-center text-xs bg-sky-50 min-w-16 border-r border-gray-300" rowSpan={2}>2nd dose</TableHead>
                  <TableHead className="text-center text-xs bg-sky-50 min-w-24 border-r border-gray-300" rowSpan={2}>Child Given 2 doses<br/>of deworming drug</TableHead>
                </TableRow>
                <TableRow className="bg-gray-50">
                  {/* Only Vitamin A sub-headers appear in this row because other columns have rowSpan={2} */}
                  {/* 12-23 months old Vitamin A sub-headers for 1st and 2nd dose */}
                  <TableHead className="text-center text-xs bg-indigo-50 min-w-16 border-r border-gray-300">
                    1st dose
                  </TableHead>
                  <TableHead className="text-center text-xs bg-indigo-50 min-w-16 border-r border-gray-300">
                    2nd dose
                  </TableHead>
                  {/* 24-35 months old Vitamin A sub-headers for 1st and 2nd dose */}
                  <TableHead className="text-center text-xs bg-teal-50 min-w-16 border-r border-gray-300">
                    1st dose
                  </TableHead>
                  <TableHead className="text-center text-xs bg-teal-50 min-w-16 border-r border-gray-300">
                    2nd dose
                  </TableHead>
                  {/* 36-47 months old Vitamin A sub-headers for 1st and 2nd dose */}
                  <TableHead className="text-center text-xs bg-cyan-50 min-w-16 border-r border-gray-300">
                    1st dose
                  </TableHead>
                  <TableHead className="text-center text-xs bg-cyan-50 min-w-16 border-r border-gray-300">
                    2nd dose
                  </TableHead>
                  {/* 48-59 months old Vitamin A sub-headers for 1st and 2nd dose */}
                  <TableHead className="text-center text-xs bg-sky-50 min-w-16 border-r border-gray-300">
                    1st dose
                  </TableHead>
                  <TableHead className="text-center text-xs bg-sky-50 min-w-16 border-r border-gray-300">
                    2nd dose
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredChildren.map((child, index) => (
                  <TableRow key={child.id || `child-${index}`} className="group hover:bg-gray-50">
                    <TableCell className="text-center font-medium border-r border-gray-300">
                      {index + 1}
                    </TableCell>
                    <TableCell className="sticky left-0 z-10 bg-white group-hover:bg-gray-50 text-center font-medium border-r-2 border-gray-400" style={{ boxShadow: '-4px 0 0 0 white, 2px 0 4px rgba(0,0,0,0.1)' }}>
                      {getChildName(child)}
                    </TableCell>
                    <TableCell className="text-center border-r border-gray-300">
                      {formatDate(child.registrationDate)}
                    </TableCell>
                    <TableCell className="text-center border-r border-gray-300">
                      {formatDate(child.dateOfBirth)}
                    </TableCell>
                    <TableCell className="font-mono text-sm border-r border-gray-300">
                      {child.familySerialNumber || '-'}
                    </TableCell>
                    <TableCell className="text-center border-r border-gray-300">
                      <Badge variant={child.seStatus === 'NHTS' ? 'default' : 'secondary'}>
                        {child.seStatus === 'NHTS' ? '1: NHTS' : '2: Non-NHTS'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center border-r border-gray-300">
                      <Badge variant="outline" className="text-xs">
                        {child.gender === 'male' ? 'M' : 'F'}
                      </Badge>
                    </TableCell>
                    <TableCell className="border-r border-gray-300">
                      {getMotherName(child)}
                    </TableCell>
                    <TableCell className="text-center max-w-64 border-r border-gray-300">
                      <div className="truncate" title={child.address}>
                        {child.address}
                      </div>
                    </TableCell>
                    <TableCell className="text-center border-r border-gray-300">
                      <span className="text-lg">{child.tt2Td2Given ? '✓' : ''}</span>
                    </TableCell>
                    <TableCell className="text-center border-r border-gray-300">
                      <span className="text-lg">{child.tt3Td3ToTt5Td5Given ? '✓' : ''}</span>
                    </TableCell>
                    {/* Newborn tracking columns */}
                    <TableCell className="text-center text-sm border-l-2 border-blue-200 bg-blue-50/30 border-r border-gray-300">
                      {child.lengthAtBirth || '-'}
                    </TableCell>
                    <TableCell className="text-center text-sm bg-blue-50/30 border-r border-gray-300">
                      {child.weightAtBirth || '-'}
                    </TableCell>
                    <TableCell className="text-center bg-blue-50/30 border-r border-gray-300">
                      <Badge 
                        variant={child.birthWeightStatus === 'L' ? 'destructive' : child.birthWeightStatus === 'N' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {child.birthWeightStatus || 'U'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center text-xs bg-blue-50/30 border-r border-gray-300">
                      {child.breastfeedingInitiatedDate ? formatDate(child.breastfeedingInitiatedDate) : '-'}
                    </TableCell>
                    <TableCell className="text-center text-xs bg-blue-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>{child.bcgImmunizationDate ? formatDate(child.bcgImmunizationDate) : '-'}</div>
                        <div className="text-gray-400">|</div>
                        <div>{child.hepaBbdImmunizationDate ? formatDate(child.hepaBbdImmunizationDate) : '-'}</div>
                      </div>
                    </TableCell>
                    {/* 1-3 months old tracking columns */}
                    {/* Nutritional Status Assessment */}
                    <TableCell className="text-center text-xs border-l-2 border-green-200 bg-green-50/30 border-r border-gray-300">
                      {child.nutritionalAgeInMonths || '-'}
                    </TableCell>
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>{child.nutritionalLength ? `${child.nutritionalLength} cm` : '-'}</div>
                        <div className="text-gray-400 text-xs">{child.nutritionalLengthDate ? formatDate(child.nutritionalLengthDate) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>{child.nutritionalWeight ? `${child.nutritionalWeight} kg` : '-'}</div>
                        <div className="text-gray-400 text-xs">{child.nutritionalWeightDate ? formatDate(child.nutritionalWeightDate) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center bg-green-50/30 border-r border-gray-300">
                      {child.nutritionalStatus && (
                        <Badge 
                          variant={
                            child.nutritionalStatus === 'N' ? 'default' : 
                            child.nutritionalStatus === 'S' ? 'destructive' :
                            child.nutritionalStatus === 'W-SAM' ? 'destructive' :
                            child.nutritionalStatus === 'W-MAM' ? 'secondary' :
                            child.nutritionalStatus === 'O' ? 'secondary' : 'outline'
                          }
                          className="text-xs"
                        >
                          {child.nutritionalStatus}
                        </Badge>
                      )}
                    </TableCell>
                    {/* Low birth weight given iron */}
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      {child.lowBirthWeightIron1Month ? formatDate(child.lowBirthWeightIron1Month) : '-'}
                    </TableCell>
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      {child.lowBirthWeightIron2Months ? formatDate(child.lowBirthWeightIron2Months) : '-'}
                    </TableCell>
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      {child.lowBirthWeightIron3Months ? formatDate(child.lowBirthWeightIron3Months) : '-'}
                    </TableCell>
                    {/* Immunization columns - consolidated */}
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>{child.dptHibHepB1stDose ? formatDate(child.dptHibHepB1stDose) : '-'}</div>
                        <div>{child.dptHibHepB2ndDose ? formatDate(child.dptHibHepB2ndDose) : '-'}</div>
                        <div>{child.dptHibHepB3rdDose ? formatDate(child.dptHibHepB3rdDose) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>{child.opv1stDose ? formatDate(child.opv1stDose) : '-'}</div>
                        <div>{child.opv2ndDose ? formatDate(child.opv2ndDose) : '-'}</div>
                        <div>{child.opv3rdDose ? formatDate(child.opv3rdDose) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>{child.pcv1stDose ? formatDate(child.pcv1stDose) : '-'}</div>
                        <div>{child.pcv2ndDose ? formatDate(child.pcv2ndDose) : '-'}</div>
                        <div>{child.pcv3rdDose ? formatDate(child.pcv3rdDose) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      {child.ipv3rdDose ? formatDate(child.ipv3rdDose) : '-'}
                    </TableCell>
                    {/* Exclusive Breastfeeding columns */}
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>
                          {child.ebf1_5MonthsStatus && (
                            <Badge variant={child.ebf1_5MonthsStatus === 'Y' ? 'default' : 'secondary'} className="text-xs">
                              {child.ebf1_5MonthsStatus}
                            </Badge>
                          )}
                        </div>
                        <div className="text-gray-400 text-xs">{child.ebf1_5MonthsDate ? formatDate(child.ebf1_5MonthsDate) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>
                          {child.ebf2_5MonthsStatus && (
                            <Badge variant={child.ebf2_5MonthsStatus === 'Y' ? 'default' : 'secondary'} className="text-xs">
                              {child.ebf2_5MonthsStatus}
                            </Badge>
                          )}
                        </div>
                        <div className="text-gray-400 text-xs">{child.ebf2_5MonthsDate ? formatDate(child.ebf2_5MonthsDate) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>
                          {child.ebf3_5MonthsStatus && (
                            <Badge variant={child.ebf3_5MonthsStatus === 'Y' ? 'default' : 'secondary'} className="text-xs">
                              {child.ebf3_5MonthsStatus}
                            </Badge>
                          )}
                        </div>
                        <div className="text-gray-400 text-xs">{child.ebf3_5MonthsDate ? formatDate(child.ebf3_5MonthsDate) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-xs bg-green-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>
                          {child.ebf4_5MonthsStatus && (
                            <Badge variant={child.ebf4_5MonthsStatus === 'Y' ? 'default' : 'secondary'} className="text-xs">
                              {child.ebf4_5MonthsStatus}
                            </Badge>
                          )}
                        </div>
                        <div className="text-gray-400 text-xs">{child.ebf4_5MonthsDate ? formatDate(child.ebf4_5MonthsDate) : '-'}</div>
                      </div>
                    </TableCell>
                    
                    {/* 6-11 months old data cells */}
                    {/* Nutritional Status Assessment (6-11 months) */}
                    <TableCell className="text-center text-xs bg-orange-50/30 border-r border-gray-300">
                      {child.nutritional6_11AgeInMonths ? `${child.nutritional6_11AgeInMonths} mos` : '-'}
                    </TableCell>
                    <TableCell className="text-center text-xs bg-orange-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>{child.nutritional6_11Length ? `${child.nutritional6_11Length} cm` : '-'}</div>
                        <div className="text-gray-400 text-xs">{child.nutritional6_11LengthDate ? formatDate(child.nutritional6_11LengthDate) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-xs bg-orange-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>{child.nutritional6_11Weight ? `${child.nutritional6_11Weight} kg` : '-'}</div>
                        <div className="text-gray-400 text-xs">{child.nutritional6_11WeightDate ? formatDate(child.nutritional6_11WeightDate) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center bg-orange-50/30 border-r border-gray-300">
                      {child.nutritional6_11Status && (
                        <Badge 
                          variant={
                            child.nutritional6_11Status === 'N' ? 'default' : 
                            child.nutritional6_11Status === 'S' ? 'destructive' :
                            child.nutritional6_11Status === 'W-SAM' ? 'destructive' :
                            child.nutritional6_11Status === 'W-MAM' ? 'secondary' :
                            child.nutritional6_11Status === 'O' ? 'secondary' : 'outline'
                          }
                          className="text-xs"
                        >
                          {child.nutritional6_11Status}
                        </Badge>
                      )}
                    </TableCell>
                    {/* Exclusively Breastfed up to 6 months */}
                    <TableCell className="text-center text-xs bg-orange-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>
                          {child.ebfUpTo6Months && (
                            <Badge variant={child.ebfUpTo6Months === 'Y' ? 'default' : 'secondary'} className="text-xs">
                              {child.ebfUpTo6Months}
                            </Badge>
                          )}
                        </div>
                        <div className="text-gray-400 text-xs">{child.ebfUpTo6MonthsDate ? formatDate(child.ebfUpTo6MonthsDate) : '-'}</div>
                      </div>
                    </TableCell>
                    {/* Introduction of Complementary Feeding */}
                    <TableCell className="text-center text-xs bg-orange-50/30 border-r border-gray-300">
                      {child.complementaryFeedingIntroduced && (
                        <Badge variant={child.complementaryFeedingIntroduced === 'Y' ? 'default' : 'secondary'} className="text-xs">
                          {child.complementaryFeedingIntroduced}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-center text-xs bg-orange-50/30 border-r border-gray-300">
                      {child.complementaryFeedingType && (
                        <Badge variant="outline" className="text-xs">
                          {child.complementaryFeedingType === '1' ? '1: With BF' : '2: No BF'}
                        </Badge>
                      )}
                    </TableCell>
                    {/* Vitamin A */}
                    <TableCell className="text-center text-xs bg-orange-50/30 border-r border-gray-300">
                      {child.vitaminADate ? formatDate(child.vitaminADate) : '-'}
                    </TableCell>
                    {/* MNP */}
                    <TableCell className="text-center text-xs bg-orange-50/30 border-r border-gray-300">
                      {child.mnpDate ? formatDate(child.mnpDate) : '-'}
                    </TableCell>
                    {/* MMR Dose 1 */}
                    <TableCell className="text-center text-xs bg-orange-50/30 border-r border-gray-300">
                      {child.mmrDose1Date ? formatDate(child.mmrDose1Date) : '-'}
                    </TableCell>
                    
                    {/* 12 months old data cells */}
                    {/* Nutritional Status Assessment (12 months) */}
                    <TableCell className="text-center text-xs bg-purple-50/30 border-r border-gray-300">
                      {child.nutritional12AgeInMonths ? `${child.nutritional12AgeInMonths} mos` : '-'}
                    </TableCell>
                    <TableCell className="text-center text-xs bg-purple-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>{child.nutritional12Length ? `${child.nutritional12Length} cm` : '-'}</div>
                        <div className="text-gray-400 text-xs">{child.nutritional12LengthDate ? formatDate(child.nutritional12LengthDate) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-xs bg-purple-50/30 border-r border-gray-300">
                      <div className="space-y-1">
                        <div>{child.nutritional12Weight ? `${child.nutritional12Weight} kg` : '-'}</div>
                        <div className="text-gray-400 text-xs">{child.nutritional12WeightDate ? formatDate(child.nutritional12WeightDate) : '-'}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center bg-purple-50/30 border-r border-gray-300">
                      {child.nutritional12Status && (
                        <Badge 
                          variant={
                            child.nutritional12Status === 'N' ? 'default' : 
                            child.nutritional12Status === 'S' ? 'destructive' :
                            child.nutritional12Status === 'W-SAM' ? 'destructive' :
                            child.nutritional12Status === 'W-MAM' ? 'secondary' :
                            'outline'
                          }
                          className="text-xs"
                        >
                          {child.nutritional12Status}
                        </Badge>
                      )}
                    </TableCell>
                    {/* MMR Dose 2 */}
                    <TableCell className="text-center text-xs bg-purple-50/30 border-r border-gray-300">
                      {child.mmrDose2Date ? formatDate(child.mmrDose2Date) : '-'}
                    </TableCell>
                    {/* FIC */}
                    <TableCell className="text-center text-xs bg-purple-50/30 border-r border-gray-300">
                      {child.ficDate ? formatDate(child.ficDate) : '-'}
                    </TableCell>
                    
                    {/* 12-23 months old data cells */}
                    {/* CIC */}  
                    <TableCell className="text-center text-xs bg-indigo-50/30 border-r border-gray-300">
                      {child.cicDate ? formatDate(child.cicDate) : '-'}
                    </TableCell>
                    {/* Nutritional Status */}
                    <TableCell className="text-center bg-indigo-50/30 border-r border-gray-300">
                      {child.nutritional12_23Status && (
                        <Badge 
                          variant={
                            child.nutritional12_23Status === 'N' ? 'default' : 
                            child.nutritional12_23Status === 'S' ? 'destructive' :
                            child.nutritional12_23Status === 'W-SAM' ? 'destructive' :
                            child.nutritional12_23Status === 'W-MAM' ? 'secondary' :
                            'outline'
                          }
                          className="text-xs"
                        >
                          {child.nutritional12_23Status}
                        </Badge>
                      )}
                    </TableCell>
                    {/* MNP (180 sachets) */}
                    <TableCell className="text-center text-xs bg-indigo-50/30 border-r border-gray-300">
                      {child.mnp180SachetsDate ? formatDate(child.mnp180SachetsDate) : '-'}
                    </TableCell>
                    {/* Vitamin A - 1st dose */}
                    <TableCell className="text-center text-xs bg-indigo-50/30 border-r border-gray-300">
                      {child.vitaminA12_23_1stDose ? formatDate(child.vitaminA12_23_1stDose) : '-'}
                    </TableCell>
                    {/* Vitamin A - 2nd dose */}
                    <TableCell className="text-center text-xs bg-indigo-50/30 border-r border-gray-300">
                      {child.vitaminA12_23_2ndDose ? formatDate(child.vitaminA12_23_2ndDose) : '-'}
                    </TableCell>

                    {/* Deworming - 1st dose */}
                    <TableCell className="text-center text-xs bg-indigo-50/30 border-r border-gray-300">
                      {child.deworming12_23_1stDose ? formatDate(child.deworming12_23_1stDose) : '-'}
                    </TableCell>
                    {/* Deworming - 2nd dose */}
                    <TableCell className="text-center text-xs bg-indigo-50/30 border-r border-gray-300">
                      {child.deworming12_23_2ndDose ? formatDate(child.deworming12_23_2ndDose) : '-'}
                    </TableCell>
                    {/* Deworming - 2 doses complete */}
                    <TableCell className="text-center text-xs bg-indigo-50/30 border-r border-gray-300">
                      <span className="text-lg">{child.deworming12_23_Complete ? '✓' : ''}</span>
                    </TableCell>
                    
                    {/* 24-35 months old data cells */}
                    {/* CIC */}  
                    <TableCell className="text-center text-xs bg-teal-50/30 border-r border-gray-300">
                      {child.cic24_35Date ? formatDate(child.cic24_35Date) : '-'}
                    </TableCell>
                    {/* Nutritional Status */}
                    <TableCell className="text-center bg-teal-50/30 border-r border-gray-300">
                      {child.nutritional24_35Status && (
                        <Badge 
                          variant={
                            child.nutritional24_35Status === 'N' ? 'default' : 
                            child.nutritional24_35Status === 'S' ? 'destructive' :
                            child.nutritional24_35Status === 'W-SAM' ? 'destructive' :
                            child.nutritional24_35Status === 'W-MAM' ? 'secondary' :
                            'outline'
                          }
                          className="text-xs"
                        >
                          {child.nutritional24_35Status}
                        </Badge>
                      )}
                    </TableCell>
                    {/* MNP (180 sachets) */}
                    <TableCell className="text-center text-xs bg-teal-50/30 border-r border-gray-300">
                      {child.mnp24_35_180SachetsDate ? formatDate(child.mnp24_35_180SachetsDate) : '-'}
                    </TableCell>
                    {/* Vitamin A - 1st dose */}
                    <TableCell className="text-center text-xs bg-teal-50/30 border-r border-gray-300">
                      {child.vitaminA24_35_1stDose ? formatDate(child.vitaminA24_35_1stDose) : '-'}
                    </TableCell>
                    {/* Vitamin A - 2nd dose */}
                    <TableCell className="text-center text-xs bg-teal-50/30 border-r border-gray-300">
                      {child.vitaminA24_35_2ndDose ? formatDate(child.vitaminA24_35_2ndDose) : '-'}
                    </TableCell>

                    {/* Deworming - 1st dose */}
                    <TableCell className="text-center text-xs bg-teal-50/30 border-r border-gray-300">
                      {child.deworming24_35_1stDose ? formatDate(child.deworming24_35_1stDose) : '-'}
                    </TableCell>
                    {/* Deworming - 2nd dose */}
                    <TableCell className="text-center text-xs bg-teal-50/30 border-r border-gray-300">
                      {child.deworming24_35_2ndDose ? formatDate(child.deworming24_35_2ndDose) : '-'}
                    </TableCell>
                    {/* Deworming - 2 doses complete */}
                    <TableCell className="text-center text-xs bg-teal-50/30 border-r border-gray-300">
                      <span className="text-lg">{child.deworming24_35_Complete ? '✓' : ''}</span>
                    </TableCell>
                    
                    {/* 36-47 months old data cells */}
                    {/* CIC */}  
                    <TableCell className="text-center text-xs bg-cyan-50/30 border-r border-gray-300">
                      {child.cic36_47Date ? formatDate(child.cic36_47Date) : '-'}
                    </TableCell>
                    {/* Nutritional Status */}
                    <TableCell className="text-center bg-cyan-50/30 border-r border-gray-300">
                      {child.nutritional36_47Status && (
                        <Badge 
                          variant={
                            child.nutritional36_47Status === 'N' ? 'default' : 
                            child.nutritional36_47Status === 'S' ? 'destructive' :
                            child.nutritional36_47Status === 'W-SAM' ? 'destructive' :
                            child.nutritional36_47Status === 'W-MAM' ? 'secondary' :
                            'outline'
                          }
                          className="text-xs"
                        >
                          {child.nutritional36_47Status}
                        </Badge>
                      )}
                    </TableCell>
                    {/* MNP (180 sachets) */}
                    <TableCell className="text-center text-xs bg-cyan-50/30 border-r border-gray-300">
                      {child.mnp36_47_180SachetsDate ? formatDate(child.mnp36_47_180SachetsDate) : '-'}
                    </TableCell>
                    {/* Vitamin A - 1st dose */}
                    <TableCell className="text-center text-xs bg-cyan-50/30 border-r border-gray-300">
                      {child.vitaminA36_47_1stDose ? formatDate(child.vitaminA36_47_1stDose) : '-'}
                    </TableCell>
                    {/* Vitamin A - 2nd dose */}
                    <TableCell className="text-center text-xs bg-cyan-50/30 border-r border-gray-300">
                      {child.vitaminA36_47_2ndDose ? formatDate(child.vitaminA36_47_2ndDose) : '-'}
                    </TableCell>

                    {/* Deworming - 1st dose */}
                    <TableCell className="text-center text-xs bg-cyan-50/30 border-r border-gray-300">
                      {child.deworming36_47_1stDose ? formatDate(child.deworming36_47_1stDose) : '-'}
                    </TableCell>
                    {/* Deworming - 2nd dose */}
                    <TableCell className="text-center text-xs bg-cyan-50/30 border-r border-gray-300">
                      {child.deworming36_47_2ndDose ? formatDate(child.deworming36_47_2ndDose) : '-'}
                    </TableCell>
                    {/* Deworming - 2 doses complete */}
                    <TableCell className="text-center text-xs bg-cyan-50/30 border-r border-gray-300">
                      <span className="text-lg">{child.deworming36_47_Complete ? '✓' : ''}</span>
                    </TableCell>
                    
                    {/* 48-59 months old data cells */}
                    {/* CIC */}  
                    <TableCell className="text-center text-xs bg-sky-50/30 border-r border-gray-300">
                      {child.cic48_59Date ? formatDate(child.cic48_59Date) : '-'}
                    </TableCell>
                    {/* Nutritional Status */}
                    <TableCell className="text-center bg-sky-50/30 border-r border-gray-300">
                      {child.nutritional48_59Status && (
                        <Badge 
                          variant={
                            child.nutritional48_59Status === 'N' ? 'default' : 
                            child.nutritional48_59Status === 'S' ? 'destructive' :
                            child.nutritional48_59Status === 'W-SAM' ? 'destructive' :
                            child.nutritional48_59Status === 'W-MAM' ? 'secondary' :
                            'outline'
                          }
                          className="text-xs"
                        >
                          {child.nutritional48_59Status}
                        </Badge>
                      )}
                    </TableCell>
                    {/* MNP (180 sachets) */}
                    <TableCell className="text-center text-xs bg-sky-50/30 border-r border-gray-300">
                      {child.mnp48_59_180SachetsDate ? formatDate(child.mnp48_59_180SachetsDate) : '-'}
                    </TableCell>
                    {/* Vitamin A - 1st dose */}
                    <TableCell className="text-center text-xs bg-sky-50/30 border-r border-gray-300">
                      {child.vitaminA48_59_1stDose ? formatDate(child.vitaminA48_59_1stDose) : '-'}
                    </TableCell>
                    {/* Vitamin A - 2nd dose */}
                    <TableCell className="text-center text-xs bg-sky-50/30 border-r border-gray-300">
                      {child.vitaminA48_59_2ndDose ? formatDate(child.vitaminA48_59_2ndDose) : '-'}
                    </TableCell>

                    {/* Deworming - 1st dose */}
                    <TableCell className="text-center text-xs bg-sky-50/30 border-r border-gray-300">
                      {child.deworming48_59_1stDose ? formatDate(child.deworming48_59_1stDose) : '-'}
                    </TableCell>
                    {/* Deworming - 2nd dose */}
                    <TableCell className="text-center text-xs bg-sky-50/30 border-r border-gray-300">
                      {child.deworming48_59_2ndDose ? formatDate(child.deworming48_59_2ndDose) : '-'}
                    </TableCell>
                    {/* Deworming - 2 doses complete */}
                    <TableCell className="text-center text-xs bg-sky-50/30 border-r border-gray-300">
                      <span className="text-lg">{child.deworming48_59_Complete ? '✓' : ''}</span>
                    </TableCell>
                    
                    <TableCell className="sticky right-0 bg-white group-hover:bg-gray-50 text-center border-l-2 border-gray-400" style={{ boxShadow: '-2px 0 4px rgba(0,0,0,0.1)' }}>
                      <div className="flex items-center justify-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEditChild && onEditChild(child.id)}
                          className="text-blue-600 hover:text-blue-700 h-8 w-8 p-0"
                          title="Edit child"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onDeleteChild && onDeleteChild(child.id)}
                          className="text-red-600 hover:text-red-700 h-8 w-8 p-0"
                          title="Delete child"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {filteredChildren.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <div className="text-gray-500">
              <p>No children found matching your search criteria.</p>
              <p className="text-sm mt-1">Try adjusting your search terms or filters.</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{children.length}</div>
              <div className="text-sm text-gray-600">Total Children</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {children.filter(c => c.cpab).length}
              </div>
              <div className="text-sm text-gray-600">CPAB Protected</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {children.filter(c => c.seStatus === 'NHTS').length}
              </div>
              <div className="text-sm text-gray-600">NHTS Beneficiaries</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {children.filter(c => c.tt2Td2Given && c.tt3Td3ToTt5Td5Given).length}
              </div>
              <div className="text-sm text-gray-600">Fully Protected (TT)</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}