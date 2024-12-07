// import React from 'react';
// import { Carousel} from 'react-bootstrap';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
// import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';
// import {faStar as faRegStar} from '@fortawesome/free-regular-svg-icons';
// import {faStar} from '@fortawesome/free-solid-svg-icons';

// const reviews = [
//   {
//     name: "John Doe",
//     text: "This service is amazing! It has saved me so much time and effort.",
//     rating: 5,
//   },
//   {
//     name: "Jane Smith",
//     text: "A fantastic tool for budgeting and tracking expenses. Highly recommend!",
//     rating: 4,
//   },
//   {
//     name: "Sam Wilson",
//     text: "The AI-powered suggestions are super helpful for managing my finances.",
//     rating: 5,
//   },
// ];

// function Reviews() {
//   return (
//     <div>
//       <Carousel 
//         indicators={true}
//         nextIcon={<FontAwesomeIcon icon={faAngleRight} size="2xl" style={{color: "#01490A"}}/>}
//         prevIcon={<FontAwesomeIcon icon={faAngleLeft} size="2xl" style={{color: "#01490A"}}/>}
//       >
//         {reviews.map((review, index) => (
//           <Carousel.Item key={index}>
//             <div
//               style={{
//                 padding: "40px",
//                 textAlign: "center",
//                 backgroundColor: "#f8f9fa",
//                 borderRadius: "8px",
//                 margin: "0 auto",
//                 maxWidth: "600px",
//               }}
//             >
//               <h5>{review.name}</h5>
//               <p style={{ fontStyle: "italic" }}>"{review.text}"</p>
//               <div>
//                 {
//                   [...Array(review.rating)].map((_, index) => {
//                     return <FontAwesomeIcon key={index} icon={faStar} style={{color: "#ffc107"}}/>
//                   })}
//                 {
//                   [...Array(5 - review.rating)].map((_, index) => {
//                     return <FontAwesomeIcon key={index} icon={faRegStar} style={{color: "#ffc107"}}/>
//                   })
//                 }
//               </div>
//             </div>
//           </Carousel.Item>
//         ))}
//       </Carousel>
//     </div>
//   );
// }

// export default Reviews;

import React from 'react';
import ReviewCard from '../ui/ReviewCard';
import { Carousel} from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';


function Reviews() {

  const reviews = [
    {
      name: "John Doe",
      text: "This service is amazing! It has saved me so much time and effort.",
      rating: 5,
    },
    {
      name: "Jane Smith",
      text: "A fantastic tool for budgeting and tracking expenses. Highly recommend!",
      rating: 4,
    },
    {
      name: "Sam Wilson",
      text: "The AI-powered suggestions are super helpful for managing my finances. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repudiandae consequatur commodi fugiat rerum architecto, illo consectetur explicabo excepturi quae, itaque reprehenderit nesciunt beatae hic! Magnam a eveniet nemo blanditiis velit?",
      rating: 5,
    },
  ];

 
 
  return (
    <div>
      <Carousel 
        indicators={false}
        nextIcon={<FontAwesomeIcon icon={faAngleRight} size="2xl" style={{color: "#01490A"}}/>}
        prevIcon={<FontAwesomeIcon icon={faAngleLeft} size="2xl" style={{color: "#01490A"}}/>}
      >
        {reviews.map((review, index) => (
          <Carousel.Item key={index}>
              <ReviewCard key={index} review={review}/>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default Reviews;
