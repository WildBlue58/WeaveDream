import ReactDOM from 'react-dom/client';
import 'antd/dist/reset.css';
import './index.css';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';
import App from './App.tsx';
// 非空断言
ReactDOM.createRoot(
  document.getElementById('root')!
).render(
<DndProvider backend={HTML5Backend}>
<App/>
</DndProvider>
)
