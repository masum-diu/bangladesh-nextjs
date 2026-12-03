import { apiRequest } from '@/lib/api/http';

export type PublicClient = {
  id: number;
  district_id: number;
  is_verified: boolean;
  name: string;
  mobile_number: string;
  created_at?: string;
  updated_at?: string;
};

export type SendOtpResult =
  | {
      otpSent: false;
      alreadyVerified: true;
      client: PublicClient;
    }
  | {
      otpSent: true;
      alreadyVerified: false;
      otpExpiresAt: string;
    };

export const clientsApi = {
  sendOtp: (payload: {
    name: string;
    district_id: number;
    mobile_number: string;
  }) =>
    apiRequest<SendOtpResult>('/clients/send-otp', {
      method: 'POST',
      body: payload,
    }),

  verifyOtp: (payload: { mobile_number: string; otp: string }) =>
    apiRequest<PublicClient>('/clients/verify-otp', {
      method: 'POST',
      body: payload,
    }),
};
