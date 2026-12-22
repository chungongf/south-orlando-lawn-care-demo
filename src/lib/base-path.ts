export const BASE_PATH = "/south-orlando-lawn-care-demo";

export function withBasePath(path: string): string {
  if (path.startsWith(`${BASE_PATH}/`) || path === BASE_PATH) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
