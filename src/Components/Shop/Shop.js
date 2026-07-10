import React, { useState } from "react";
import CourseData from '../../Course Data/course.json'
import "./Shop.css";
import Course from "../Course/Course";
import Cart from "../Cart/Cart";
const Shop = () => {
  const [course, setCourse] = useState(CourseData)
  const [cart, setCart] = useState([])
  const handleAddtoCart= (currentCourse)=>{
    const newCourse = [...cart, currentCourse]
    setCart(newCourse)
  }
  return (
    <div className="shop-section container pt-5">
        <div className="course-details text-start " id="course-info">
          <h2>Trending courses</h2>
          {
            course.map(course=> <Course course={course} handleAddtoCart={handleAddtoCart}></Course>)
          }
        </div>
      <div className="cart-section">
        <Cart cart={cart}> </Cart>
      </div>
    </div>
  );
};

export default Shop;
