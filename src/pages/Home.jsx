import { useEffect, useState} from "react";
import { Link } from "react-router-dom";
import '../index.css'; // Tailwind css import

export default function Home() {

  const API_URL = 'https://www.themealdb.com/api/json/v1/1/categories.php'

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`)
        return res.json()
      })
      .then((data) => {
        if (!mounted) return
        setCategories(data.categories || [])
        setError(null)
      })
      .catch((err) => {
        if (!mounted) return
        setError(err.message)
      })
      .finally(() => mounted && setLoading(false))

    return () => {
      mounted = false
    }
  }, [])

  const filtered = categories.filter((c) =>
    c.strCategory.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold">Meal Categories</h1>
          <div className="flex items-center gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search categories..."
              className="px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500"
            />
            <button
              onClick={() => setQuery('')}
              className="px-3 py-2 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700"
            >
              Clear
            </button>
          </div>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="p-4 rounded-lg bg-white shadow animate-pulse h-56" />
            ))}
          </div>
        ) : error ? (
          <div className="p-6 bg-red-50 border border-red-200 text-red-700 rounded">
            Failed to load: {error}
          </div>
        ) : (
          <main>
            <p className="mb-4 text-sm text-gray-600">
              Showing {filtered.length} of {categories.length} categories
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((cat) => (
                <article key={cat.idCategory} className="bg-white rounded-2xl shadow p-4 flex flex-col">
                  <div className="relative rounded-xl overflow-hidden h-48 mb-4">
                    <img
                      src={cat.strCategoryThumb}
                      alt={cat.strCategory}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute left-3 bottom-3 bg-black bg-opacity-50 text-white rounded-md px-3 py-1 text-sm">
                      {cat.strCategory}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-4 flex-1">{cat.strCategoryDescription}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-gray-500">Category ID: {cat.idCategory}</span>
                    <div>
                      <Link 
                        to={`/detail/${cat.strCategory}`}
                      >
                        Explore meals →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </main>
        )}

        <footer className="mt-8 text-center text-sm text-gray-500">
          Data from TheMealDB API
        </footer>
      </div>
    </div>
  )

}




