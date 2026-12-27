const imageModules = import.meta.glob(
  '../assets/*/*.{png,jpg,jpeg,webp,gif}',
  { eager: true, import: 'default' }
)

const jsonModules = import.meta.glob('../assets/*/*.json', {
  eager: true,
  import: 'default',
})

const EMAIL_REGEX = /[\w.+-]+@[\w-]+\.[\w.-]+/g
const SENSITIVE_KEY_REGEX =
  /^(chatId|webhookId|instanceId|token|apiKey|secret|password|accessToken|refreshToken)$/i

/**
 * Recursively redacts tokens, chat IDs, credential IDs, and personal emails
 * before displaying or downloading n8n workflow JSON in the browser.
 */
export function sanitizeWorkflowJson(value, keyName = '') {
  if (value === null || value === undefined) return value

  if (typeof value === 'string') {
    if (SENSITIVE_KEY_REGEX.test(keyName)) {
      return `[REDACTED_${keyName.toUpperCase()}]`
    }
    return value.replace(EMAIL_REGEX, '[REDACTED_EMAIL]')
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeWorkflowJson(item))
  }

  if (typeof value === 'object') {
    const result = {}
    for (const [k, v] of Object.entries(value)) {
      if (k === 'credentials' && v && typeof v === 'object') {
        const sanitizedCreds = {}
        for (const [credType, credVal] of Object.entries(v)) {
          if (credVal && typeof credVal === 'object') {
            sanitizedCreds[credType] = {
              ...credVal,
              id: credVal.id ? '[REDACTED_CREDENTIAL_ID]' : credVal.id,
              name: credVal.name ? `${credVal.name} (Sanitized)` : credVal.name,
            }
          } else {
            sanitizedCreds[credType] = '[REDACTED]'
          }
        }
        result[k] = sanitizedCreds
      } else {
        result[k] = sanitizeWorkflowJson(v, k)
      }
    }
    return result
  }

  return value
}

function getFolderAndFile(path) {
  const parts = path.split('/')
  const filename = parts[parts.length - 1] || ''
  const folder = (parts[parts.length - 2] || '').toLowerCase()
  return { folder, filename }
}

function loadFolderAssets(folderAliases, captionsMap = {}) {
  const normalizedAliases = folderAliases.map((f) => f.toLowerCase())

  const images = Object.entries(imageModules)
    .filter(([path]) => {
      const { folder } = getFolderAndFile(path)
      return normalizedAliases.includes(folder)
    })
    .map(([path, src]) => {
      const { filename } = getFolderAndFile(path)
      return {
        src,
        filename,
        caption: captionsMap[filename.toLowerCase()] || filename,
      }
    })
    .sort((a, b) =>
      a.filename.localeCompare(b.filename, undefined, { numeric: true })
    )

  const jsonEntry = Object.entries(jsonModules).find(([path]) => {
    const { folder } = getFolderAndFile(path)
    return normalizedAliases.includes(folder)
  })

  let workflowJson = null
  let workflowFilename = null

  if (jsonEntry) {
    const [path, rawJson] = jsonEntry
    workflowFilename = getFolderAndFile(path).filename
    workflowJson = sanitizeWorkflowJson(rawJson)
  }

  return { images, workflowJson, workflowFilename }
}

const PRODUCT_REVIEW_CAPTIONS = {
  'p1.png': 'n8n workflow canvas: Form Trigger → Data Table → AI Agent → Gmail',
  'p2.png': 'Customer product review submission form',
  'p3.png': 'Captured review rows stored in n8n Data Table',
  'p4.png': 'AI Agent execution generating a personalized thank-you reply',
  'p5.png': 'Automated Gmail reply delivered to the customer',
}

const JOBTRON_CAPTIONS = {
  'j1.png': 'Jobtron n8n pipeline: Schedule → Apify → Dedupe → JS Filter → Gemini → Telegram',
  'j2.png': 'Structured KEEP / REVIEW job alert formatted in Telegram',
}

const SCHEDULER_CAPTIONS = {
  's1.png': 'Scheduler AI n8n workflow with Telegram Trigger & Google Calendar tools',
  's2.png': 'Natural-language appointment booking conversation in Telegram',
  's3.png': 'Availability check against Google Calendar events',
  's4.png': 'Handling unavailable slots with verified alternatives',
  's5.png': 'Appointment confirmation message and calendar event creation',
  's6.png': 'Rescheduling an existing appointment with confirmation',
  's7.png': 'Viewing and cancelling scheduled appointments',
}

