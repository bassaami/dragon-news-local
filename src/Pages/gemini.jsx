import React, { useEffect, useState } from 'react';
import { Bookmark, Share2, Eye, Star, ChevronLeft } from 'lucide-react';

/**
 * News2more - A sub-component to display the full details of a specific news item.
 */
const News2more = ({ news }) => {
  if (!news) return null;

  const { title, author, image_url, details, rating, total_view } = news;

  // Formatting date safely
  const formattedDate = author?.published_date 
    ? new Date(author.published_date).toLocaleDateString() 
    : "No date";

  return (
    <div className="card w-full max-w-4xl bg-base-100 border border-gray-200 rounded-lg shadow-sm overflow-hidden mb-6">
      {/* Header Section */}
      <div className="flex items-center justify-between p-4 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author?.img || 'https://via.placeholder.com/40'}
            alt={author?.name}
            className="w-10 h-10 rounded-full object-cover"
            onError={(e) => { e.target.src = "https://via.placeholder.com/40"; }}
          />
          <div>
            <h4 className="font-bold text-gray-800 text-sm leading-tight">{author?.name || "Unknown Author"}</h4>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <div className="flex gap-3 text-gray-500 cursor-pointer">
          <Bookmark size={20} className="hover:text-primary transition-colors" />
          <Share2 size={20} className="hover:text-primary transition-colors" />
        </div>
      </div>

      <div className="p-4">
        {/* Title */}
        <h2 className="card-title text-2xl font-bold text-gray-800 mb-4 leading-relaxed">
          {title}
        </h2>

        {/* Thumbnail Image */}
        <figure className="mb-6">
          <img
            src={image_url}
            alt="news content"
            className="w-full h-auto max-h-[500px] object-cover rounded-md"
            onError={(e) => { e.target.src = "https://via.placeholder.com/800x400?text=Image+Not+Found"; }}
          />
        </figure>

        {/* Full Details */}
        <div className="text-gray-700 text-base leading-loose mb-6 whitespace-pre-line">
          {details}
        </div>

        <hr className="border-gray-200 mb-4" />

        {/* Footer Section */}
        <div className="flex justify-between items-center">
          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex text-orange-400 gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={18} 
                  fill={i < Math.floor(rating?.number || 0) ? "currentColor" : "none"} 
                />
              ))}
            </div>
            <span className="text-gray-500 font-medium text-sm">{rating?.number}</span>
          </div>

          {/* Views */}
          <div className="flex items-center gap-2 text-gray-500">
            <Eye size={18} />
            <span className="text-sm font-medium">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Main App Component
 * Since useLoaderData and useParams require a specific Data Router context not present here,
 * we've switched to a robust useEffect fetching/mocking pattern for the preview environment.
 */
export default function App() {
  const [readMore, setMore] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fallback Mock Data for preview if no external data is loaded
  const mockData = [
    {
      id: "bcdefa0123456789bcdefa01",
      category_id: 2,
      title: "Bangladesh's Export Earnings Show Strong Growth in Q1 2025",
      rating: { number: 4.5, badge: "trending" },
      total_view: 6789,
      author: {
        name: "Shirin Akter",
        published_date: "2025-04-22T17:00:00.000Z",
        img: "https://randomuser.me/api/portraits/women/29.jpg"
      },
      image_url: "https://apparelresources.com/wp-content/uploads/2024/11/Bangladeshs-RMG-exports-decline-by-2.8-per-cent-in-FY-25-Q1-.jpg",
      details: "Bangladesh's export sector has demonstrated robust performance in the first quarter of 2025, registering significant growth compared to the same period last year. Key sectors such as readymade garments and leather goods have contributed substantially to this positive trend. The increase in export earnings is attributed to rising global demand and the government's supportive policies aimed at enhancing trade competitiveness.\n\nAnalysts predict continued growth in the coming quarters, provided that global economic conditions remain favorable and domestic industries maintain their momentum. This positive export performance is expected to have a favorable impact on the country's foreign exchange reserves and overall economic stability."
    }
  ];

  useEffect(() => {
    // In the real app, this would use data from your loader or fetch(url)
    // For this environment, we simulate finding the specific ID or showing the first available news
    const fetchNews = async () => {
      try {
        setLoading(true);
        // Simulating ID extraction or finding from a global state/data source
        // Since we are in a single-file environment, we'll display the sample data
        setMore(mockData[0]);
      } catch (err) {
        console.error("Failed to load news", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen gap-4 bg-gray-50">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="text-gray-500 animate-pulse">Fetching news article...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-6 max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <button 
              className="btn btn-ghost btn-circle"
              onClick={() => console.log("Navigate back")}
            >
              <ChevronLeft size={24} />
            </button>
            <h1 className="text-3xl font-extrabold text-gray-900">Dragon News</h1>
          </div>
          <div className="badge badge-primary p-4">Detailed View</div>
        </div>
        
        <div className="flex justify-center">
          {readMore ? (
            <News2more news={readMore} />
          ) : (
            <div className="text-center p-10 bg-white rounded-lg shadow">
              <p className="text-xl text-gray-600">Article not found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}