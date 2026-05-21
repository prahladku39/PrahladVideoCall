import axios from "axios";
import httpStatus from "http-status";
import {
  createContext,
  useState,
} from "react";

export const AuthContext = createContext({});

// ================= AXIOS CLIENT =================
const client = axios.create({
  baseURL: "http://localhost:8000/api/v1/users",
});

// ================= PROVIDER =================
export const AuthProvider = ({ children }) => {

  const [userData, setUserData] = useState(null);

  // ================= REGISTER =================
  const handleRegister = async (
    name,
    username,
    email,
    password
  ) => {

    try {

      const request = await client.post(
        "/register",
        {
          name,
          username,
          email,
          password,
        }
      );

      if (request.status === httpStatus.CREATED) {

        return request.data.message;

      }

    } catch (err) {

      console.log(err);

      throw err;

    }
  };

  // ================= LOGIN =================
  const handleLogin = async (
    username,
    password
  ) => {

    try {

      const request = await client.post(
        "/login",
        {
          username,
          password,
        }
      );

      if (request.status === httpStatus.OK) {

        // SAVE TOKEN
        localStorage.setItem(
          "token",
          request.data.token
        );

        // SAVE USER
        setUserData(request.data);

        return request.data;
      }

    } catch (err) {

      console.log(err);

      throw err;

    }
  };

  // ================= GET HISTORY =================
  const getHistoryOfUser = async () => {

    try {

      const request = await client.get(
        "/get_all_activity",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem(
              "token"
            )}`,
          },
        }
      );

      return request.data;

    } catch (err) {

      console.log(err);

    }
  };

  // ================= ADD HISTORY =================
  const addToUserHistory = async (
    meetingCode
  ) => {

    try {

      const request = await client.post(
        "/add_to_activity",
        {
          token: localStorage.getItem(
            "token"
          ),

          meeting_code: meetingCode,
        }
      );

      return request.data;

    } catch (err) {

      console.log(err);

    }
  };

  // ================= LOGOUT =================
  const logout = () => {

    localStorage.removeItem("token");

    setUserData(null);

  };

  return (
    <AuthContext.Provider
      value={{
        userData,
        setUserData,

        handleRegister,
        handleLogin,

        getHistoryOfUser,
        addToUserHistory,

        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};