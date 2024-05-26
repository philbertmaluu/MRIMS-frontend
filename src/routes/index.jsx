import {useRoutes} from 'react-router-dom';
import Layout from "../common/layouts/MainLayout.jsx";
import SupportPage from "../modules/support/index.jsx";

export default function AppRoutes() {
    return useRoutes([
        {
            path: '/',
            element: <Layout/>
        },
        {
            path: '/support',
           element: <SupportPage />
        }

    ]); // Register routes here
}
