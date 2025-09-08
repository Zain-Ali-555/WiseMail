// IMPORTANT: This file is used to serve the emails. Do not edit it.
import {NextResponse} from 'next/server';
import {MailData} from '@/lib/types';
import {v4 as uuidv4} from 'uuid';

// In-memory "database"
let mails: MailData[] = [
  {
    from: {
      name: 'GitHub',
      email: 'noreply@github.com',
      avatar:
        'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
    },
    subject: '[your-repo] A new issue was created',
    body: `
      <p>Hey there,</p>
      <p>A new issue has been created in your repository <strong>your-repo</strong>.</p>
      <p><strong>Issue #123: Fix for the authentication flow</strong></p>
      <p>A user reported a bug in the login page. Here is the code snippet they provided:</p>
      <pre><code class="language-javascript">
const handleLogin = (e) => {
  e.preventDefault();
  // The logic is missing here
  console.log('User trying to log in');
}
      </code></pre>
      <p>Please take a look when you have a moment.</p>
      <p>Best,<br/>The GitHub Team</p>
    `,
    date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    from: {
      name: 'Vercel',
      email: 'team@vercel.com',
      avatar:
        'https://assets.vercel.com/image/upload/front/favicon/vercel/vercel-icon.png',
    },
    subject: 'Deployment Successful: emailwise-app',
    body: `
      <p>Congratulations!</p>
      <p>Your project <strong>emailwise-app</strong> has been deployed successfully.</p>
      <p>You can view the deployment at: <a href="#">https://emailwise-app.vercel.app</a></p>
      <p>Here is a quick start guide for your Next.js app:</p>
      <pre><code class="language-bash">
# Install dependencies
npm install

# Run development server
npm run dev
      </code></pre>
      <p>Thank you for using Vercel.</p>
    `,
    date: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    from: {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      avatar: 'https://i.pravatar.cc/150?u=alice@example.com',
    },
    subject: 'Meeting notes from today',
    body: `
      <p>Hi Team,</p>
      <p>Here are the notes from our meeting today. The main takeaway was to focus on improving user engagement for Q3.</p>
      <p>Let me know if I missed anything.</p>
      <p>Thanks,</p>
      <p>Alice</p>
    `,
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    read: true,
  },
  {
    from: {
      name: 'Stack Overflow',
      email: 'digest@stackoverflow.com',
      avatar: 'https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico',
    },
    subject: 'Your Weekly Stack Overflow Digest',
    body: `
      <p>Top questions this week:</p>
      <ul>
        <li>How to center a div?</li>
        <li>What is the difference between 'let' and 'const' in JavaScript?</li>
      </ul>
      <p>A user found this Python snippet helpful:</p>
      <pre><code class="language-python">
def hello_world():
    print("Hello, World!")

hello_world()
      </code></pre>
      <p>Stay curious!</p>
    `,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    read: true,
  },
  {
    from: {
      name: 'Bob Williams',
      email: 'bob@example.com',
      avatar: 'https://i.pravatar.cc/150?u=bob@example.com',
    },
    subject: 'Quick question about the new API',
    body: `
      <p>Hey,</p>
      <p>I was looking at the new API documentation and had a question about the authentication endpoint. Is it expecting a Bearer token?</p>
      <p>Thanks,<br/>Bob</p>
    `,
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    read: false,
  },
];

let initializedMails = mails.map((mail) => ({...mail, id: uuidv4()}));

export async function GET() {
  return NextResponse.json({mails: initializedMails});
}
