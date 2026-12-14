import React from 'react';
import { SubHeading, MenuItem } from '../../components';
import { data } from '../../constants';
import './Menu.css';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'starters', label: 'Starters' },
  { id: 'mainCourses', label: 'Main Courses' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' },
];

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = React.useState('all');

  const visibleCategories = categories.filter(
    (category) => category.id !== 'all'
      && (selectedCategory === 'all' || selectedCategory === category.id),
  );

  return (
    <div className="app__Menu flex__center section__padding" id="menu">

      <div className="app__Menu-title">
        <SubHeading title="Explore our menu" />
        <h1 className="headtext__cormorant">Our Menu</h1>
      </div>

      {/* MENU FILTERS */}
      <div className="app__Menu-filters">
        {categories.map((category) => (
          <button
            type="button"
            key={category.id}
            className={`app__Menu-filter ${
              selectedCategory === category.id ? 'active' : ''
            }`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* MENU ITEMS */}
      <div
        className={`app__Menu-menu ${
          selectedCategory !== 'all' ? 'single-category' : ''
        }`}
      >
        {visibleCategories.map((category) => (
          <div className="app__Menu-category" key={category.id}>

            <p className="app__Menu-menu_heading">
              {category.label}
            </p>

            <div className="app__Menu_menu_items">
              {data[category.id].map((item, index) => (
                <MenuItem
                  key={item.title + index}
                  title={item.title}
                  price={item.price}
                  tags={item.tags}
                />
              ))}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Menu;
