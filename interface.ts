export interface IRegister {
  /** register form types */
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone_number: string;
  ssn: string;
  username: string;
  password: string;
  confirm_password: string;
}

export interface ILogin {
  /** login form types */
  username: string;
  password: string;
}

export interface IForgotPassword {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  ssn: string;
}
