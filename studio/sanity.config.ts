import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemas';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id';
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';

export default defineConfig({
  name: 'artist-portfolio',
  title: 'Artist Portfolio',
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: { types: schemaTypes }
});
