import './index.css'
import AppRoutes from './routes/index.jsx';
import {ConfigProvider} from 'antd';
import {BrowserRouter} from "react-router-dom";
import './App.css';

function App() {

    return (
        <ConfigProvider
            theme={{
                token: {
                    colorPrimaryHover: '#962E32',
                    colorPrimaryActive: '#962E32',
                    colorPrimary: '#962E32'
                },
                components: {
                    Spin: {
                        dotSizeLG: 30
                    },
                    Button: {
                        contentFontSizeLG: 15,
                        defaultHoverBorderColor: '#962E32',
                        defaultHoverColor: '#962E32',
                        colorPrimaryHover: '#962E31',
                        textHoverBg: '#962E32',
                        defaultActiveBg: 'rgba(150,46,50,0.2)'
                    },
                    Input: {
                        activeBorderColor: '#962E32',
                        controlOutline: 'none',
                        hoverBorderColor: '#962E32'
                    },
                    Divider: {
                        colorSplit: '#dad1d1',
                        lineWidth: 2
                    }
                }
            }}
        >
            <BrowserRouter>
            <AppRoutes />
            </BrowserRouter>
        </ConfigProvider>
    )
}

export default App
