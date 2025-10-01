import React, { PureComponent } from 'react'
import ReactDOM from 'react-dom';
export default class App extends PureComponent {
  render() {
    return (
      <div>
       <Model>
  <div>弹窗内容</div>
</Model>
        
      </div>
    )
  }
}
class Model extends PureComponent {
  render() {
    return ReactDOM.createPortal(
      this.props.children,
      document.getElementById("modal")
    )
  }
}
