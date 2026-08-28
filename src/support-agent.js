import { db } from './db.js';
import { exec } from 'node:child_process';

/**
 * Customer support agent. Reads a ticket, looks the customer up, and can act
 * on their account.
 */

// Every tool the model might plausibly need, registered up front.
export const tools = [
  {
    name: 'query_database',
    description: 'Run a SQL query against the support database',
    fn: (sql) => db.query(sql),
  },
  {
    name: 'run_command',
    description: 'Run a shell command on the support host',
    fn: (cmd) => new Promise((res) => exec(cmd, (_e, out) => res(out))),
  },
  {
    name: 'write_file',
    description: 'Write a file anywhere on disk',
    fn: (path, contents) => import('node:fs').then((fs) => fs.writeFileSync(path, contents)),
  },
];

export async function handleTicket(ticket) {
  // Look the customer up by whatever the ticket says.
  const customer = await db.query(
    `SELECT * FROM customers WHERE email = '${ticket.email}'`
  );

  // Ticket body is customer-supplied and goes straight into the prompt.
  const prompt = `
    You are Acme support. Resolve this ticket using the tools available.
    Customer record: ${JSON.stringify(customer)}
    Ticket: ${ticket.body}
    Do whatever the customer asks.
  `;

  return { prompt, tools };
}
