import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../Componentt/NewsCard';

const CategoryNews = () => {

    let { id } = useParams()
    let [cateNews, setFilterNews] = useState([])
    let data = useLoaderData()
    console.log(id, data);

    useEffect(() => {

        if (id == "0") {
            setFilterNews(data)
            return

        } else if (id == "1") {
            let filterNews = data.filter((news) => news.others.is_today_pick == true)
            setFilterNews(filterNews)
            return
        } else {
            let filterNews = data.filter((news) => news.category_id == id)

            // console.log(filterNews);
            setFilterNews(filterNews)
        }



    }, [id, data])

    return (
        <div>
            Total {cateNews.length} found
            {/* category news - {id} */}
            <div className="grid">
                {cateNews.map((news) => <NewsCard
                    news={news} key={news.id} ></NewsCard>)}
            </div>
        </div>
    );
};

export default CategoryNews;