import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './portals的使用';
// import App from './对某个元素使用ref';
// import App from './劫持生命周期';
// import App from './登录鉴权';
// import App from './props增强2';
// import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

