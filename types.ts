
export enum TestType {
  ORAL = 'Oral',
  WRITTEN = 'Written'
}

export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent'
}

export interface AttendanceRecord {
  date: string;
  status: AttendanceStatus;
}

export interface TestRecord {
  id: string;
  name: string;
  type: TestType;
  marks: number;
  total: number;
  date: string;
}

export interface Student {
  id: string;
  name: string;
  className: string;
  fatherName: string;
  mobile: string;
  attendance: AttendanceRecord[];
  tests: TestRecord[];
  createdAt: string;
}

export interface DashboardStats {
  totalStudents: number;
  avgAttendance: number;
  avgPerformance: number;
}
