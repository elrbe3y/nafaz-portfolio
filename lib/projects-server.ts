import { projects, Project } from "@/lib/projects";

export async function getProjects(): Promise<Project[]> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!baseUrl) {
    return projects;
  }

  try {
    const response = await fetch(`${baseUrl}/api/projects`, {
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      return projects;
    }

    const payload = (await response.json()) as { projects: Project[] };
    return payload.projects;
  } catch {
    return projects;
  }
}
