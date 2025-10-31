// Project Samarth - Frontend JavaScript

let currentCharts = [];

// Initialize marked for markdown parsing
if (typeof marked !== 'undefined') {
  marked.setOptions({
    breaks: true,
    gfm: true
  });
}

// Handle form submission
document.getElementById('queryForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const input = document.getElementById('questionInput');
  const question = input.value.trim();
  
  if (!question) return;
  
  // Clear input
  input.value = '';
  
  // Add user message
  addMessage(question, 'user');
  
  // Show loading
  const loadingId = addMessage('Analyzing your question...', 'assistant', true);
  
  try {
    const response = await fetch('/api/query', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ question })
    });
    
    if (!response.ok) {
      throw new Error('Failed to process query');
    }
    
    const result = await response.json();
    
    // Remove loading message
    removeMessage(loadingId);
    
    // Add assistant response
    addMessage(result.answer, 'assistant');
    
    // Render charts if available
    if (result.charts && result.charts.length > 0) {
      renderCharts(result.charts);
    }
    
    // Show execution time
    if (result.execution_time_ms) {
      addMessage(`⏱️ Query executed in ${result.execution_time_ms}ms`, 'system');
    }
    
  } catch (error) {
    console.error('Error:', error);
    removeMessage(loadingId);
    addMessage('❌ Sorry, I encountered an error processing your question. Please try again.', 'assistant');
  }
});

// Add message to chat
function addMessage(text, type, isLoading = false) {
  const messagesDiv = document.getElementById('messages');
  
  // Remove welcome message if present
  const welcomeMsg = messagesDiv.querySelector('.text-center');
  if (welcomeMsg) {
    welcomeMsg.remove();
  }
  
  const messageId = `msg-${Date.now()}`;
  const messageDiv = document.createElement('div');
  messageDiv.id = messageId;
  messageDiv.className = `flex ${type === 'user' ? 'justify-end' : 'justify-start'}`;
  
  let bgColor, textColor, icon;
  
  if (type === 'user') {
    bgColor = 'bg-indigo-600';
    textColor = 'text-white';
    icon = '<i class="fas fa-user mr-2"></i>';
  } else if (type === 'system') {
    bgColor = 'bg-gray-200';
    textColor = 'text-gray-700';
    icon = '<i class="fas fa-info-circle mr-2"></i>';
  } else {
    bgColor = 'bg-white border border-gray-200';
    textColor = 'text-gray-800';
    icon = '<i class="fas fa-robot mr-2"></i>';
  }
  
  const loadingIndicator = isLoading ? '<span class="loading-dots ml-2"></span>' : '';
  
  // Parse markdown for assistant messages
  let content = text;
  if (type === 'assistant' && !isLoading && typeof marked !== 'undefined') {
    content = marked.parse(text);
  } else {
    content = text.replace(/\n/g, '<br>');
  }
  
  messageDiv.innerHTML = `
    <div class="${bgColor} ${textColor} rounded-lg px-4 py-3 max-w-3xl shadow-sm">
      <div class="flex items-start">
        ${icon}
        <div class="flex-1 prose prose-sm max-w-none">
          ${content}
          ${loadingIndicator}
        </div>
      </div>
    </div>
  `;
  
  messagesDiv.appendChild(messageDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
  
  return messageId;
}

// Remove message
function removeMessage(messageId) {
  const message = document.getElementById(messageId);
  if (message) {
    message.remove();
  }
}

// Ask a question from example buttons
function askQuestion(question) {
  const input = document.getElementById('questionInput');
  input.value = question;
  document.getElementById('queryForm').dispatchEvent(new Event('submit'));
}

// Render charts
function renderCharts(charts) {
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = '';
  resultsDiv.classList.remove('hidden');
  
  // Destroy previous charts
  currentCharts.forEach(chart => chart.destroy());
  currentCharts = [];
  
  charts.forEach((chartData, index) => {
    const chartContainer = document.createElement('div');
    chartContainer.className = 'bg-white rounded-lg shadow-md p-6 mb-4';
    
    const canvas = document.createElement('canvas');
    canvas.id = `chart-${index}`;
    canvas.style.maxHeight = '400px';
    
    const title = document.createElement('h3');
    title.className = 'text-lg font-semibold text-gray-800 mb-4';
    title.textContent = chartData.title;
    
    chartContainer.appendChild(title);
    chartContainer.appendChild(canvas);
    resultsDiv.appendChild(chartContainer);
    
    const ctx = canvas.getContext('2d');
    const chart = new Chart(ctx, {
      type: chartData.type,
      data: {
        labels: chartData.labels,
        datasets: chartData.datasets.map((dataset, i) => ({
          ...dataset,
          borderWidth: 2,
          tension: 0.4,
          fill: false
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            position: 'top'
          },
          tooltip: {
            mode: 'index',
            intersect: false
          }
        },
        scales: chartData.type !== 'pie' ? {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return value.toLocaleString();
              }
            }
          }
        } : {}
      }
    });
    
    currentCharts.push(chart);
  });
}

