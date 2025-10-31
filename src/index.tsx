import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { Bindings } from './types'
import { AnalysisEngine } from './analysisEngine'

const app = new Hono<{ Bindings: Bindings }>()

// Enable CORS for API routes
app.use('/api/*', cors())

// API Routes
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', message: 'Project Samarth API is running' })
})

// Query endpoint - Main Q&A functionality
app.post('/api/query', async (c) => {
  try {
    const { question } = await c.req.json()

    if (!question || typeof question !== 'string') {
      return c.json({ error: 'Question is required' }, 400)
    }

    const engine = new AnalysisEngine(c.env.DB)
    const result = await engine.analyze(question)

    return c.json(result)
  } catch (error: any) {
    console.error('Query error:', error)
    return c.json({ 
      error: 'Failed to process query', 
      message: error.message 
    }, 500)
  }
})

// Get available states
app.get('/api/states', async (c) => {
  try {
    const result = await c.env.DB.prepare(`
      SELECT id, state_name, state_code 
      FROM states 
      ORDER BY state_name
    `).all()

    return c.json(result.results)
  } catch (error: any) {
    return c.json({ error: error.message }, 500)
  }
})

// Get available crops
app.get('/api/crops', async (c) => {
  try {
    const result = await c.env.DB.prepare(`
      SELECT id, crop_name, crop_category, crop_season 
      FROM crops 
      ORDER BY crop_name
    `).all()

    return c.json(result.results)
  } catch (error: any) {
    return c.json({ error: error.message }, 500)
  }
})

// Get query history
app.get('/api/history', async (c) => {
  try {
    const result = await c.env.DB.prepare(`
      SELECT id, user_query, response_summary, execution_time_ms, created_at
      FROM query_history 
      ORDER BY created_at DESC
      LIMIT 20
    `).all()

    return c.json(result.results)
  } catch (error: any) {
    return c.json({ error: error.message }, 500)
  }
})

// Get data sources
app.get('/api/sources', async (c) => {
  try {
    const result = await c.env.DB.prepare(`
      SELECT * FROM data_sources 
      ORDER BY dataset_name
    `).all()

    return c.json(result.results)
  } catch (error: any) {
    return c.json({ error: error.message }, 500)
  }
})

// Statistics endpoint
app.get('/api/stats', async (c) => {
  try {
    const statesCount = await c.env.DB.prepare('SELECT COUNT(*) as count FROM states').first()
    const cropsCount = await c.env.DB.prepare('SELECT COUNT(*) as count FROM crops').first()
    const productionCount = await c.env.DB.prepare('SELECT COUNT(*) as count FROM agricultural_production').first()
    const climateCount = await c.env.DB.prepare('SELECT COUNT(*) as count FROM climate_data').first()

    return c.json({
      states: (statesCount as any)?.count || 0,
      crops: (cropsCount as any)?.count || 0,
      production_records: (productionCount as any)?.count || 0,
      climate_records: (climateCount as any)?.count || 0
    })
  } catch (error: any) {
    return c.json({ error: error.message }, 500)
  }
})

// Main page
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Project Samarth - Intelligent Q&A System</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/marked@11.1.0/marked.min.js"></script>
    </head>
    <body class="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
        <!-- Header -->
        <div class="bg-white shadow-md">
            <div class="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <i class="fas fa-brain text-indigo-600 text-3xl"></i>
                        <div>
                            <h1 class="text-2xl font-bold text-gray-900">Project Samarth</h1>
                            <p class="text-sm text-gray-600">Intelligent Q&A System for India's Agriculture & Climate Data</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-4">
                        <button onclick="showStats()" class="text-gray-600 hover:text-indigo-600">
                            <i class="fas fa-chart-bar text-xl"></i>
                        </button>
                        <button onclick="showSources()" class="text-gray-600 hover:text-indigo-600">
                            <i class="fas fa-database text-xl"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <!-- Example Queries -->
            <div class="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 class="text-lg font-semibold text-gray-800 mb-3">
                    <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>Try These Questions:
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <button onclick="askQuestion(this.textContent)" class="text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition">
                        <i class="fas fa-cloud-rain text-blue-600 mr-2"></i>
                        Compare average annual rainfall in Tamil Nadu and Kerala for the last 5 years
                    </button>
                    <button onclick="askQuestion(this.textContent)" class="text-left p-3 bg-green-50 hover:bg-green-100 rounded-lg transition">
                        <i class="fas fa-chart-line text-green-600 mr-2"></i>
                        Which district in Maharashtra has the highest sugarcane yield in 2023?
                    </button>
                    <button onclick="askQuestion(this.textContent)" class="text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition">
                        <i class="fas fa-seedling text-purple-600 mr-2"></i>
                        Analyze the impact of rainfall on rice production in Odisha over the last decade
                    </button>
                    <button onclick="askQuestion(this.textContent)" class="text-left p-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition">
                        <i class="fas fa-balance-scale text-orange-600 mr-2"></i>
                        Compare rice production between Tamil Nadu and Kerala from 2019 to 2024
                    </button>
                </div>
            </div>

            <!-- Chat Interface -->
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <div class="bg-indigo-600 text-white px-6 py-4">
                    <h2 class="text-xl font-semibold">
                        <i class="fas fa-comments mr-2"></i>Ask Your Question
                    </h2>
                </div>

                <!-- Messages Container -->
                <div id="messages" class="p-6 space-y-4 max-h-96 overflow-y-auto bg-gray-50">
                    <div class="text-center text-gray-500 py-8">
                        <i class="fas fa-arrow-up text-4xl mb-2"></i>
                        <p>Ask a question about India's agriculture and climate data</p>
                    </div>
                </div>

                <!-- Input Area -->
                <div class="border-t p-4 bg-white">
                    <form id="queryForm" class="flex space-x-2">
                        <input 
                            type="text" 
                            id="questionInput" 
                            placeholder="Type your question here..."
                            class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            required
                        />
                        <button 
                            type="submit" 
                            class="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center space-x-2"
                        >
                            <i class="fas fa-paper-plane"></i>
                            <span>Ask</span>
                        </button>
                    </form>
                </div>
            </div>

            <!-- Results Container -->
            <div id="results" class="mt-6 hidden">
                <!-- Charts will be rendered here -->
            </div>
        </div>

        <!-- Statistics Modal -->
        <div id="statsModal" class="fixed inset-0 bg-black bg-opacity-50 hidden items-center justify-center z-50">
            <div class="bg-white rounded-lg p-8 max-w-2xl w-full mx-4">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-chart-bar text-indigo-600 mr-2"></i>Database Statistics
                    </h2>
                    <button onclick="closeModal('statsModal')" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-2xl"></i>
                    </button>
                </div>
                <div id="statsContent" class="grid grid-cols-2 gap-4">
                    <!-- Stats will be loaded here -->
                </div>
            </div>
        </div>

        <!-- Sources Modal -->
        <div id="sourcesModal" class="fixed inset-0 bg-black bg-opacity-50 hidden items-center justify-center z-50">
            <div class="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-database text-indigo-600 mr-2"></i>Data Sources
                    </h2>
                    <button onclick="closeModal('sourcesModal')" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-2xl"></i>
                    </button>
                </div>
                <div id="sourcesContent">
                    <!-- Sources will be loaded here -->
                </div>
            </div>
        </div>

        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

export default app
