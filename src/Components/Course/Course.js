import React from 'react';
import './Course.css'

const Course = (props) => {
    const {avatar, instructor, title, price, description, duration}=props.course
    console.log(props)
    return (
        <div className='course'>
            <div>
                <img src={avatar} alt="" srcset="" className='avatar' />
            </div>
            <div className='text-start my-auto'>
                <h3>{title}</h3>
                <h4>{instructor}</h4>
                <p>{description}</p>
                <p>{duration}</p>
                <h4>${price}</h4>
                <button className='btn submit-design' onClick={()=>props.handleAddtoCart(props.course)}>Add to Cart</button>

            </div>
            
        </div>
    );
};

export default Course;