// Show statistics modal
async function showStats() {
  const modal = document.getElementById('statsModal');
  const content = document.getElementById('statsContent');
  
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  
  content.innerHTML = '<div class="col-span-2 text-center py-4"><i class="fas fa-spinner fa-spin text-2xl text-indigo-600"></i></div>';
  
  try {
    const response = await fetch('/api/stats');
    const stats = await response.json();
    
    content.innerHTML = `
      <div class="bg-blue-50 rounded-lg p-6 text-center">
        <i class="fas fa-map-marked-alt text-blue-600 text-3xl mb-2"></i>
        <div class="text-3xl font-bold text-blue-900">${stats.states}</div>
        <div class="text-sm text-blue-700">States</div>
      </div>
      <div class="bg-green-50 rounded-lg p-6 text-center">
        <i class="fas fa-seedling text-green-600 text-3xl mb-2"></i>
        <div class="text-3xl font-bold text-green-900">${stats.crops}</div>
        <div class="text-sm text-green-700">Crops</div>
      </div>
      <div class="bg-purple-50 rounded-lg p-6 text-center">
        <i class="fas fa-chart-bar text-purple-600 text-3xl mb-2"></i>
        <div class="text-3xl font-bold text-purple-900">${stats.production_records.toLocaleString()}</div>
        <div class="text-sm text-purple-700">Production Records</div>
      </div>
      <div class="bg-orange-50 rounded-lg p-6 text-center">
        <i class="fas fa-cloud-rain text-orange-600 text-3xl mb-2"></i>
        <div class="text-3xl font-bold text-orange-900">${stats.climate_records.toLocaleString()}</div>
        <div class="text-sm text-orange-700">Climate Records</div>
      </div>
    `;
  } catch (error) {
    content.innerHTML = '<div class="col-span-2 text-center text-red-600">Failed to load statistics</div>';
  }
}

// Show sources modal
async function showSources() {
  const modal = document.getElementById('sourcesModal');
  const content = document.getElementById('sourcesContent');
  
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  
  content.innerHTML = '<div class="text-center py-4"><i class="fas fa-spinner fa-spin text-2xl text-indigo-600"></i></div>';
  
  try {
    const response = await fetch('/api/sources');
    const sources = await response.json();
    
    content.innerHTML = sources.map(source => `
      <div class="bg-gray-50 rounded-lg p-6 mb-4">
        <h3 class="text-lg font-semibold text-gray-800 mb-2">
          <i class="fas fa-file-alt text-indigo-600 mr-2"></i>${source.dataset_name}
        </h3>
        <div class="space-y-2 text-sm">
          <div><strong>Dataset ID:</strong> <code class="bg-gray-200 px-2 py-1 rounded">${source.dataset_id}</code></div>
          <div><strong>Source:</strong> ${source.source}</div>
          <div><strong>URL:</strong> <a href="${source.source_url}" target="_blank" class="text-indigo-600 hover:underline">${source.source_url}</a></div>
          <div><strong>Last Updated:</strong> ${source.last_updated || 'N/A'}</div>
          <div><strong>Description:</strong> ${source.description || 'N/A'}</div>
        </div>
      </div>
    `).join('');
  } catch (error) {
    content.innerHTML = '<div class="text-center text-red-600">Failed to load data sources</div>';
  }
}

// Close modal
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// Close modal when clicking outside
document.getElementById('statsModal').addEventListener('click', (e) => {
  if (e.target.id === 'statsModal') {
    closeModal('statsModal');
  }
});

document.getElementById('sourcesModal').addEventListener('click', (e) => {
  if (e.target.id === 'sourcesModal') {
    closeModal('sourcesModal');
  }
});

// Add loading dots animation
const style = document.createElement('style');
style.textContent = `
  .loading-dots::after {
    content: '...';
    animation: dots 1.5s steps(4, end) infinite;
  }
  
  @keyframes dots {
    0%, 20% { content: '.'; }
    40% { content: '..'; }
    60%, 100% { content: '...'; }
  }
  
  .prose h2 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-top: 1rem;
    margin-bottom: 0.5rem;
    color: #1f2937;
  }
  
  .prose h3 {
    font-size: 1.1rem;
    font-weight: 600;
    margin-top: 0.75rem;
    margin-bottom: 0.5rem;
    color: #374151;
  }
  
  .prose p {
    margin-bottom: 0.5rem;
  }
  
  .prose ul {
    list-style-type: disc;
    margin-left: 1.5rem;
    margin-bottom: 0.5rem;
  }
  
  .prose li {
    margin-bottom: 0.25rem;
  }
  
  .prose strong {
    font-weight: 600;
    color: #1f2937;
  }
  
  .prose code {
    background-color: #f3f4f6;
    padding: 0.125rem 0.25rem;
    border-radius: 0.25rem;
    font-size: 0.875rem;
  }
`;
document.head.appendChild(style);
