import { useEffect, useState } from 'react';
import { ArrowUpRight, GitBranch, RefreshCw } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

interface GitHubProfileData {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

interface GitHubRepoSummary {
  id: number;
  name: string;
  html_url: string;
  language: string | null;
  fork: boolean;
  updated_at: string;
}

const FALLBACK_PROFILE: GitHubProfileData = {
  login: personalInfo.githubUsername,
  avatar_url: 'https://avatars.githubusercontent.com/u/318669470?v=4',
  html_url: personalInfo.githubUrl,
  public_repos: 3,
  followers: 0,
};

const FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    id: 1,
    name: 'jq',
    html_url: 'https://github.com/fajalshaikh15/jq',
    language: 'jq / Python',
    fork: true,
    updated_at: '2026-11-22T17:28:08Z',
  },
  {
    id: 2,
    name: 'Hacktober',
    html_url: 'https://github.com/fajalshaikh15/Hacktober',
    language: 'TypeScript',
    fork: false,
    updated_at: '2026-10-24T20:13:05Z',
  },
  {
    id: 3,
    name: 'nst_practice1',
    html_url: 'https://github.com/fajalshaikh15/nst_practice1',
    language: null,
    fork: false,
    updated_at: '2026-09-23T07:42:05Z',
  },
];

export function GitHubActivity() {
  const [profile, setProfile] = useState<GitHubProfileData>(FALLBACK_PROFILE);
  const [repos, setRepos] = useState<GitHubRepoSummary[]>(FALLBACK_REPOS);
  const [status, setStatus] = useState<'loading' | 'live' | 'fallback'>('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${personalInfo.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${personalInfo.githubUsername}/repos?per_page=6&sort=updated`,
            { signal: controller.signal }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          setStatus('fallback');
          return;
        }

        const userData = (await userRes.json()) as GitHubProfileData;
        const reposData = (await reposRes.json()) as GitHubRepoSummary[];

        if (userData?.login) setProfile(userData);
        if (Array.isArray(reposData) && reposData.length > 0) setRepos(reposData);
        setStatus('live');
      } catch {
        if (!controller.signal.aborted) {
          setStatus('fallback');
        }
      }
    }

    fetchGitHub();
    return () => controller.abort();
  }, []);

  return (
    <div className="mt-16 border border-[#F4F1EA]/10 bg-[#111113] p-6 md:p-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#F4F1EA]/10 pb-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <img
            src={profile.avatar_url}
            alt={`${profile.login} GitHub avatar`}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full border border-[#F4F1EA]/20 object-cover"
          />
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-display text-lg font-semibold text-[#F4F1EA]">
                @{profile.login}
              </span>
              <span className="inline-flex items-center gap-1.5 border border-[#F4F1EA]/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#8E8E93]">
                {status === 'loading' && (
                  <>
                    <RefreshCw className="h-2.5 w-2.5 animate-spin" />
                    <span>Syncing</span>
                  </>
                )}
                {status === 'live' && (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF00]" />
                    <span className="text-[#C8FF00]">Live GitHub API</span>
                  </>
                )}
                {status === 'fallback' && <span>Verified Snapshot</span>}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-xs text-[#8E8E93]">
              {profile.public_repos} public repositories · {profile.followers} followers
            </p>
          </div>
        </div>

        <a
          href={profile.html_url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F1EA] transition-colors hover:text-[#C8FF00]"
        >
          <span>View GitHub Profile</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {repos.slice(0, 3).map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between border border-[#F4F1EA]/10 bg-[#0A0A0B] p-4 transition-colors hover:border-[#C8FF00]/50"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono text-sm font-medium text-[#F4F1EA] group-hover:text-[#C8FF00]">
                <GitBranch className="h-3.5 w-3.5 text-[#8E8E93]" />
                {repo.name}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#8E8E93] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8FF00]" />
            </div>
            <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[#8E8E93]">
              <span>{repo.language ?? 'Markdown / Practice'}</span>
              <span>{repo.fork ? 'Fork' : 'Source'}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
