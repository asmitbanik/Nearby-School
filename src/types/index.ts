export interface School {
  id: string;
  name: string;
  board: string;
  address: string;
  distance: number;
  rating: number;
  fees: {
    min: number;
    max: number;
    admission: number;
    monthly: number;
    annual: number;
  };
  facilities: string[];
  grades: string[];
  mediumOfInstruction: string[];
  image: string;
  location: {
    lat: number;
    lng: number;
  };
  reviews: Review[];
  performance: SchoolPerformance;
  admissionStatus: AdmissionStatus;
  scholarships: Scholarship[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface SchoolPerformance {
  academicResults: {
    year: number;
    averageScore: number;
    topScore: number;
    passPercentage: number;
  }[];
  achievements: {
    category: string;
    title: string;
    year: number;
  }[];
  rankings: {
    category: string;
    rank: number;
    outOf: number;
    year: number;
  }[];
}

export interface AdmissionStatus {
  isOpen: boolean;
  lastDate: string;
  availableSeats: number;
  applicationStatus: 'Not Started' | 'In Progress' | 'Submitted' | 'Under Review' | 'Accepted' | 'Rejected';
  requiredDocuments: string[];
  nextSteps: string[];
}

export interface Scholarship {
  id: string;
  name: string;
  type: 'Merit' | 'Need-based' | 'Sports' | 'Cultural' | 'Other';
  amount: number;
  criteria: string[];
  deadline: string;
  isActive: boolean;
}

export type BoardType = 
  | 'CBSE'
  | 'CAIE'
  | 'STATE'
  | 'ICSE'
  | 'NIOS'
  | 'IB'
  | 'CISCE';

export interface FilterOptions {
  board: BoardType | null;
  feeRange: [number, number] | null;
  facilities: string[];
  grades: string[];
  rating: number | null;
  mediumOfInstruction: string[];
  hasScholarships?: boolean;
  admissionOpen?: boolean;
  performanceRating?: number;
}