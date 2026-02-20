import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
// import { FaBookmark, FaShareAlt, FaEye, FaStar, FaRegStar } from 'react-icons/fa';
import News2more from './News2more';

const NewsMore = () => {
    let data = useLoaderData()
    let { id } = useParams()

    let [readMore, setMore] = useState(null)
    // console.log(data, id, readMore);
    // console.log(readMore);

    useEffect(() => {
        let reportMore = data.find((ireport) => ireport.id == id)
        setMore(reportMore)
    }, [data, id]);

    // 1. Guard Clause: If data isn't found yet, show a loader or nothing
    if (!readMore) {
        return <span className="loading loading-spinner text-primary"></span>;
    }
    // {
    //     readMore.map((news) => { console.log(news); }
    //     )
    // }
    // const { title, author, image_url, details, rating, total_view } = readMore;

    // // Formatting date to look like: 2025-04-22
    // const formattedDate = new Date(author?.published_date).toISOString().split('T')[0];

    return (
            <div className="grid">
                <p className="">{readMore.length} </p>
                {readMore.map((news) => <News2more
                    news={news} key={news.id} ></News2more>)}
            </div>
        
    );
};

export default NewsMore;