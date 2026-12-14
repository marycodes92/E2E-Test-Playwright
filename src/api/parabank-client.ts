import { expect, type APIRequestContext, type APIResponse } from '@playwright/test';
import type { Customer } from '../data/customer';

export const ACCOUNT_TYPE = { CHECKING: 0, SAVINGS: 1 } as const;

export interface Account {
  id: number;
  customerId: number;
  type: 'CHECKING' | 'SAVINGS' | 'LOAN';
  balance: number;
}

export interface Transaction {
  id: number;
  accountId: number;
  type: 'Credit' | 'Debit';
  amount: number;
  description: string;
}

/**
 * Thin client over ParaBank's REST API. Methods named `get*` / `create*` assert
 * success; the others return the raw response so negative tests can inspect it.
 */
export class ParaBankClient {
  constructor(private readonly request: APIRequestContext) {}

  /**
   * ParaBank has no REST endpoint for sign-up, so this submits the same form the
   * UI does. It also leaves the request context's session signed in.
   */
  async register(customer: Customer): Promise<void> {
    await this.request.get('register.htm');
    const response = await this.request.post('register.htm', {
      form: {
        'customer.firstName': customer.firstName,
        'customer.lastName': customer.lastName,
        'customer.address.street': customer.street,
        'customer.address.city': customer.city,
        'customer.address.state': customer.state,
        'customer.address.zipCode': customer.zipCode,
        'customer.phoneNumber': customer.phoneNumber,
        'customer.ssn': customer.ssn,
        'customer.username': customer.username,
        'customer.password': customer.password,
        repeatedPassword: customer.password,
      },
    });
    expect(await response.text()).toContain('Your account was created successfully');
  }

  login(username: string, password: string): Promise<APIResponse> {
    return this.get(
      `login/${encodeURIComponent(username)}/${encodeURIComponent(password)}`,
    );
  }

  async getCustomerId(customer: Customer): Promise<number> {
    const response = await this.login(customer.username, customer.password);
    return (await this.json<{ id: number }>(response)).id;
  }

  accounts(customerId: number): Promise<APIResponse> {
    return this.get(`customers/${customerId}/accounts`);
  }

  async getAccounts(customerId: number): Promise<Account[]> {
    return this.json(await this.accounts(customerId));
  }

  account(accountId: number): Promise<APIResponse> {
    return this.get(`accounts/${accountId}`);
  }

  async getBalance(accountId: number): Promise<number> {
    return (await this.json<Account>(await this.account(accountId))).balance;
  }

  async getTransactions(accountId: number): Promise<Transaction[]> {
    return this.json(await this.get(`accounts/${accountId}/transactions`));
  }

  async createAccount(
    customerId: number,
    fromAccountId: number,
    type: number = ACCOUNT_TYPE.SAVINGS,
  ): Promise<Account> {
    return this.json(
      await this.post('createAccount', {
        customerId,
        fromAccountId,
        newAccountType: type,
      }),
    );
  }

  transfer(
    fromAccountId: number,
    toAccountId: number,
    amount: number | string,
  ): Promise<APIResponse> {
    return this.post('transfer', { fromAccountId, toAccountId, amount });
  }

  private get(path: string): Promise<APIResponse> {
    return this.request.get(`services/bank/${path}`, {
      headers: { Accept: 'application/json' },
    });
  }

  private post(
    path: string,
    params: Record<string, string | number>,
  ): Promise<APIResponse> {
    return this.request.post(`services/bank/${path}`, {
      headers: { Accept: 'application/json' },
      params,
    });
  }

  private async json<T>(response: APIResponse): Promise<T> {
    await expect(response).toBeOK();
    return (await response.json()) as T;
  }
}
