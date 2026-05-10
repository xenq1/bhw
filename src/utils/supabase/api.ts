import { supabase } from './client';

// Data transformation helpers
const snakeToCamel = (str: string): string => {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
};

const camelToSnake = (str: string): string => {
  return str
    .replace(/([A-Z])/g, '_$1')
    .replace(/__+/g, '_')
    .toLowerCase();
};

const isPlainObject = (obj: any): obj is Record<string, any> => {
  return obj !== null && typeof obj === 'object' && !Array.isArray(obj);
};

const transformKeys = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj.map(transformKeys);
  }
  if (isPlainObject(obj)) {
    const result: any = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const camelKey = snakeToCamel(key);
        result[camelKey] = transformKeys(obj[key]);
      }
    }
    return result;
  }
  return obj;
};

const transformKeysToSnake = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj.map(transformKeysToSnake);
  }
  if (isPlainObject(obj)) {
    const result: any = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        result[camelToSnake(key)] = transformKeysToSnake(obj[key]);
      }
    }
    return result;
  }
  return obj;
};

// Authentication
export const signUp = async (userData: {
  username: string;
  password: string;
  email: string;
  fullName: string;
  barangay: string;
}) => {
  try {
    // Attempt to create user with Supabase Auth using email
    const { data, error } = await supabase.auth.signUp({
      email: userData.email,
      password: userData.password,
      options: {
        data: {
          username: userData.username,
          full_name: userData.fullName,
          name: userData.fullName,
          barangay: userData.barangay,
          role: 'bhw'
        }
      }
    });

    if (error) {
      throw error;
    }
    
    // Create username lookup entry in database
    if (data.user?.id) {
      try {
        const normalizedUsername = userData.username.toLowerCase().trim();
        
        const { data: insertResult, error: lookupError } = await supabase
          .from('username_lookup')
          .insert([{
            username: normalizedUsername,
            email: userData.email,
            user_id: data.user.id,
            created_at: new Date().toISOString()
          }])
          .select();
        
        if (lookupError) {
          // Don't fail signup if lookup fails - user can still login with email
        } else {
          // Successfully created lookup entry
        }
      } catch (lookupErr) {
        // Don't fail signup if lookup fails - user can still login with email
      }
    }
    
    return {
      success: true,
      userId: data.user?.id,
      user: data.user
    };
  } catch (error: any) {
    throw new Error(error.message || 'Signup failed');
  }
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) throw error;
  return user;
};

// Households
export const getHouseholds = async () => {
  const { data, error } = await supabase.from('households').select('*');
  if (error) throw new Error(error.message || 'Failed to get households');
  return { households: transformKeys(data || []) };
};

export const createHousehold = async (household: any) => {
  const payload = transformKeysToSnake(household);
  const { data, error } = await supabase.from('households').insert([payload]).select();
  if (error) throw new Error(error.message || 'Failed to create household');
  return { success: true, household: transformKeys(data?.[0] || household) };
};

export const updateHousehold = async (household: any) => {
  const payload = transformKeysToSnake(household);
  const { data, error } = await supabase.from('households').update(payload).eq('id', payload.id).select();
  if (error) throw new Error(error.message || 'Failed to update household');
  return { success: true, household: transformKeys(data?.[0] || household) };
};

export const deleteHousehold = async (id: string) => {
  const { error } = await supabase.from('households').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Failed to delete household');
  return { success: true };
};

// Children
export const getChildren = async () => {
  const { data, error } = await supabase.from('children').select('*');
  if (error) throw new Error(error.message || 'Failed to get children');
  return { children: transformKeys(data || []) };
};

export const createChild = async (child: any) => {
  const payload = transformKeysToSnake(child);
  const { data, error } = await supabase.from('children').insert([payload]).select();
  if (error) throw new Error(error.message || 'Failed to create child');
  return { success: true, child: transformKeys(data?.[0] || child) };
};

export const updateChild = async (child: any) => {
  const payload = transformKeysToSnake(child);
  const { data, error } = await supabase.from('children').update(payload).eq('id', payload.id).select();
  if (error) throw new Error(error.message || 'Failed to update child');
  return { success: true, child: transformKeys(data?.[0] || child) };
};

