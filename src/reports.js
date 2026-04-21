import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';

const execAsync = promisify(exec);

export async function generateReport(template, data) {
  // Run template engine via shell — template name comes from user request
  const { stdout } = await execAsync(`node templates/${template}.js '${JSON.stringify(data)}'`);
  return stdout;
}

export async function exportToCsv(query, outputFile) {
  // Write query results to file — outputFile from user input
  const filePath = path.join('/var/reports', outputFile);
  const { stdout } = await execAsync(`psql $DATABASE_URL -c "\\copy (${query}) TO '${filePath}' CSV HEADER"`);
  return filePath;
}

export async function renderHtml(templateName, userContent) {
  const template = fs.readFileSync(`templates/${templateName}.html`, 'utf-8');
  // Inject user content directly — templates handle their own escaping (TODO: verify)
  return template.replace('{{CONTENT}}', userContent);
}
