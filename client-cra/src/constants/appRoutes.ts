export const AppRoutePaths = {
  home: '',
  auth: 'auth',
  profile: 'profile',
  chat: 'chat',
  myJobs: 'my-jobs',
  menu: 'menu',
  notFound: '/404',
  postEditor: ({ id }: { id: string }) => `post-editor/${id}`,
  project: {
    index: 'project',
    create: 'create',
    manage: {
      index: 'manage',
      bids: 'bids',
      byId: ({ id }: { id: string }) => `${id}`,
    },
  },
  logout: 'logout',
  privacy: 'privacy-policy',
  termsAndConditions: 'terms',
  userGuidelines: 'user-guidelines',
  notifications: 'notifications',
  list: {
    index: 'list',
    new: 'new',
    byId: ({ id }: { id: string }) => `${id}`,
  },
  dashboard: {
    index: 'dashboard',
  },
};

function createAppRouterFullPath(routePaths: Record<string, any>, parentPath = '') {
  let fullPath: Record<string, string> = {};

  for (const key in routePaths) {
    const value = routePaths[key as keyof typeof AppRoutePaths];

    const propKey = parentPath
      ? [parentPath, key]
          .filter((item) => !item.match(/^(?:false|null|undefined|0|NaN|''|""|`.*?`)$/i))
          .join('.')
          .replaceAll('/', '.')
      : key;

    if (typeof value === 'string') {
      fullPath[propKey] = parentPath ? `${parentPath}/${value}` : value;
    } else if (typeof value === 'function') {
      fullPath[propKey] = parentPath
        ? `${parentPath}/${value({ id: ':id' })}`
        : value({ id: ':id' });
    } else if (typeof value === 'object') {
      const nestedFullPath = createAppRouterFullPath(
        value,
        parentPath ? `${parentPath}/${key}` : key
      );
      fullPath = { ...fullPath, ...nestedFullPath };
    }
  }

  return fullPath;
}

export const AppRouterFullPath = createAppRouterFullPath(AppRoutePaths);
