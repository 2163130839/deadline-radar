import { a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  Deadline: a
    .model({
      title: a.string().required(),
      category: a.enum(['competition', 'internship', 'exam', 'thesis', 'personal']).required(),
      dueAt: a.datetime().required(),
      priority: a.enum(['high', 'medium', 'low']).required(),
      status: a.enum(['todo', 'doing', 'done']).required(),
      notes: a.string(),
      milestones: a.json(),
      reminderOffsets: a.integer().array(),
    })
    .authorization((allow) => [allow.owner()]),
});

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
