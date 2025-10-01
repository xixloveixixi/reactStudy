import React from "react";

function App() {
  // 高阶组件
  function higherOrderComponents(WrapperComponent) {
    // class NewComponent extends React.Component {
    //   render() {
    //     return <WrapperComponent />;
    //   }
    // }
    // 函数组件
    function NewComponent(props){
      return <WrapperComponent {...props}/>
    }
    NewComponent.displayName = "jyx";
    return NewComponent;
  }

  class WrapperComponent extends React.Component {
    render() {
      return (
        <div>
          APP
        </div>
      );
    }
  }

  const Cpn = higherOrderComponents(WrapperComponent);
  return (
    <div className="App">
      <Cpn />
    </div>
  );
}

export default App;