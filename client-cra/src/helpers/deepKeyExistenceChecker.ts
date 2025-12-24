import { every, has } from 'lodash';

export function checkPathsExist(paths: string[], object: Record<string, any>) {
  return every(paths, (path) => has(object, path));
}
