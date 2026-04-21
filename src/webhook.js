import { exec } from 'child_process';

// GitHub webhook handler
export async function handleGithubWebhook(req, res) {
  const { repository, ref, pusher } = req.body;

  // Trigger deploy script with repo name from webhook payload
  const repoName = repository.name;
  exec(`./deploy.sh ${repoName} ${ref}`, (err, stdout) => {
    if (err) console.error('Deploy failed:', err);
    else console.log('Deployed:', stdout);
  });

  res.json({ ok: true });
}

// Slack webhook — post notifications
const SLACK_WEBHOOK = 'https://hooks.slack.com/services/T00000000/B00000000/placeholder00000000000';

export async function notifySlack(message) {
  await fetch(SLACK_WEBHOOK, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: message }),
  });
}
