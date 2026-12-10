import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Tout le contenu du site vit dans src/content/ et est éditable depuis /admin.
 * Arborescence par langue (fr/, plus tard en/) pour préparer l'i18n.
 */

export const CONTEXTES = ['Entreprise', 'IUT', 'Perso'] as const;

// ---------- Projets : un dossier par projet (index.md + ses images) ----------
const projets = defineCollection({
  loader: glob({ pattern: '*/*/index.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      date: z.coerce.date(),
      contexte: z.enum(CONTEXTES),
      technologies: z.array(z.string()).default([]),
      couverture: image(),
      couverture_alt: z.string(),
      resume: z.string(),
      mis_en_avant: z.boolean().default(false),
      // Les 6 sections, toujours dans le même ordre sur la page détail
      section_contexte: z.string(),
      section_objectif: z.string(),
      section_demarche: z.string(),
      section_realisation: z.string(),
      section_resultats: z.string(),
      section_retenu: z.string(),
      galerie: z
        .array(z.object({ image: image(), alt: z.string(), legende: z.string().optional() }))
        .default([]),
      video: z.string().url().optional(),
      brouillon: z.boolean().default(false),
    }),
});

// ---------- Données des pages (un fichier YAML par page et par langue) ----------

const site = defineCollection({
  loader: glob({ pattern: '*/site.yml', base: './src/content/pages' }),
  schema: z.object({
    nom: z.string(),
    titre_court: z.string(),
    description_seo: z.string(),
    email: z.string().email(),
    linkedin: z.string().url(),
    github: z.string().url().optional(),
    cv: z.string(),
    image_partage: z.string(),
    pied_de_page: z.string().optional(),
  }),
});

const accueil = defineCollection({
  loader: glob({ pattern: '*/accueil.yml', base: './src/content/pages' }),
  schema: z.object({
    surtitre: z.string(),
    accroche: z.string(),
    presentation: z.string(),
    reperes: z.array(z.object({ label: z.string(), valeur: z.string() })).default([]),
    bouton_projets: z.string(),
    bouton_cv: z.string(),
    bouton_linkedin: z.string(),
    titre_projets: z.string(),
    intro_projets: z.string().optional(),
    titre_competences: z.string(),
    intro_competences: z.string().optional(),
  }),
});

const competences = defineCollection({
  loader: glob({ pattern: '*/competences.yml', base: './src/content/pages' }),
  schema: z.object({
    titre: z.string(),
    intro: z.string(),
    domaines: z.array(
      z.object({
        nom: z.string(),
        description: z.string().optional(),
        competences: z.array(
          z.object({
            nom: z.string(),
            detail: z.string().optional(),
            // Noms de technologies (tels qu'écrits dans les projets) qui prouvent cette compétence
            technologies: z.array(z.string()).default([]),
          }),
        ),
      }),
    ),
  }),
});

const parcours = defineCollection({
  loader: glob({ pattern: '*/parcours.yml', base: './src/content/pages' }),
  schema: z.object({
    titre: z.string(),
    intro: z.string(),
    etapes: z.array(
      z.object({
        type: z.enum(['formation', 'experience', 'objectif']),
        titre: z.string(),
        organisation: z.string(),
        lieu: z.string().optional(),
        periode: z.string(),
        description: z.string().optional(),
        points: z.array(z.string()).default([]),
      }),
    ),
  }),
});

const contact = defineCollection({
  loader: glob({ pattern: '*/contact.yml', base: './src/content/pages' }),
  schema: z.object({
    titre: z.string(),
    intro: z.string(),
    disponibilite: z.string().optional(),
  }),
});

export const collections = { projets, site, accueil, competences, parcours, contact };
