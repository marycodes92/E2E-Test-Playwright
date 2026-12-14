// Reproduces PB-007: ParaBank cannot create accounts concurrently.
// Kept out of the test suite because the number of failures depends on timing.
// Resets the database, so run it against a local instance only.
const base = 'http://127.0.0.1:8080/parabank/services/bank';
const json = async (path) =>
  (await fetch(`${base}/${path}`, { headers: { Accept: 'application/json' } })).json();
const reset = () => fetch(`${base}/initializeDB`, { method: 'POST' });

await reset();
const { id } = await json('login/john/demo');
const source = (await json(`customers/${id}/accounts`)).find((a) => a.balance > 500);
const query = `customerId=${id}&fromAccountId=${source.id}&newAccountType=1`;

const responses = await Promise.all(
  Array.from({ length: 10 }, () =>
    fetch(`${base}/createAccount?${query}`, { method: 'POST' }),
  ),
);
const failed = responses.filter((r) => !r.ok).length;
console.log(`${failed} of ${responses.length} concurrent account openings failed`);
await reset();
