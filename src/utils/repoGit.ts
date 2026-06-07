import WorkerInfo from "../component/worker/worker.js";

type RepoGitType = {
  name: string;
  html_url: string;
  stargazers_count: number;
  private: boolean;
  description: string;
  languages_url: string;
};

interface ProcessedRepo {
  name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  languages: string[];
  thumb: string;
}

interface CachedData {
  timestamp: number;
  repos: ProcessedRepo[];
}

const CACHE_KEY = "github_portfolio_cache";
const CACHE_EXPIRATION = 60 * 60 * 1000; // 1 hour

const GetReposGit = async () => {
  function setErrorGit(isError: boolean, message?: string) {
    const error = document.getElementById("errorGit")!;
    if (message) error.innerText = message;
    isError ? error.classList.remove("hidden") : error.classList.add("hidden");
  }

  // 1. Try to load from cache
  const cached = localStorage.getItem(CACHE_KEY);
  if (cached) {
    const parsedCache: CachedData = JSON.parse(cached);
    const now = Date.now();

    if (now - parsedCache.timestamp < CACHE_EXPIRATION) {
      console.log("Loading repositories from cache...");
      parsedCache.repos.forEach((repo) => {
        WorkerInfo({
          infoWorker: repo.description,
          srcImgWorke: repo.thumb,
          srcWorkerTech: repo.languages,
          titleWorke: repo.name,
          repoUrl: repo.html_url,
        });
      });
      return;
    }
  }

  // 2. Fallback to API
  console.log("Fetching repositories from GitHub API...");
  const apiGitUrl = "https://api.github.com/users/AndersonPadovani/repos";

  try {
    const response = await fetch(apiGitUrl);

    if (response.status === 403) {
      setErrorGit(true, "Limite de requisições atingido. Tente novamente em 1 hora.");
      return;
    }

    if (!response.ok) {
      setErrorGit(true);
      return;
    }

    const repos: RepoGitType[] = await response.json();
    const processedRepos: ProcessedRepo[] = [];

    // Filter and process repos
    for (const item of repos) {
      if (item.stargazers_count <= 0) continue;

      const languages = await getLanguageNames(item.languages_url);
      const thumb = (await thumbsExists(item.name)) ? item.name : "emconstrução";

      const repoData: ProcessedRepo = {
        name: item.name,
        html_url: item.html_url,
        description: item.description,
        stargazers_count: item.stargazers_count,
        languages: languages,
        thumb: thumb,
      };

      processedRepos.push(repoData);

      WorkerInfo({
        infoWorker: repoData.description,
        srcImgWorke: repoData.thumb,
        srcWorkerTech: repoData.languages,
        titleWorke: repoData.name,
        repoUrl: repoData.html_url,
      });
    }

    // 3. Save to cache
    const cacheData: CachedData = {
      timestamp: Date.now(),
      repos: processedRepos,
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));

  } catch (error) {
    console.error("Error fetching repos:", error);
    setErrorGit(true);
  }
};

async function thumbsExists(imagePath: string) {
  try {
    const response = await fetch(`./src/img/thumbs/${imagePath}.png`);
    return response.ok;
  } catch (error) {
    return false;
  }
}

async function getLanguageNames(languageUrl: string): Promise<string[]> {
  try {
    const response = await fetch(languageUrl);

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const getLanguages = await response.json();
    let languages = Object.keys(getLanguages);
    languages.unshift("git");
    return languages;
  } catch (error) {
    return ["git"];
  }
}

export default GetReposGit;