export const deleteChild = async (id: string) => {
  const { error } = await supabase.from('children').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Failed to delete child');
  return { success: true };
};

// Mothers
export const getMothers = async () => {
  const { data, error } = await supabase.from('mothers').select('*');
  if (error) throw new Error(error.message || 'Failed to get mothers');
  return { mothers: transformKeys(data || []) };
};

export const createMother = async (mother: any) => {
  const payload = transformKeysToSnake(mother);
  const { data, error } = await supabase.from('mothers').insert([payload]).select();
  if (error) throw new Error(error.message || 'Failed to create mother');
  return { success: true, mother: transformKeys(data?.[0] || mother) };
};

export const updateMother = async (mother: any) => {
  const payload = transformKeysToSnake(mother);
  const { data, error } = await supabase.from('mothers').update(payload).eq('id', payload.id).select();
  if (error) throw new Error(error.message || 'Failed to update mother');
  return { success: true, mother: transformKeys(data?.[0] || mother) };
};

export const deleteMother = async (id: string) => {
  const { error } = await supabase.from('mothers').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Failed to delete mother');
  return { success: true };
};

// Programs
export const getPrograms = async () => {
  const { data, error } = await supabase.from('programs').select('*');
  if (error) throw new Error(error.message || 'Failed to get programs');
  return { programs: transformKeys(data || []) };
};

export const createProgram = async (program: any) => {
  const payload = transformKeysToSnake(program);
  const { data, error } = await supabase.from('programs').insert([payload]).select();
  if (error) throw new Error(error.message || 'Failed to create program');
  return { success: true, program: transformKeys(data?.[0] || program) };
};

export const updateProgram = async (program: any) => {
  const payload = transformKeysToSnake(program);
  const { data, error } = await supabase.from('programs').update(payload).eq('id', payload.id).select();
  if (error) throw new Error(error.message || 'Failed to update program');
  return { success: true, program: transformKeys(data?.[0] || program) };
};

export const deleteProgram = async (id: string) => {
  const { error } = await supabase.from('programs').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Failed to delete program');
  return { success: true };
};

// Health Records, Health Services, Checkup Records
export const getHealthRecords = async (childId?: string) => {
  const query = supabase.from('health_records').select('*');
  const { data, error } = await query;
  if (error) throw new Error(error.message || 'Failed to get health records');
  return { healthRecords: transformKeys(data || []) };
};

export const createHealthRecord = async (record: any) => {
  const payload = transformKeysToSnake(record);
  const { data, error } = await supabase.from('health_records').insert([payload]).select();
  if (error) throw new Error(error.message || 'Failed to create health record');
  return { success: true, record: transformKeys(data?.[0] || record) };
};

export const updateHealthRecord = async (record: any) => {
  const payload = transformKeysToSnake(record);
  const { data, error } = await supabase.from('health_records').update(payload).eq('id', payload.id).select();
  if (error) throw new Error(error.message || 'Failed to update health record');
  return { success: true, record: transformKeys(data?.[0] || record) };
};

export const deleteHealthRecord = async (id: string) => {
  const { error } = await supabase.from('health_records').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Failed to delete health record');
  return { success: true };
};

export const getHealthServices = async () => {
  const { data, error } = await supabase.from('health_services').select('*');
  if (error) throw new Error(error.message || 'Failed to get health services');
  return { healthServices: transformKeys(data || []) };
};

export const createHealthService = async (service: any) => {
  const payload = transformKeysToSnake(service);
  const { data, error } = await supabase.from('health_services').insert([payload]).select();
  if (error) throw new Error(error.message || 'Failed to create health service');
  return { success: true, service: transformKeys(data?.[0] || service) };
};

export const updateHealthService = async (service: any) => {
  const payload = transformKeysToSnake(service);
  const { data, error } = await supabase.from('health_services').update(payload).eq('id', payload.id).select();
  if (error) throw new Error(error.message || 'Failed to update health service');
  return { success: true, service: transformKeys(data?.[0] || service) };
};

export const deleteHealthService = async (id: string) => {
  const { error } = await supabase.from('health_services').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Failed to delete health service');
  return { success: true };
};

