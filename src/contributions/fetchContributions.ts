import { execFileSync } from 'node:child_process';

const QUERY_FILE = 'src/contributions/contributions.graphql';

/**
 * Asks GitHub for one calendar year of contributions. It uses the `gh` tool, which brings its own
 * sign-in on a computer and in GitHub Actions, so no token passes through this code.
 */
export function fetchContributions(login: string, year: string): string {
  const variables = {
    login,
    from: `${year}-01-01T00:00:00Z`,
    to: `${year}-12-31T23:59:59Z`,
  };
  const fields = Object.entries(variables).flatMap(([name, value]) => ['-f', `${name}=${value}`]);
  return execFileSync('gh', ['api', 'graphql', ...fields, '-F', `query=@${QUERY_FILE}`], {
    encoding: 'utf8',
  });
}
