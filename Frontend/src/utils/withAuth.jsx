import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const withAuth = (WrappedComponent) => {

    const AuthComponent = (props) => {

        const navigate = useNavigate();

        const [isAuth, setIsAuth] = useState(null);

        useEffect(() => {

            const token = localStorage.getItem("token");

            if (token) {
                setIsAuth(true);
            } else {
                setIsAuth(false);
                navigate("/auth");
            }

        }, []);

        if (isAuth === null) {
            return <h2>Loading...</h2>;
        }

        return isAuth ? <WrappedComponent {...props} /> : null;
    };

    return AuthComponent;
};

export default withAuth;