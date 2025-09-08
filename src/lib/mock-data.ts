import type { Mail } from './types';

export const mails: Mail[] = [
  {
    id: '1',
    from: {
      name: 'GitHub',
      email: 'noreply@github.com',
      avatar: '/avatars/01.png',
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
    date: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    from: {
      name: 'Vercel',
      email: 'team@vercel.com',
      avatar: '/avatars/02.png',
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
    date: '5 hours ago',
    read: false,
  },
  {
    id: '3',
    from: {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      avatar: '/avatars/03.png',
    },
    subject: 'Meeting notes from today',
    body: `
      <p>Hi Team,</p>
      <p>Here are the notes from our meeting today. The main takeaway was to focus on improving user engagement for Q3.</p>
      <p>Let me know if I missed anything.</p>
      <p>Thanks,</p>
      <p>Alice</p>
    `,
    date: '1 day ago',
    read: true,
  },
  {
    id: '4',
    from: {
      name: 'Stack Overflow',
      email: 'digest@stackoverflow.com',
      avatar: '/avatars/04.png',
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
    date: '2 days ago',
    read: true,
  },
  {
    id: '5',
    from: {
      name: 'Bob Williams',
      email: 'bob@example.com',
      avatar: '/avatars/05.png',
    },
    subject: 'Quick question about the new API',
    body: `
      <p>Hey,</p>
      <p>I was looking at the new API documentation and had a question about the authentication endpoint. Is it expecting a Bearer token?</p>
      <p>Thanks,<br/>Bob</p>
    `,
    date: '3 days ago',
    read: false,
  },
];
