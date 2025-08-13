 export interface FormData {
    firstName: string;
    middleName: string;
    lastName: string;
    userName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
  }

  export interface FormErrors {
    firstName?: string;
    lastName?: string;
    userName?: string;
    email?: string;
    phone?: string;
    password?: string;
    confirmPassword?: string;
  }