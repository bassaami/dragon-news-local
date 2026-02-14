import React, { use } from 'react';
import { NavLink } from 'react-router';
let categoryPromise = fetch("/categories.json").then((resp) => resp.json())

const Categories = () => {

    let categoriess = use(categoryPromise)
    // console.log(categoryPromise);
    return (
        <div>
            <h2 className="font-bold">All Categories ({categoriess.length}) </h2>
            <div className="grid grid-cols-1 mt-5 gap-2">
                {
                    categoriess.map(cat => (
                        <NavLink key={cat.id} to={`/category/${cat.id}`}
                            className={"btn font-semibold text-accent bg-base-100 hover:bg-base-300 border-0"} >
                            {cat.name} </NavLink>))
                }
            </div>
        </div>
    );
};

export default Categories;