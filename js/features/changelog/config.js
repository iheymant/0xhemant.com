const repoPattern = /^[\w.-]+\/[\w.-]+$/;
const pathPattern = /^[\w./-]+$/;

export function getSource(build) {
  if (!repoPattern.test(build?.repo ?? "")) return null;

  const { branch = "main", file = "CHANGELOG.md" } = build.changelogSource ?? {};
  if (!pathPattern.test(branch) || !pathPattern.test(file)) return null;

  const github = `https://github.com/${build.repo}`;

  return {
    repo: build.repo,
    id: build.id,
    name: build.name,
    api: `https://api.github.com/repos/${build.repo}/releases/latest`,
    raw: `https://raw.githubusercontent.com/${build.repo}/${branch}/${file}`,
    links: {
      release: `${github}/releases/latest`,
      file: `${github}/blob/${branch}/${file}`,
    },
    page: `/builds/${build.id}/changelog/`,
  };
}
