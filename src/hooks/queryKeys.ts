//Tanstack Query cache keys
export const queryKeys = {
  session: ['session'] as const,
  guest: ['hlt-guest'] as const,
  tickets: {
    all: ['tickets'] as const,
    list: ['tickets', 'list'] as const,
    detail: (id: string | number) => ['tickets', 'detail', id] as const,
  },
  locations: {
    all: ['locations'] as const,
    tree: () => ['locations', 'tree'] as const,
  },
  user: {
    current: ['user', 'current'] as const,
    all: ['users'] as const,
  },
  events: {
    list: ['events', 'list'] as const,
  },
} as const;
