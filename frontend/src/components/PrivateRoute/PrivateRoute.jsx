import React from "react";
import { Route, Redirect } from "react-router-dom";

// PrivateRoute component checks if the user is an admin
const PrivateRoute = ({ component: Component, ...rest }) => {
  const isAdmin = localStorage.getItem("userRole") === "admin"; // Check if the user is an admin
  
  return (
    <Route
      {...rest}
      render={(props) =>
        isAdmin ? (
          <Component {...props} />
        ) : (
          <Redirect to="/profilemenupage" /> // Redirect to profile page if not admin
        )
      }
    />
  );
};

export default PrivateRoute;
