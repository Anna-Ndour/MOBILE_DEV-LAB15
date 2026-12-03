export function redirectSystemPath({
  path,
}: {
  path: string;
  initial: boolean;
}): string {
  try {
    const match = path.match(/^campusevents:\/\/event\/(\w+)/);
    if (match) {
      return `/events/${match[1]}`;
    }
    return path;
  } catch {
    return path;
  }
}
