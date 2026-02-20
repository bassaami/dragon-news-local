import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams, Link } from 'react-router';

/**
 * News2more Component
 * Displays the full details of a specific news article.
 * * Logic:
 * 1. Takes 'id' from URL params.
 * 2. Takes full news list from the router loader (configured in Router.jsx).
 * 3. Filters to find the specific article.
 */

// Custom Icons (Inline SVGs) to avoid external dependency issues
const Icon = ({ path, className = "w-5 h-5" }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className} 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d={path} />
  </svg>
);

const paths = {
  bookmark: "M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z",
  share: "M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92c0-1.61-1.31-2.92-2.92-2.92z",
  eye: "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z",
  arrowLeft: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"
};

const News2more = () => {
    const { id } = useParams();
    const allNews = useLoaderData(); // Receives the result of fetch("/news.json")
    const [news, setNews] = useState(null);

    useEffect(() => {
        // Validation to ensure allNews is the expected array before filtering
        if (allNews && Array.isArray(allNews)) {
            const singleNews = allNews.find(item => item.id === id);
            setNews(singleNews);
        }
    }, [id, allNews]);

    // Handle case where news is not found or still loading
    if (!news) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    const { title, author, image_url, details, total_view, category_id } = news;

    return (
        <div className="animate-fadeIn p-2 md:p-0">
            <h2 className="font-semibold text-xl text-gray-800 mb-4">Dragon News</h2>
            
            <div className="card w-full bg-base-100 border border-gray-200 rounded-lg shadow-sm overflow-hidden mb-6">
                {/* News Image */}
                <figure className="px-6 pt-6">
                    <img
                        src={image_url}
                        alt={title}
                        className="w-full h-auto max-h-[500px] object-cover rounded-lg"
                        
                    />
                </figure>

                <div className="card-body p-6">
                    {/* Title */}
                    <h2 className="card-title text-2xl font-bold text-gray-800 leading-tight mb-4">
                        {title}
                    </h2>

                    {/* Author & Stats bar */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6 py-3 border-y border-gray-100">
                        <div className="flex items-center gap-3">
                            <img
                                src={author?.img }
                                alt={author?.name}
                                className="w-10 h-10 rounded-full object-cover border border-gray-200"
                            />
                            <div>
                                <h4 className="font-bold text-gray-800 text-sm leading-none mb-1">
                                    {author?.name || "Unknown Author"}
                                </h4>
                                <p className="text-xs text-gray-500">
                                    {author?.published_date ? new Date(author.published_date).toLocaleDateString('en-GB', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric'
                                    }) : "Published recently"}
                                </p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-6 text-gray-500">
                            <div className="flex items-center gap-2">
                                <Icon path={paths.eye} className="w-5 h-5" />
                                <span className="text-sm font-medium">{total_view}</span>
                            </div>
                            <div className="flex gap-4">
                                <button className="hover:text-[#D72050] transition-colors" title="Bookmark Article">
                                    <Icon path={paths.bookmark} />
                                </button>
                                <button className="hover:text-[#D72050] transition-colors" title="Share Article">
                                    <Icon path={paths.share} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Full Article Content */}
                    <div className="text-gray-600 leading-relaxed space-y-4 mb-8 text-justify">
                        {details ? details.split('\n').map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        )) : <p className="italic">No content details found for this story.</p>}
                    </div>

                    {/* Navigation Actions */}
                    <div className="card-actions">
                        <Link 
                            to={`/category/${category_id}`}
                            className="btn btn-primary bg-[#D72050] hover:bg-[#b01a42] border-none text-white flex items-center gap-2 normal-case rounded-none px-6"
                        >
                            <Icon path={paths.arrowLeft} className="w-4 h-4" />
                            All news in this category
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default News2more;