import { API_BASE_URL } from "@/config/api";
import {
  GET_USER_REQUEST,
  GET_USER_SUCCESS,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGOUT,
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
} from "./ActionTypes";
import axios from "axios";
import { fetchProjects } from "../Project/Action";

export const register = (userData) => async (dispatch) => {
  dispatch({ type: REGISTER_REQUEST });
  try {
    const { data } = await axios.post(`${API_BASE_URL}/auth/signup`, userData);
    if (data.jwt) {
      localStorage.setItem("jwt", data.jwt);
      dispatch({ type: REGISTER_SUCCESS, payload: data });
    }

    console.log("Registered successfully! - ", data);
  } catch (error) {
    console.log("Registration error:", error);
    dispatch({ type: LOGOUT });
  }
};

export const login = (userData) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });
  try {
    const { data } = await axios.post(`${API_BASE_URL}/auth/login`, userData);
    if (data.jwt) {
      localStorage.setItem("jwt", data.jwt);
      dispatch({ type: LOGIN_SUCCESS, payload: data });
      window.location.reload();
    }

    console.log("Logged in successfully! - ", data);
  } catch (error) {
    console.log("Login error:", error);
    dispatch({ type: LOGOUT });
  }
};

// export const getUser = () => async (dispatch) => {
//   dispatch({ type: GET_USER_REQUEST });
//   const token = localStorage.getItem("jwt");

//   if (!token) {
//     dispatch({ type: LOGOUT });
//     return;
//   }

//   try {
//     const { data } = await axios.get(`${API_BASE_URL}/api/users/profile`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     dispatch({ type: GET_USER_SUCCESS, payload: data });
//     console.log("User profile fetched successfully! - ", data);
//   } catch (error) {
//     console.log("Get user error:", error);

//     // If token is invalid or expired, logout user
//     if (error.response && error.response.status === 401) {
//       dispatch({ type: LOGOUT });
//       localStorage.removeItem("jwt");
//     }
//   }
// };

export const getUser = () => async (dispatch) => {
  dispatch({ type: GET_USER_REQUEST });
  const token = localStorage.getItem("jwt");

  if (!token || token === "null" || token === "undefined") {
    dispatch({ type: LOGOUT });
    return;
  }

  try {
    const { data } = await axios.get(`${API_BASE_URL}/api/users/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    dispatch({ type: GET_USER_SUCCESS, payload: data });

    // ✅ Fetch projects after user is ready
    dispatch(fetchProjects({}));
  } catch (error) {
    console.error("Get user error:", error);
    dispatch({ type: LOGOUT });
    localStorage.removeItem("jwt");
  }
};

export const logout = () => async (dispatch) => {
  dispatch({ type: LOGOUT });
  localStorage.removeItem("jwt"); // Use removeItem instead of clear to preserve other data
};
