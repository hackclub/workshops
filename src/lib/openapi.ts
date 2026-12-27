import { API_VERSION } from './api'

const json = (schema: string, description = 'Successful response') => ({
  description,
  content: {
    'application/json': { schema: { $ref: `#/components/schemas/${schema}` } }
  }
})

const notFound = {
  description:
    'No generated record matches this slug; the static host may return its own 404 response.'
}

const listParameters = (name: string) => [
  {
    name: 'slug',
    in: 'path',
    required: true,
    description: `${name} slug, without its .json suffix.`,
    schema: { type: 'string' }
  }
]

/** The six addresses of ApiMaterials, except the slides, which say more. */
const materials = Object.fromEntries(
  Object.entries({
    slidesSource: 'The same slides where they can be copied and edited.',
    slidesPdf: 'The slides as a PDF.',
    notes: 'Speaker notes or a sheet to hand out.',
    poster: 'A poster to hang up before the workshop.',
    video: 'A walkthrough video.'
  }).map(([name, description]) => [
    name,
    { type: ['string', 'null'], format: 'uri-reference', description }
  ])
)

export function openApiDocument(site?: URL) {
  const server = site ? new URL('.', site).href : '/'
  return {
    openapi: '3.1.0',
    info: {
      title: 'Hack Club Workshops API',
      version: API_VERSION,
      description:
        'A public, read-only JSON API for guides, YSWS programs, topics and site statistics. Responses are generated at deploy time and are available without authentication.'
    },
    servers: [{ url: server }],
    tags: [
      {
        name: 'Discovery',
        description: 'API entry point and complete catalog.'
      },
      {
        name: 'Guides',
        description: 'Guide metadata and individual guide records.'
      },
      {
        name: 'Programs',
        description: 'YSWS program metadata and individual program records.'
      },
      {
        name: 'Topics',
        description: 'Guide topic metadata and individual topic records.'
      },
      {
        name: 'Search',
        description: 'Compact search data and catalog counts.'
      },
      {
        name: 'Compatibility',
        description: 'Unversioned feeds retained for existing consumers.'
      }
    ],
    paths: {
      '/api/v1/index.json': {
        get: {
          operationId: 'getApiIndex',
          tags: ['Discovery'],
          summary: 'Discover API endpoints',
          responses: { '200': json('ApiIndex') }
        }
      },
      '/api/v1/catalog.json': {
        get: {
          operationId: 'getCatalog',
          tags: ['Discovery'],
          summary: 'Get the complete catalog',
          description:
            'One response containing every guide, program, topic and aggregate count.',
          responses: { '200': json('Catalog') }
        }
      },
      '/api/v1/guides.json': {
        get: {
          operationId: 'listGuides',
          tags: ['Guides'],
          summary: 'List all guides',
          responses: { '200': json('GuideList') }
        }
      },
      '/api/v1/guides/{slug}.json': {
        get: {
          operationId: 'getGuide',
          tags: ['Guides'],
          summary: 'Get one guide',
          parameters: listParameters('Guide'),
          responses: { '200': json('Guide'), '404': notFound }
        }
      },
      '/api/v1/programs.json': {
        get: {
          operationId: 'listPrograms',
          tags: ['Programs'],
          summary: 'List all YSWS programs',
          responses: { '200': json('ProgramList') }
        }
      },
      '/api/v1/programs/{slug}.json': {
        get: {
          operationId: 'getProgram',
          tags: ['Programs'],
          summary: 'Get one YSWS program',
          parameters: listParameters('Program'),
          responses: { '200': json('Program'), '404': notFound }
        }
      },
      '/api/v1/programs/status/{status}.json': {
        get: {
          operationId: 'listProgramsByStatus',
          tags: ['Programs'],
          summary: 'List programs by status',
          parameters: [
            {
              name: 'status',
              in: 'path',
              required: true,
              description: 'running, upcoming or ended.',
              schema: { type: 'string', enum: ['running', 'upcoming', 'ended'] }
            }
          ],
          responses: { '200': json('ProgramList'), '404': notFound }
        }
      },
      '/api/v1/guides/by-program/{slug}.json': {
        get: {
          operationId: 'listGuidesByProgram',
          tags: ['Guides'],
          summary: 'List full guide records for one program',
          parameters: listParameters('Program'),
          responses: { '200': json('GuideList'), '404': notFound }
        }
      },
      '/api/v1/guides/by-topic/{slug}.json': {
        get: {
          operationId: 'listGuidesByTopic',
          tags: ['Guides'],
          summary: 'List full guide records for one topic',
          parameters: listParameters('Topic'),
          responses: { '200': json('GuideList'), '404': notFound }
        }
      },
      '/api/v1/topics.json': {
        get: {
          operationId: 'listTopics',
          tags: ['Topics'],
          summary: 'List all topics',
          responses: { '200': json('TopicList') }
        }
      },
      '/api/v1/topics/{slug}.json': {
        get: {
          operationId: 'getTopic',
          tags: ['Topics'],
          summary: 'Get one topic',
          parameters: listParameters('Topic'),
          responses: { '200': json('Topic'), '404': notFound }
        }
      },
      '/api/v1/search-index.json': {
        get: {
          operationId: 'getSearchIndex',
          tags: ['Search'],
          summary: 'Get compact guide data for client-side search',
          responses: { '200': json('SearchIndex') }
        }
      },
      '/api/v1/stats.json': {
        get: {
          operationId: 'getStats',
          tags: ['Search'],
          summary: 'Get catalog counts and breakdowns',
          responses: { '200': json('Stats') }
        }
      },
      '/api/guides.json': {
        get: {
          operationId: 'listGuidesLegacy',
          tags: ['Compatibility'],
          summary: 'Legacy guide feed',
          description:
            'Unversioned compatibility feed. New integrations should use the versioned endpoint.',
          responses: { '200': json('LegacyGuideList') }
        }
      },
      '/api/programs.json': {
        get: {
          operationId: 'listProgramsLegacy',
          tags: ['Compatibility'],
          summary: 'Legacy program feed',
          description:
            'Unversioned compatibility feed. New integrations should use the versioned endpoint.',
          responses: { '200': json('LegacyProgramList') }
        }
      },
      '/api/topics.json': {
        get: {
          operationId: 'listTopicsLegacy',
          tags: ['Compatibility'],
          summary: 'Legacy topic feed',
          description:
            'Unversioned compatibility feed. New integrations should use the versioned endpoint.',
          responses: { '200': json('LegacyTopicList') }
        }
      }
    },
    components: {
      schemas: {
        Error: {
          type: 'object',
          required: ['error'],
          properties: { error: { type: 'string' } }
        },
        ApiIndex: {
          type: 'object',
          required: [
            'apiVersion',
            'description',
            'openapi',
            'endpoints',
            'legacy'
          ],
          properties: {
            apiVersion: { type: 'string', example: API_VERSION },
            description: { type: 'string' },
            openapi: { type: 'string', format: 'uri' },
            endpoints: {
              type: 'object',
              additionalProperties: { type: 'string' }
            },
            legacy: {
              type: 'object',
              additionalProperties: { type: 'string', format: 'uri-reference' }
            }
          }
        },
        Author: {
          type: 'object',
          required: ['name'],
          properties: {
            name: { type: 'string' },
            github: { type: 'string', description: 'GitHub username.' }
          }
        },
        Credit: {
          type: 'object',
          required: ['name', 'for'],
          properties: {
            name: { type: 'string' },
            for: {
              type: 'string',
              description: 'Contribution being credited.'
            },
            url: { type: 'string', format: 'uri' }
          }
        },
        ProgramSummary: {
          type: 'object',
          required: [
            'slug',
            'name',
            'status',
            'url',
            'site',
            'icon',
            'logo',
            'art',
            'color'
          ],
          properties: {
            slug: { type: 'string' },
            name: { type: 'string' },
            status: { type: 'string', enum: ['running', 'upcoming', 'ended'] },
            url: { type: 'string', format: 'uri-reference' },
            site: { type: ['string', 'null'], format: 'uri' },
            icon: { type: ['string', 'null'], format: 'uri-reference' },
            logo: { type: ['string', 'null'], format: 'uri-reference' },
            art: {
              type: ['string', 'null'],
              description: 'Program artwork credit or attribution.'
            },
            color: { type: 'string' }
          }
        },
        Guide: {
          type: 'object',
          required: [
            'slug',
            'title',
            'description',
            'type',
            'url',
            'external',
            'authors',
            'credits',
            'topics',
            'languages',
            'tags',
            'difficulty',
            'time',
            'minutes',
            'ysws',
            'program',
            'source',
            'license',
            'lastChecked',
            'unverified',
            'outdated',
            'thumbnail',
            'cover',
            'slides',
            'slidesSource',
            'slidesPdf',
            'notes',
            'poster',
            'video',
            'parts',
            'translations',
            'buildNext',
            'finish'
          ],
          properties: {
            slug: { type: 'string', example: 'guides/weather-grapher' },
            title: { type: 'string' },
            description: { type: 'string' },
            type: {
              type: 'string',
              enum: ['guide', 'jam', 'batch', 'workshop', 'link']
            },
            url: { type: 'string', format: 'uri-reference' },
            external: { type: ['string', 'null'], format: 'uri' },
            authors: {
              type: 'array',
              items: { $ref: '#/components/schemas/Author' }
            },
            credits: {
              type: 'array',
              items: { $ref: '#/components/schemas/Credit' }
            },
            topics: { type: 'array', items: { type: 'string' } },
            languages: { type: 'array', items: { type: 'string' } },
            tags: { type: 'array', items: { type: 'string' } },
            difficulty: {
              type: ['string', 'null'],
              enum: ['beginner', 'intermediate', 'advanced', null]
            },
            time: {
              type: ['string', 'null'],
              description: 'Original duration text.'
            },
            minutes: {
              type: ['number', 'null'],
              description: 'Parsed estimate, or null when unavailable.'
            },
            ysws: {
              type: ['string', 'null'],
              description: 'Associated program slug.'
            },
            program: {
              oneOf: [
                { $ref: '#/components/schemas/ProgramSummary' },
                { type: 'null' }
              ]
            },
            source: { type: ['string', 'null'], format: 'uri' },
            license: { type: ['string', 'null'] },
            lastChecked: { type: ['string', 'null'], format: 'date' },
            unverified: {
              type: 'boolean',
              description: 'True when the guide has no last_checked date.'
            },
            outdated: {
              type: 'boolean',
              description:
                'True when a known check date is more than one year old.'
            },
            thumbnail: { type: ['string', 'null'], format: 'uri-reference' },
            cover: { type: 'string', format: 'uri-reference' },
            slides: {
              type: ['string', 'null'],
              format: 'uri',
              description:
                'A slide deck link. Google Slides, Figma, Canva, Pitch, Slides.com, OneDrive embed links and PowerPoint files at a web address play in the page; other links show as an "Open the slides" link.'
            },
            ...materials,
            parts: {
              type: 'array',
              description:
                'For a workshop in parts: the materials of each part.',
              items: {
                type: 'object',
                required: ['part', 'slides', ...Object.keys(materials)],
                properties: {
                  part: { type: 'integer', minimum: 1 },
                  slides: { type: ['string', 'null'], format: 'uri' },
                  ...materials
                }
              }
            },
            translations: {
              type: 'array',
              description: 'The same guide in other languages.',
              items: {
                type: 'object',
                required: ['locale', 'url'],
                properties: {
                  locale: { type: 'string', example: 'pt-br' },
                  url: { type: 'string', format: 'uri-reference' }
                }
              }
            },
            buildNext: {
              type: 'array',
              items: { type: 'string' },
              description: 'Guide IDs to build next.'
            },
            finish: {
              type: 'boolean',
              description: 'Whether the page presents a finished-build prompt.'
            }
          }
        },
        Program: {
          type: 'object',
          required: [
            'slug',
            'name',
            'description',
            'status',
            'url',
            'site',
            'icon',
            'logo',
            'art',
            'color',
            'submit',
            'help',
            'guideCount',
            'guideSlugs'
          ],
          properties: {
            slug: { type: 'string' },
            name: { type: 'string' },
            description: { type: 'string' },
            status: { type: 'string', enum: ['running', 'upcoming', 'ended'] },
            url: { type: 'string', format: 'uri-reference' },
            site: { type: ['string', 'null'], format: 'uri' },
            icon: { type: ['string', 'null'], format: 'uri-reference' },
            logo: { type: ['string', 'null'], format: 'uri-reference' },
            art: {
              type: ['string', 'null'],
              description: 'Program artwork credit or attribution.'
            },
            color: { type: 'string' },
            submit: { type: ['string', 'null'], format: 'uri' },
            help: {
              oneOf: [
                {
                  type: 'object',
                  required: ['channel', 'url'],
                  properties: {
                    channel: { type: 'string' },
                    url: { type: 'string', format: 'uri' }
                  }
                },
                { type: 'null' }
              ]
            },
            guideCount: { type: 'integer', minimum: 0 },
            guideSlugs: { type: 'array', items: { type: 'string' } }
          }
        },
        Topic: {
          type: 'object',
          required: [
            'slug',
            'name',
            'description',
            'url',
            'guideCount',
            'guideSlugs'
          ],
          properties: {
            slug: { type: 'string' },
            name: { type: 'string' },
            description: { type: 'string' },
            url: { type: 'string', format: 'uri-reference' },
            guideCount: { type: 'integer', minimum: 0 },
            guideSlugs: { type: 'array', items: { type: 'string' } }
          }
        },
        Stats: {
          type: 'object',
          required: [
            'apiVersion',
            'generatedAt',
            'guideCount',
            'programCount',
            'topicCount',
            'linkCount',
            'unverifiedGuideCount',
            'outdatedGuideCount',
            'byType',
            'byDifficulty',
            'byProgramStatus'
          ],
          properties: {
            apiVersion: { type: 'string' },
            generatedAt: { type: 'string', format: 'date-time' },
            guideCount: { type: 'integer' },
            programCount: { type: 'integer' },
            topicCount: { type: 'integer' },
            linkCount: { type: 'integer' },
            unverifiedGuideCount: { type: 'integer' },
            outdatedGuideCount: { type: 'integer' },
            byType: {
              type: 'object',
              additionalProperties: { type: 'integer' }
            },
            byDifficulty: {
              type: 'object',
              additionalProperties: { type: 'integer' }
            },
            byProgramStatus: {
              type: 'object',
              additionalProperties: { type: 'integer' }
            }
          }
        },
        StatsBreakdown: {
          type: 'object',
          required: [
            'guideCount',
            'programCount',
            'topicCount',
            'linkCount',
            'unverifiedGuideCount',
            'outdatedGuideCount',
            'byType',
            'byDifficulty',
            'byProgramStatus'
          ],
          properties: {
            guideCount: { type: 'integer' },
            programCount: { type: 'integer' },
            topicCount: { type: 'integer' },
            linkCount: { type: 'integer' },
            unverifiedGuideCount: { type: 'integer' },
            outdatedGuideCount: { type: 'integer' },
            byType: {
              type: 'object',
              additionalProperties: { type: 'integer' }
            },
            byDifficulty: {
              type: 'object',
              additionalProperties: { type: 'integer' }
            },
            byProgramStatus: {
              type: 'object',
              additionalProperties: { type: 'integer' }
            }
          }
        },
        GuideList: {
          type: 'object',
          required: ['apiVersion', 'generatedAt', 'count', 'guides'],
          properties: {
            apiVersion: { type: 'string' },
            generatedAt: { type: 'string', format: 'date-time' },
            count: { type: 'integer' },
            guides: {
              type: 'array',
              items: { $ref: '#/components/schemas/Guide' }
            }
          }
        },
        ProgramList: {
          type: 'object',
          required: ['apiVersion', 'generatedAt', 'count', 'programs'],
          properties: {
            apiVersion: { type: 'string' },
            generatedAt: { type: 'string', format: 'date-time' },
            count: { type: 'integer' },
            programs: {
              type: 'array',
              items: { $ref: '#/components/schemas/Program' }
            }
          }
        },
        TopicList: {
          type: 'object',
          required: ['apiVersion', 'generatedAt', 'count', 'topics'],
          properties: {
            apiVersion: { type: 'string' },
            generatedAt: { type: 'string', format: 'date-time' },
            count: { type: 'integer' },
            topics: {
              type: 'array',
              items: { $ref: '#/components/schemas/Topic' }
            }
          }
        },
        SearchIndex: {
          type: 'object',
          required: ['apiVersion', 'generatedAt', 'count', 'guides'],
          properties: {
            apiVersion: { type: 'string' },
            generatedAt: { type: 'string', format: 'date-time' },
            count: { type: 'integer' },
            guides: {
              type: 'array',
              items: {
                type: 'object',
                required: [
                  'slug',
                  'title',
                  'description',
                  'url',
                  'external',
                  'topics',
                  'languages',
                  'tags',
                  'difficulty',
                  'time',
                  'minutes',
                  'ysws',
                  'program'
                ],
                properties: {
                  slug: { type: 'string' },
                  title: { type: 'string' },
                  description: { type: 'string' },
                  url: { type: 'string', format: 'uri-reference' },
                  external: { type: ['string', 'null'], format: 'uri' },
                  topics: { type: 'array', items: { type: 'string' } },
                  languages: { type: 'array', items: { type: 'string' } },
                  tags: { type: 'array', items: { type: 'string' } },
                  difficulty: { type: ['string', 'null'] },
                  time: { type: ['string', 'null'] },
                  minutes: { type: ['number', 'null'] },
                  ysws: { type: ['string', 'null'] },
                  program: {
                    oneOf: [
                      {
                        type: 'object',
                        required: ['slug', 'name'],
                        properties: {
                          slug: { type: 'string' },
                          name: { type: 'string' }
                        }
                      },
                      { type: 'null' }
                    ]
                  }
                }
              }
            }
          }
        },
        Catalog: {
          type: 'object',
          required: [
            'apiVersion',
            'generatedAt',
            'stats',
            'guides',
            'programs',
            'topics'
          ],
          properties: {
            apiVersion: { type: 'string' },
            generatedAt: { type: 'string', format: 'date-time' },
            stats: { $ref: '#/components/schemas/StatsBreakdown' },
            guides: {
              type: 'array',
              items: { $ref: '#/components/schemas/Guide' }
            },
            programs: {
              type: 'array',
              items: { $ref: '#/components/schemas/Program' }
            },
            topics: {
              type: 'array',
              items: { $ref: '#/components/schemas/Topic' }
            }
          }
        },
        LegacyGuideList: {
          type: 'object',
          required: ['count', 'guides'],
          properties: {
            count: { type: 'integer' },
            guides: {
              type: 'array',
              items: { type: 'object', additionalProperties: true }
            }
          }
        },
        LegacyProgramList: {
          type: 'object',
          required: ['count', 'programs'],
          properties: {
            count: { type: 'integer' },
            programs: {
              type: 'array',
              items: { type: 'object', additionalProperties: true }
            }
          }
        },
        LegacyTopicList: {
          type: 'object',
          required: ['count', 'topics'],
          properties: {
            count: { type: 'integer' },
            topics: {
              type: 'array',
              items: { type: 'object', additionalProperties: true }
            }
          }
        }
      }
    }
  }
}
