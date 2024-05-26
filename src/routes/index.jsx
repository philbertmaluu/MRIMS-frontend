import {useRoutes} from 'react-router-dom';
import Layout from "../common/layouts/MainLayout.jsx";

export default function AppRoutes() {
    return useRoutes([
        {
            path: '/',
            element: <Layout/>
        },

    ]); // Register routes here
}
