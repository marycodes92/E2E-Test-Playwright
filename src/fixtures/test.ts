import { test as base, expect } from '@playwright/test';
import { ParaBankClient } from '../api/parabank-client';
import { buildCustomer, type Customer } from '../data/customer';

export interface RegisteredCustomer extends Customer {
  id: number;
  /** The checking account ParaBank opens at sign-up. */
  accountId: number;
}

interface Fixtures {
  bank: ParaBankClient;
  /** A new customer that exists in the bank but is not signed in to the browser. */
  customer: RegisteredCustomer;
  /** A new customer whose session is already signed in to `page`. */
  signedIn: RegisteredCustomer;
}

async function createCustomer(bank: ParaBankClient): Promise<RegisteredCustomer> {
  const data = buildCustomer();
  await bank.register(data);
  const id = await bank.getCustomerId(data);
  const [account] = await bank.getAccounts(id);
  return { ...data, id, accountId: account.id };
}

export const test = base.extend<Fixtures>({
  bank: async ({ request }, use) => {
    await use(new ParaBankClient(request));
  },

  customer: async ({ bank }, use) => {
    await use(await createCustomer(bank));
  },

  signedIn: async ({ page }, use) => {
    // page.request shares cookies with the browser context, so registering
    // through it signs the page in without clicking through the UI.
    await use(await createCustomer(new ParaBankClient(page.request)));
  },
});

export { expect };
