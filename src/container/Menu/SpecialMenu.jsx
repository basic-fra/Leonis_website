
import React from 'react';

import { SubHeading, MenuItem } from '../../components';
import { data } from '../../constants';
import './SpecialMenu.css';

const SpecialMenu = () => (
  <div className="app__specialMenu flex__center section__padding" id="menu">

    <div className="app__specialMenu-title">
      <SubHeading title="Explore our menu" />
      <h1 className="headtext__cormorant">Our Menu</h1>
    </div>

    <div className="app__specialMenu-menu">

      {/* STARTERS - TOP LEFT */}
      <div className="app__specialMenu-category">
        <p className="app__specialMenu-menu_heading">Starters</p>

        <div className="app__specialMenu_menu_items">
          {data.starters.map((item, index) => (
            <MenuItem
              key={item.title + index}
              title={item.title}
              price={item.price}
              tags={item.tags}
            />
          ))}
        </div>
      </div>

      {/* MAIN COURSES - TOP RIGHT */}
      <div className="app__specialMenu-category">
        <p className="app__specialMenu-menu_heading">Main Courses</p>

        <div className="app__specialMenu_menu_items">
          {data.mainCourses.map((item, index) => (
            <MenuItem
              key={item.title + index}
              title={item.title}
              price={item.price}
              tags={item.tags}
            />
          ))}
        </div>
      </div>

      {/* DESSERTS - BOTTOM LEFT */}
      <div className="app__specialMenu-category">
        <p className="app__specialMenu-menu_heading">Desserts</p>

        <div className="app__specialMenu_menu_items">
          {data.desserts.map((item, index) => (
            <MenuItem
              key={item.title + index}
              title={item.title}
              price={item.price}
              tags={item.tags}
            />
          ))}
        </div>
      </div>

      {/* DRINKS - BOTTOM RIGHT */}
      <div className="app__specialMenu-category">
        <p className="app__specialMenu-menu_heading">Drinks</p>

        <div className="app__specialMenu_menu_items">
          {data.drinks.map((item, index) => (
            <MenuItem
              key={item.title + index}
              title={item.title}
              price={item.price}
              tags={item.tags}
            />
          ))}
        </div>
      </div>

    </div>
  </div>
);

export default SpecialMenu;
