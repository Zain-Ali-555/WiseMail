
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
  userId: string;
};

export type Mail = Omit<MailData, "userId"> & {
  id: string;
};