export const getCheckupRecords = async (childId?: string) => {
  const { data, error } = await supabase.from('checkup_records').select('*');
  if (error) throw new Error(error.message || 'Failed to get checkup records');
  return { checkupRecords: transformKeys(data || []) };
};

export const createCheckupRecord = async (record: any) => {
  const payload = transformKeysToSnake(record);
  const { data, error } = await supabase.from('checkup_records').insert([payload]).select();
  if (error) throw new Error(error.message || 'Failed to create checkup record');
  return { success: true, record: transformKeys(data?.[0] || record) };
};

export const updateCheckupRecord = async (record: any) => {
  const payload = transformKeysToSnake(record);
  const { data, error } = await supabase.from('checkup_records').update(payload).eq('id', payload.id).select();
  if (error) throw new Error(error.message || 'Failed to update checkup record');
  return { success: true, record: transformKeys(data?.[0] || record) };
};

export const deleteCheckupRecord = async (id: string) => {
  const { error } = await supabase.from('checkup_records').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Failed to delete checkup record');
  return { success: true };
};

export const getSupabaseChatContext = async () => {
  const [
    { data: householdsData, error: householdsError },
    { data: childrenData, error: childrenError },
    { data: mothersData, error: mothersError },
    { data: programsData, error: programsError },
    { data: healthServicesData, error: healthServicesError },
    { data: healthRecordsData, error: healthRecordsError },
    { data: checkupRecordsData, error: checkupRecordsError },
  ] = await Promise.all([
    supabase.from('households').select('*'),
    supabase.from('children').select('*'),
    supabase.from('mothers').select('*'),
    supabase.from('programs').select('*'),
    supabase.from('health_services').select('*'),
    supabase.from('health_records').select('*'),
    supabase.from('checkup_records').select('*'),
  ]);

  if (householdsError) throw householdsError;
  if (childrenError) throw childrenError;
  if (mothersError) throw mothersError;
  if (programsError) throw programsError;
  if (healthServicesError) throw healthServicesError;
  if (healthRecordsError) throw healthRecordsError;
  if (checkupRecordsError) throw checkupRecordsError;

  const households = transformKeys(householdsData || []);
  const children = transformKeys(childrenData || []);
  const mothers = transformKeys(mothersData || []);
  const programs = transformKeys(programsData || []);
  const healthServices = transformKeys(healthServicesData || []);
  const healthRecords = transformKeys(healthRecordsData || []);
  const checkupRecords = transformKeys(checkupRecordsData || []);

  const formatRow = (item: any) => {
    if (!item || typeof item !== 'object') {
      return `- ${String(item)}`;
    }

    const entries = Object.keys(item)
      .sort()
      .map((key) => {
        const value = item[key];
        if (value === null || value === undefined) return `${key}: null`;
        if (typeof value === 'object') {
          try {
            return `${key}: ${JSON.stringify(value)}`;
          } catch {
            return `${key}: [object]`;
          }
        }
        return `${key}: ${String(value)}`;
      })
      .join('; ');

    return `- ${entries}`;
  };

  const formatTable = (items: any[], label: string) => {
    if (!items.length) return `No ${label} found.`;
    return `${label} (${items.length} total):\n${items.map(formatRow).join('\n')}`;
  };

  const summaryLines = [
    `Supabase data snapshot for Barangay Health Worker Services E-System:`,
    `- Households: ${households.length}`,
    `- Children: ${children.length}`,
    `- Mothers: ${mothers.length}`,
    `- Programs: ${programs.length}`,
    `- Health services: ${healthServices.length}`,
    `- Health records: ${healthRecords.length}`,
    `- Checkup records: ${checkupRecords.length}`,
    '',
    formatTable(households, 'Households'),
    '',
    formatTable(children, 'Children'),
    '',
    formatTable(mothers, 'Mothers'),
    '',
    formatTable(programs, 'Programs'),
    '',
    formatTable(healthServices, 'Health Services'),
    '',
    formatTable(healthRecords, 'Health Records'),
    '',
    formatTable(checkupRecords, 'Checkup Records'),
  ];

  return summaryLines.join('\n');
};

