import './App.css'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import WeaveDreamEditor from './editor';

function App() {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#c95220',
          colorInfo: '#c95220',
          borderRadius: 8,
          fontFamily: '"Segoe UI", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
        },
        components: {
          Button: { primaryShadow: 'none' },
        },
      }}
    >
      <WeaveDreamEditor />
    </ConfigProvider>
  )
}

export default App
