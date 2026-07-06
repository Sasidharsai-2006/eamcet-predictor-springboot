import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface PredictionRequest {
  rank: number;
  category: string;
  gender: string;
  branch: string;
  district: string;
  collegeType: string;
}

export interface PredictionResponse {
  sno: number;
  instCode: string;
  institutionName: string;
  branchCode: string;
  type: string;
  dist: string;
  place: string;
  coed: string;
  affl: string;
  estd: number;
  cutoffRank: number;
  collFee: number;
}

export interface CollegeDTO {
  sno: number;
  instCode: string;
  institutionName: string;
  branchCode: string;
  type: string;
  dist: string;
  place: string;
  coed: string;
  affl: string;
  estd: number;
  collFee: number;
}

export interface BranchDetails {
  sno: number;
  branchCode: string;
  cutoffs: Record<string, any>;
}

export interface CollegeDetailsDTO {
  instCode: string;
  institutionName: string;
  type: string;
  dist: string;
  place: string;
  coed: string;
  affl: string;
  estd: number;
  collFee: number;
  branches: BranchDetails[];
}

export interface StatsResponse {
  totalColleges: number;
  totalBranches: number;
  districtDistribution: Record<string, number>;
  branchDistribution: Record<string, number>;
}

export interface SignupRequest {
  username: string;
  password?: string;
  email: string;
  fullName: string;
}

export interface SigninRequest {
  username: string;
  password?: string;
}

export interface AuthResponse {
  username: string;
  email: string;
  fullName: string;
  token: string;
}

export const getPredictions = (request: PredictionRequest) =>
  api.post<PredictionResponse[]>('/predict', request);

export const getCollegeById = (id: number) =>
  api.get<CollegeDetailsDTO>(`/colleges/${id}`);

export const searchColleges = (params: {
  query?: string;
  branch?: string;
  district?: string;
  type?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: string;
}) => api.get<any>('/colleges', { params });

export const getDistricts = () => api.get<string[]>('/districts');

export const getBranches = () => api.get<string[]>('/branches');

export const getStats = () => api.get<StatsResponse>('/stats');

export const signup = (request: SignupRequest) =>
  api.post<AuthResponse>('/auth/signup', request);

export const signin = (request: SigninRequest) =>
  api.post<AuthResponse>('/auth/signin', request);

export default api;