const productReviewAssets = loadFolderAssets(
  ['product review', 'project review'],
  PRODUCT_REVIEW_CAPTIONS
)
const jobtronAssets = loadFolderAssets(['jobtron'], JOBTRON_CAPTIONS)
const schedulerAssets = loadFolderAssets(
  ['schedulerai', 'scdulerai'],
  SCHEDULER_CAPTIONS
)

export const AUTOMATION_FILTERS = ['All', 'n8n', 'AI Agents', 'Bots']

export const AUTOMATION_PROJECTS = [
  {
    id: 'product-review',
    title: 'Product Review Automation',
    badge: 'n8n / AI Workflow',
    accentColor: 'var(--accent-coral)',
    categories: ['n8n', 'AI Agents'],
    summary:
      'Automated customer feedback intake, structured storage, and AI-drafted thank-you email replies built in n8n.',
    pipeline: [
      'Form Submission Trigger',
      'Data Table Row Insert (product_review)',
      'AI Agent (Qwen Cloud + Simple Memory)',
      'Gmail Reply',
    ],
    highlights: [
      'Captures customer name, email, product rating (1–5), improvement category, and open-ended suggestions.',
      'Persists every submission into an n8n Data Table (product_review) for product analysis.',
      'Uses an AI Agent with Qwen Cloud Chat Model and Simple Memory to draft a concise, personalized thank-you email.',
      'Dispatches the automated response directly via Gmail.',
    ],
    tech: ['n8n', 'Form Trigger', 'Data Table', 'Qwen Cloud AI', 'Gmail'],
    ...productReviewAssets,
  },
  {
    id: 'jobtron',
    title: 'Jobtron — AI Job Screening Bot',
    badge: 'n8n / AI Workflow',
    accentColor: 'var(--accent-indigo)',
    categories: ['n8n', 'AI Agents', 'Bots'],
    summary:
      'Scheduled n8n job-discovery and screening pipeline that finds, filters, and scores entry-level software roles on LinkedIn.',
    pipeline: [
      '4-Hour Schedule Trigger',
      'Apify LinkedIn Scraper',
      'Deduplication (job_id)',
      'JS Pre-Filter & IF Routing',
      'Gemini AI Agent (KEEP / REJECT / REVIEW)',
      'Telegram Bot Alerts',
    ],
    highlights: [
      'Runs automatically every 4 hours via Apify LinkedIn Scraper across target Indian tech hubs and remote roles.',
      'Deduplicates listings by job_id and runs a custom JavaScript pre-filter to drop senior/over-experienced roles.',
      'Evaluates skill overlap, experience (0–1 yr / internships), and location fit using Google Gemini 2.5 Flash.',
      'Routes KEEP and REVIEW matches into clean, structured Telegram bot alerts.',
    ],
    tech: ['n8n', 'Apify', 'JavaScript', 'Gemini AI', 'Telegram Bot'],
    ...jobtronAssets,
  },
  {
    id: 'scheduler-ai',
    title: 'Scheduler AI',
    badge: 'n8n / AI Workflow',
    accentColor: 'var(--accent-teal)',
    categories: ['n8n', 'AI Agents', 'Bots'],
    summary:
      'Conversational Telegram scheduling assistant backed by n8n, conversational memory, and Google Calendar tools.',
    pipeline: [
      'Telegram Trigger',
      'AI Agent (Chat Model + Simple Memory)',
      'Google Calendar Tools (Get / Create / Update / Delete)',
      'Telegram Response',
    ],
    highlights: [
      'Supports natural-language booking, availability checks, rescheduling, and cancellations directly in Telegram.',
      'Maintains multi-turn context per chat session with Simple Memory (15-message window).',
      'Enforces 1-hour IST business slots (9 AM – 5 PM) and verifies Google Calendar availability before booking.',
      'Requires explicit user confirmation before modifying or deleting existing calendar events.',
    ],
    tech: ['n8n', 'Telegram Bot', 'DeepSeek AI', 'Simple Memory', 'Google Calendar'],
    ...schedulerAssets,
  },
]
