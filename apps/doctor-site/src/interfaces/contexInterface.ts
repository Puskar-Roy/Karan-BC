import { ReactNode } from "react";

export interface State {
  user: User | null;
}

export interface User {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      _id: string;
      name: string;
      email: string;
      role: "patient" | "doctor";
      profile: {
        age?: number;
        gender?: "male" | "female" | "other";
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        medicalHistory?: any[];
        height?: string;
        weight?: string;
        bloodGroup?: string;
        specialization?: string;
        slots?: any[];
      };
    };
  };
}

export interface Action {
  type: string;
  payload?: unknown;
}

export interface AuthContextProviderProps {
  children: ReactNode;
}
