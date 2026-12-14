import { randomUUID } from 'node:crypto';

export interface Customer {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
  ssn: string;
  username: string;
  password: string;
}

/**
 * Every test builds its own customer. The username and SSN are unique so parallel
 * workers and repeated runs never collide.
 */
export function buildCustomer(overrides: Partial<Customer> = {}): Customer {
  const id = randomUUID().replaceAll('-', '').slice(0, 12);
  return {
    firstName: 'Ada',
    lastName: `Tester${id}`,
    street: '12 Marina Road',
    city: 'Lagos',
    state: 'LA',
    zipCode: '100001',
    phoneNumber: '08000000000',
    ssn: id,
    username: `qa_${id}`,
    password: `Pw!${id}`,
    ...overrides,
  };
}
