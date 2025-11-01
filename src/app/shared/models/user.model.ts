export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'jury' | 'student' | 'external';
  firstName: string;
  lastName: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Jury extends User {
  specialty: string;
  verificationCode: string;
  isVerified: boolean;
}

export interface Admin extends User {
  permissions: string[];
}