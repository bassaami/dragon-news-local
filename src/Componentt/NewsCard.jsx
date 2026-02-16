import React from 'react';
import { FaBookmark, FaShareAlt, FaEye, FaStar, FaRegStar } from 'react-icons/fa';
import { Link } from 'react-router';

const NewsCard = ({ news }) => {
  const { title, author, image_url, details, rating, total_view, id } = news;

  // Formatting date to look like: 2025-04-22
  const formattedDate = new Date(author.published_date).toISOString().split('T')[0];

  return (
    <div className="card w-full max-w-xl bg-base-100 border border-gray-200 rounded-lg shadow-sm overflow-hidden mb-6">

      {/* Header Section */}
      <div className="flex items-center justify-between p-4 bg-base-200">
        <div className="flex items-center  gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h4 className="font-bold text-gray-800 text-sm leading-tight">{author.name}</h4>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        < div className="flex gap-3 text-gray-500 cursor-pointer">
          <FaBookmark className="hover:text-primary transition-colors" />
          <FaShareAlt className="hover:text-primary transition-colors" />
        </div>
      </div>

      <div className="p-4">
        {/* Title */}
        <h2 className="card-title text-xl font-bold text-gray-800 mb-4 leading-relaxed">
          {title}
        </h2>

        {/* Thumbnail Image */}
        <figure className="mb-4">
          <img
            src={image_url}
            alt="news thumbnail"
            className="w-full h-72 object-cover rounded-md"
          />
        </figure>

        {/* Details Snippet */}
        <p className="text-gray-600 text-sm mb-4">
          {details.length > 250 ? (
            <>
              {details.slice(0, 180)}...
              <Link to={`/news-more/${id}`} className="text-gray-800 font-semibold cursor-pointer hover:underline block mt-1">
                Read More
              </Link>
            </>
          ) : details}
        </p>

        <hr className="border-gray-200 mb-4" />

        {/* Footer Section */}
        <div className="flex justify-between items-center">
          {/* Rating Stars */}
          <div className="flex items-center gap-2">
            <div className="flex text-orange-400 gap-0.5">
              {[...Array(5)].map((_, i) => (
                i < Math.floor(rating.number) ? <FaStar key={i} /> : <FaRegStar key={i} />
              ))}
            </div>
            <span className="text-gray-500 font-medium text-sm">{rating.number}</span>
          </div>

          {/* Views */}
          <div className="flex items-center gap-2 text-gray-500">
            <FaEye />
            <span className="text-sm font-medium">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;