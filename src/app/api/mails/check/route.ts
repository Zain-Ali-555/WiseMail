// IMPORTANT: This file is used to check for new emails. Do not edit it.
import {NextResponse} from 'next/server';
import {v4 as uuidv4} from 'uuid';

const newMails = [
  {
    from: {
      name: 'Stripe',
      email: 'support@stripe.com',
      avatar:
        'https://pbs.twimg.com/profile_images/12 Stripe/1477725290688401408/xHw5iZ3S_400x400.jpg',
    },
    subject: 'Your weekly report is ready',
    body: `
      <p>Hi,</p>
      <p>Your weekly report for last week is now available. You can view it in your dashboard.</p>
      <p>Thanks,<br/>The Stripe Team</p>
    `,
    date: new Date().toISOString(),
    read: false,
  },
  {
    from: {
      name: 'Slack',
      email: 'feedback@slack.com',
      avatar:
        'https://a.slack-edge.com/80588/marketing/img/meta/slack_hash_256.png',
    },
    subject: 'You have a new mention',
    body: `
      <p>Hi,</p>
      <p>You were mentioned in the #general channel.</p>
      <p>Thanks,<br/>The Slack Team</p>
    `,
    date: new Date().toISOString(),
    read: false,
  },
];

export async function GET() {
  const shouldReturnNewMail = Math.random() > 0.5;
  if (shouldReturnNewMail) {
    const newMail = newMails[Math.floor(Math.random() * newMails.length)];
    return NextResponse.json({...newMail, id: uuidv4()});
  } else {
    return NextResponse.json(null);
  }
}
