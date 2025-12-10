import { connectToDatabase } from '../lib/mongodb'

export default async function Home() {
  let dbStatus = 'Checking...'
  let isMock = false
  let dbName = 'Unknown'
  
  try {
    const connection = await connectToDatabase()
    isMock = 'isMock' in connection ? connection.isMock : false
    dbStatus = isMock ? 'Mock connection (build mode) ⚠️' : 'Connected ✅'
    dbName = connection.db?.databaseName || 'Unknown'
  } catch (error) {
    console.error('Database connection error:', error)
    dbStatus = 'Connection failed ❌'
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-6">
          Next.js + Tailwind + MongoDB Template
        </h1>
        
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-lg shadow-md ${isMock ? 'bg-yellow-100 text-yellow-800' : dbStatus.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              <h2 className="text-2xl font-semibold mb-2">Database Status</h2>
              <p className="text-lg">{dbStatus}</p>
              <p className="text-sm mt-2">Database: {dbName}</p>
              {isMock && (
                <p className="text-sm mt-2 italic">
                  Set MONGODB_URI in .env.local for real connection
                </p>
              )}
            </div>
            
            <div className="bg-blue-100 text-blue-800 p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-2">API Status</h2>
              <p className="text-lg">Running ✅</p>
              <div className="mt-4 space-y-2">
                <a 
                  href="/api/health" 
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  target="_blank"
                >
                  Test Health Endpoint
                </a>
              </div>
            </div>
          </div>
          
          {/* Features */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold mb-6 text-center">✨ Complete Template Features</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="text-green-500 text-2xl mb-3">⚡</div>
                <h3 className="text-xl font-semibold mb-2">Next.js 14</h3>
                <p className="text-gray-600">Latest App Router, Server Components, and optimized performance</p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="text-green-500 text-2xl mb-3">🎨</div>
                <h3 className="text-xl font-semibold mb-2">Tailwind CSS</h3>
                <p className="text-gray-600">Utility-first CSS framework with dark mode support</p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="text-green-500 text-2xl mb-3">🗄️</div>
                <h3 className="text-xl font-semibold mb-2">MongoDB</h3>
                <p className="text-gray-600">Full integration with Mongoose ODM and connection pooling</p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="text-green-500 text-2xl mb-3">🔄</div>
                <h3 className="text-xl font-semibold mb-2">CI/CD Pipeline</h3>
                <p className="text-gray-600">GitHub Actions with Vercel preview deployments</p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="text-green-500 text-2xl mb-3">🐳</div>
                <h3 className="text-xl font-semibold mb-2">Docker Ready</h3>
                <p className="text-gray-600">Full Docker setup with MongoDB and Mongo Express</p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="text-green-500 text-2xl mb-3">🧪</div>
                <h3 className="text-xl font-semibold mb-2">Testing Suite</h3>
                <p className="text-gray-600">Jest + Testing Library with full test coverage</p>
              </div>
            </div>
          </div>
          
          {/* Quick Start */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold mb-4">🚀 Quick Start Commands</h3>
            <div className="bg-gray-800 text-gray-100 p-4 rounded font-mono text-sm overflow-x-auto">
              <div className="mb-2">
                <span className="text-green-400">$</span> npm install
              </div>
              <div className="mb-2">
                <span className="text-green-400">$</span> cp .env.example .env.local
              </div>
              <div className="mb-2">
                <span className="text-green-400">$</span> npm run dev
              </div>
              <div>
                <span className="text-green-400">$</span> npm run docker:dev  <span className="text-gray-400"># for Docker</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// export default function Home() {
//   return (
//     <div className="container mx-auto px-4 py-16 text-center">
//       <h1 className="text-4xl font-bold mb-6">
//         Next.js + Tailwind + MongoDB Template
//       </h1>
//       <p className="text-xl text-gray-600 mb-8">
//         A production-ready template for your next project
//       </p>
      
//       <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
//         <h2 className="text-2xl font-semibold mb-4">✨ Features</h2>
//         <ul className="space-y-3 text-left">
//           <li className="flex items-center">
//             <span className="text-green-500 mr-2">✓</span>
//             Next.js 14 with App Router
//           </li>
//           <li className="flex items-center">
//             <span className="text-green-500 mr-2">✓</span>
//             TypeScript & Tailwind CSS
//           </li>
//           <li className="flex items-center">
//             <span className="text-green-500 mr-2">✓</span>
//             MongoDB Integration
//           </li>
//           <li className="flex items-center">
//             <span className="text-green-500 mr-2">✓</span>
//             GitHub Actions CI/CD
//           </li>
//           <li className="flex items-center">
//             <span className="text-green-500 mr-2">✓</span>
//             Docker Support
//           </li>
//         </ul>
        
//         <div className="mt-8">
//           <a 
//             href="/api/health" 
//             className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
//           >
//             Test API Health
//           </a>
//         </div>
//       </div>
//     </div>
//   )
// }
