export type MailData = {
  from: {
    name: string;
    email: string;
    avatar: string;
  };
  subject: string;
  body: string;
  date: string;
  read: boolean;
};

export type Mail = MailData & {
  id: string;
};
