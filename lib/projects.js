import { clientProjects } from "./client-projects";
import { personalProjects } from "./personal-projects";

// Combined projects array for backward compatibility
export const projects = [...clientProjects, ...personalProjects];

// Export separate arrays
export { clientProjects, personalProjects };

// Helper functions
export const getClientProjects = () => clientProjects.filter((p) => p.type === "client");
export const getPersonalProjects = () => personalProjects.filter((p) => p.type === "personal");
export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectById = (id) => projects.find((p) => p.id === id);
