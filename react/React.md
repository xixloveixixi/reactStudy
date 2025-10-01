

# React

它允许我们只需要维护自己的状态，当状态改变时，React可以根据最新的状态去渲染我们的UI界面

 开发React必须依赖三个库：

-  eact：包含react所必须的核心代码
- react-dom：react渲染在不同平台所需要的核心代码
- babel：将jsx转换成React代码的工具

## 1、初识react

HelloWorld

注意：

- 这里我们编写React的script代码中，必须添加 type="text/babel"，作用是可以让babel解析jsx的语法
- ReactDOM.render函数：
   参数一：传递要渲染的内容，这个内容可以是HTML元素，也可以是React的组件
    这里我们传入了一个h2元素，后面我们就会使用React组件
    参数二：将渲染的内容，挂载到哪一个HTML元素上
    这里我们已经提定义一个id为app的div
- 变量不同于vue，这里使用的是{}
- function定义函数
- message发生改变之后要进行重新渲染

```
  <!-- 导入资源 -->
     <!-- crossorigin:远程的js脚本的错误打印出来 -->
    <script src="https://unpkg.com/react@16/umd/react.development.js" crossorigin></script>
    <script src="https://unpkg.com/react-dom@16/umd/react-dom.development.js" crossorigin></script>
    <script src="https://unpkg.com/babel-standalone@6/babel.min.js"></script>
    <div id="app"></div>
    <script type="text/babel">
        // ReactDOM.render(渲染的内容 , 渲染的位置 )
        let message = 'hello world'
        function btnClick(){
            message = 'hello react'
            console.log(message)
            render() // 重新渲染
        }
        const render  = () => {
        ReactDOM.render(
            // 只能有一个根标签
            <div>
                <h1>{message}</h1>
                <button onClick={btnClick}>改变文本</button>
            </div>,
            document.getElementById('app')
        )
        } 
        render() // 第一次渲染
    </script>
```

组件化：

- 整个逻辑其实可以看做一个整体，那么我们就可以将其封装成一个组件：

  我们说过 ReactDOM.render 第一参数是一个HTML原生或者一个组件；

  所以我们可以先将之前的业务逻辑封装到一个组件中，然后传入到 ReactDOM.render 函数中的第一个参数；

这里我们暂时使用类的方式封装组件：

1. 定义一个类（类名大写，组件的名称是必须大写的，小写会被认为是HTML元素），继承自React.Component

2. 实现当前组件的render函数

   render当中返回的jsx内容，就是之后React会帮助我们渲染的内容

```
    <!-- 导入资源 -->
     <!-- crossorigin:远程的js脚本的错误打印出来 -->
    <script src="https://unpkg.com/react@16/umd/react.development.js" crossorigin></script>
    <script src="https://unpkg.com/react-dom@16/umd/react-dom.development.js" crossorigin></script>
    <script src="https://unpkg.com/babel-standalone@6/babel.min.js"></script>
    <div id="app"></div>
    <script type="text/babel">
    //   组件化-使用class定义
    class App extends React.Component{
       render(){
        return (
            <div>
                <h1>hello world</h1>
            </div>
        )
       }
    }
      ReactDOM.render(<App/> , document.getElementById('app'))
    </script>
```

数据依赖：

- 数据在哪里定义？

  参与界面更新的数据我们也可以称之为是参与数据流，这个数据是定义在当前对象的state中

  我们可以通过在构造函数中 this.state = {定义的数据}，当我们的数据发生变化时，我们可以调用 this.setState 来更新数据，并且通知React进行update操作，在进行update操作时，就会重新调用render函数，并且使用最新的数据，来渲染界面。

  ```
     // 定义构造函数
          constructor(){
              // 调用父类的构造函数
              super()
              // 定义状态
              this.state = {
                  message: 'hello world'
              }
          }
  ```


-  事件绑定中的this

  在类中直接定义一个函数，并且将这个函数绑定到html原生的onClick事件上，当前这个函数的this指向的是谁呢？ 默认情况下是undefined 很奇怪，居然是undefined；因为在正常的DOM操作中，监听点击，监听函数中的this其实是节点对象（比如说是button对象）；这次因为React并不是直接渲染成真实的DOM，我们所编写的button只是一个语法糖，它的本质React的Element对象；那么在这里发生监听的时候，react给我们的函数绑定的this，默认情况下就是一个undefined；**解决方法**：我们就需要在传入函数时，给这个函数直接绑定this(使用**bind**)

  ​

**总结：**啦啦，今天对react有了一点点新的认识捏，从react的基本框架到绑定数据最后再到编写函数改变数据的值，让我一步一步揭开react的面纱，它的语法确实要灵活很多，组件化也体现了出来，很期待接下来的学习内容。

## 2、jsx核心语法

### 2.1 class

和java很像啊

```
   <script>
        // 定义一个对象
        class Person {
            //构造函数
            constructor(name , age){
                this.name = name;
                this.age = age;
            }
            // 定义一个方法
            sayHello(){
                console.log(`hello ${this.name}`);
            }
        }
        // 创建一个对象
        Person1 = new Person('张三' , 18);
        // 调用对象的方法
        Person1.sayHello();
        // 继承：提高代码复用性
        class Student extends Person{
            // 构造函数
            constructor(name , age , score){
                // 调用父类的构造函数
                super(name , age);
                this.score = score;
            }
            // 重写父类的方法
            sayHello(){
                // 调用父类的方法
                super.sayHello();
                console.log(`我的分数是${this.score}`);
            }
        }
        // 创建一个对象
        Student1 = new Student('李四' , 20 , 100);
        // 调用对象的方法
        Student1.sayHello();
    </script>
```

### 2.2 嵌入数据

#### 2.2.1 嵌入变量

在{}中可以正常显示的内容：

```
                    name:"jyx" , //String
                    age: 20 , //Number
                    names:["axigg" , "abc"],//Array
```

在{}中不能正常显示的内容(忽略)

```
                    text1:null,//null
                    text2:undefined,//undefied
                    test3:false,//boolean
```

为什么???就是避免出现undefied显示在页面上的情况

#### 2.2.2 嵌入表达式

```
              <h2>{firstname + lastname}</h2>
              <h2>{5 * 3}</h2>
              <h2>{isLogin ? "成功登录" : "登录失败"}</h2>
              <h2>{this.getFullName()}</h2>
```

### 2.3 绑定

#### 2.3.1 绑定属性 

主要就是两个class和style

```
 {/*绑定class , className*/}
              <div className="title">我是className</div>
              {/*绑定style , 小驼峰*/}
              <div style={{
                    color: "red",
                    fontSize: "20px",
                    backgroundColor: "yellow",
                    padding: "10px"
                }
              }>绑定style</div>
```

#### 2.3.2 绑定事件

绑定事件就是onClick，但是一定要注意this的执行

```
 <script type="text/babel">
        class App extends React.Component {
            constructor() {
                super()
                this.state = {
                    message:"我是h2",
                    num:0
                }
                // 初始化的时候就绑定this
                this.increaseNum = this.increaseNum.bind(this)
            }
            render() {
                return (
                    <div>
                        <h2 onClick={this.btnClick.bind(this)}>点击我</h2>
                        <h3 onClick={this.increaseNum}>加1</h3>
                        <h2 onClick={this.showNum}>展示数字</h2>
                    </div>
                )
            }
            btnClick() {
                console.log(this.state.message)
            }
            increaseNum() {
                console.log(this.state.num + 1)
            }
            showNum =  () => {
                console.log(this.state.num)
            }
        }
        ReactDOM.render(<App />, document.getElementById('app'))
    </script>
```

​        在btnClick中打印this，结果是undefined

​        这是因为btnClick方法没有被绑定到组件实例上,btnClick方法在被调用时，this指向了全局对象而不是组件实例,this默认为undefined。

- 解决方法1：在构造函数中使用this.btnClick = this.btnClick.bind(this) --- 显式绑定，不常见
- 解决方法2： 给btn函数在初始化的时候就绑定this
- 解决方法3：使用箭头函数，箭头函数不会创建自己的this，它会捕获上下文中的this值

### 2.4 渲染

#### 2.4.1 条件渲染

-  在JSX中可以使用三元运算符来进行条件渲染。

  例如：{isLogin ? <h2>欢迎回来</h2> : <h2>请先登录</h2>}

- 也可以使用逻辑与运算符（&&）来简化条件渲染。

   例如：{isLogin && <h3>你好啊，蒋乙菥</h3>}

- v-show是通过设置元素的style属性来控制显示和隐藏，而v-if是通过条件判断来决定是否渲染该元素。

  ```
   <h4 style={{ display: isLogin ? "block" : "none" }}>
                  欢迎公主回家
                </h4>
  ```

#### 2.4.2 列表渲染

- **使用map高阶函数**

- ```
     <ul>
                              <h2>数组展示</h2>
                              {
                                  this.state.foods.map((item , index , arr) => {
                                      return (
                                          <li key={index}>
                                              {item}
                                          </li>
                                      )
                                  })
                              }
                          </ul>
     ```
  ```

- **filter:进行过滤**

- ```
   <ul>
                              <h2>数组筛选</h2>
                              {
                                  this.state.num.filter((item , index , arr) => {
                                      if( item % 2 === 0) {
                                          return true
                                      } else {
                                          return false
                                      }
                                  }).map((item , index , arr)=> {
                                      return (
                                          <li key={index}>
                                              {item}
                                          </li>
                                      )
                                  })
                              }
                          </ul>
  ```

- **slice:进行截取**

- ```
      <ul>
                              <h2>数组截取</h2>
                              {
                                  this.state.foods.slice(0,3).map((item , index , arr) => {
                                      return (
                                          <li>
                                          
                                              {item}
                                          </li>
                                      )
                                  })
                              }
                          </ul>
  ```


### 2.5 jsx的本质

jsx 仅仅只是 React.createElement(component, props, ...children) 函数的语法糖。所有的jsx最终都会被转换成React.createElement的函数调用。

createElement需要传递三个参数：

- 参数一：type

  当前ReactElement的类型；

   如果是标签元素，那么就使用字符串表示 “div”；

  如果是组件元素，那么就直接使用组件的名称；

- 参数二：config

  所有jsx中的属性都在config中以对象的属性和值的形式存储

- 参数三：children

  存放在标签中的内容，以children数组的方式进行存储；

  当然，如果是多个元素呢？React内部有对它们进行处理，处理的源码在下方

我们知道默认jsx是通过babel帮我们进行语法转换的，所以我们之前写的jsx代码都需要依赖babel。 可以在babel的官网中快速查看转换的过程：https://babeljs.io/repl/#?presets=react

值得说明的是，type何config是一一对应的，children则是通过for循环(从滴2个开始)依次存储到一个数组当中的。

### 2.6 虚拟DOM

jsx的本质是**createElemen**t函数,而createElement函数会利用**ReactElement对象**创建JavaScript的对象树->通过**ReactDOM.render**进行渲染成为真实的DOM

 **`为什么要采用虚拟DOM，而不是直接修改真实的DOM呢`**

- 很难跟踪状态发生的改变：原有的开发模式，我们**很难跟踪到状态发生的改变**，不方便针对我们应用程序进行调试；
- 操作真实DOM性能较低：传统的开发模式会进行**频繁的DOM操作**，而这一的做法**性能非常的低**；

**为什么操作真实DOM性能较低？**

- 首先，document.createElement本身创建出来的就是一个非常复杂的对象；
- 其次，DOM操作会引起浏览器的回流和重绘，所以在开发中应该避免频繁的DOM操作；

### 2.7 阶段性案例

![](D:\react\阶段性案例练习\阶段案例1\img\屏幕截图 2025-05-28 141323.png)需求：展示书籍数据，算出总价格，数量可以点击增加和减少，选择移除可以移除

**技术难点1：渲染数据**

map渲染就可以啦

```
  <tbody>
                  {this.state.books.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.date}</td>
                      <td>{formatPrice(item.price)}</td>
                      <td>
                        <button onClick={() => {this.changeBookNum(index , -1)}}>-</button>
                        <span className="count">{item.count}</span>
                        <button onClick={() => {this.changeBookNum(index , 1)}}>+</button>
                      </td>
                      <td>
                        <button onClick={() => {this.removeItem(index)}}>移除</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
```

**算出总价格：**使用reduce函数

```
        getTotalPrice = () => {
          return this.state.books.reduce((total, book) => {
            return total + book.count * book.price;
          }, 0);
        };
```

**数量可以点击增加和减少**：需要一个新的数组，因为setState是不允许改变state里面的数据的

```
                changeBookNum = (index , count) => {
          // 因为不能违背setState不能改变数据本身
          let newArr = [...this.state.books];
          newArr[index].count += count;
          this.setState({
            books:newArr
          })

       }
```

**选择移除可以移除：**使用fiolter函数。可以返回一个满足条件的鑫数组

```
        removeItem = (index) => {
          this.setState ({
            books: this.state.books.filter((item, idx) => index !== idx),
          });
        };
```

**选择渲染：**如果是存在数据就渲染数据，如果数据全部都没有了就渲染“数据为空”

```
       renderBooks(){
            const totalPrice = this.getTotalPrice();
          return (
            <div>
              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>书籍名称</th>
                    <th>出版日期</th>
                    <th>价格</th>
                    <th>购买数量</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {this.state.books.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.date}</td>
                      <td>{formatPrice(item.price)}</td>
                      <td>
                        <button onClick={() => {this.changeBookNum(index , -1)}}>-</button>
                        <span className="count">{item.count}</span>
                        <button onClick={() => {this.changeBookNum(index , 1)}}>+</button>
                      </td>
                      <td>
                        <button onClick={() => {this.removeItem(index)}}>移除</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <h2>总价格：{formatPrice(totalPrice)}</h2>
            </div>
          );
        }
        renderEmpty(){
          return <h2>购物车为空</h2>
        }

        render() {
          return this.state.books.length ? this.renderBooks() : this.renderEmpty();
        }
```

**总体代码如下：**

```
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>react</title>
    <style>
      table {
        border: 2px solid #fff;
        border-collapse: collapse;
        padding: 10px;
      }
      th,
      td {
        text-align: center;
        border: 2px solid #ddd;
        padding: 15px;
      }
      thead {
        background-color: #eee;
        font-weight: 800;
      }
      .count {
        margin: 0 10px;
      }
      tfoot {
        margin-top: 10px;
        font-size: 20px;
        color: black;
        font-weight: 800;
      }
    </style>
  </head>
  <body>
    <div id="app"></div>
    <script
      src="https://unpkg.com/react@16/umd/react.development.js"
      crossorigin
    ></script>
    <script
      src="https://unpkg.com/react-dom@16/umd/react-dom.development.js"
      crossorigin
    ></script>
    <script src="https://unpkg.com/babel-standalone@6/babel.min.js"></script>
    <script src="./format.js"></script>
    <script type="text/babel">
      class App extends React.Component {
        constructor() {
          super();
          this.state = {
            books: [
              {
                id: 1,
                name: "《算法导论》",
                date: "2006-9",
                price: 85.0,
                count: 1,
              },
              {
                id: 2,
                name: "《UNIX编程艺术》",
                date: "2006-2",
                price: 59.0,
                count: 1,
              },
              {
                id: 3,
                name: "《编程珠玑》",
                date: "2008-10",
                price: 39.0,
                count: 1,
              },
              {
                id: 4,
                name: "《代码大全》",
                date: "2006-3",
                price: 128.0,
                count: 1,
              },
            ],
          };
        }
        getTotalPrice = () => {
          return this.state.books.reduce((total, book) => {
            return total + book.count * book.price;
          }, 0);
        };
        removeItem = (index) => {
          this.setState ({
            books: this.state.books.filter((item, idx) => index !== idx),
          });
        };
        renderBooks(){
            const totalPrice = this.getTotalPrice();
          return (
            <div>
              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>书籍名称</th>
                    <th>出版日期</th>
                    <th>价格</th>
                    <th>购买数量</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {this.state.books.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.date}</td>
                      <td>{formatPrice(item.price)}</td>
                      <td>
                        <button onClick={() => {this.changeBookNum(index , -1)}}>-</button>
                        <span className="count">{item.count}</span>
                        <button onClick={() => {this.changeBookNum(index , 1)}}>+</button>
                      </td>
                      <td>
                        <button onClick={() => {this.removeItem(index)}}>移除</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <h2>总价格：{formatPrice(totalPrice)}</h2>
            </div>
          );
        }
        renderEmpty(){
          return <h2>购物车为空</h2>
        }

        render() {
          return this.state.books.length ? this.renderBooks() : this.renderEmpty();

        
        }
                changeBookNum = (index , count) => {
          // 因为不能违背setState不能改变数据本身
          let newArr = [...this.state.books];
          newArr[index].count += count;
          this.setState({
            books:newArr
          })

       }
      }
      ReactDOM.render(<App />, document.getElementById("app"));
      // state数据具有不可变性，filter不会修改原来的数组，而是返回应该数组
    </script>
  </body>
</html>

```

## 3、React脚手架

**生成的脚手架的目录结构**

![](D:\react\react\img\屏幕截图 2025-05-29 075206.png)

**什么是PWA**

-  PWA全称Progressive Web App，即渐进式WEB应用；
- 一个 PWA 应用首先是一个网页, 可以通过 Web 技术编写出一个网页应用；
- 随后添加上 **App Manifest 和 Service Worke**r 来实现 PWA 的**安装和离线**等功能；
- 这种Web存在的形式，我们也称之为是 Web App；

**PWA解决了什么问题**

- 可以添加至主屏幕，点击主屏幕图标可以实现启动动画以及隐藏地址栏；
- 实现离线缓存功能，即使用户手机没有网络，依然可以使用一些离线功能；
- 实现了消息推送；
- 等等一系列类似于Native App相关的功能；

**什么是webpack**

webpack 是一个现代 JavaScript 应用程序的 静态模块打包器(module bundler) ；当 webpack 处理应用程序时，它会递归地构建一个 依赖关系图(dependency graph) ，其中包含应用程序需要的每个模块,然后将所有这些模块打包成一个或多个 bundle 

**生成一个自己的react项目：**

新建终端输入以下命令进行全局安装：

```
npm install -g create-react-app
```

切换想创建项目的目录，在终端输入如下命令：

```
create-react-app 项目名称
```

- npm start：执行开发模式，运行该项目
- npm run build：执行生产模式，打包该项目

- npm test：执行测试模式，测试该项目

- npm run eject：将webpack相关文件暴露出来(React设置webpack文件隐藏，为了防止我们修改其文件导致项目不能运行，执行该命令，将隐藏文件显示且不能再将其隐藏了！！！)
  ​


默认是创建React+JS的项目，如果想创建React+TypeScript的项目，执行如下命令即可。

```
create-react-app 项目名称 --template typescript
cd 项目名
npm start
```

我发现问的react版本是19，和老师的有很多不一样，看来后面就要ai+文档辅助我了

**清理一下目录：**

![](D:\react\react\img\屏幕截图 2025-05-29 092714.png)

**index.js:**

```
import React from "react";
import { createRoot } from 'react-dom/client';
// 由于文件名大小写不一致问题，修正导入路径以匹配实际文件名
import { App } from "./App";

const root = createRoot(document.getElementById('root'));
root.render(<App />);
```

**App.js:**

```
import React from "react";
export class App extends React.Component{
    constructor(){
        super();

        this.state =  {
            counter : 0
        }
    }
    render(){
        return (
            <div>
                <h2>当前计数为{this.state.counter}</h2>
            </div>
        )
    }
}
```

## 4、React的组件化

**组件的分类：**

- 根据组件的定义方式，可以分为：函数组件(Functional Component )和类组件(Class Component)；
- 根据组件内部是否有状态需要维护，可以分成：无状态组件(Stateless Component )和有状态组件(Stateful Component)；
- 根据组件的不同职责，可以分成：展示型组件(Presentational Component)和容器型组件(Container Component)；

函数组件、无状态组件、展示型组件主要关注UI的展示；
类组件、有状态组件、容器型组件主要关注数据逻辑；

### **4.1 类组件：**

```
import React from "react";
export class App extends React.Component{
    constructor(){
        super();

        this.state =  {
            counter : 0
        }
    }
    render(){
        return (
            <div>
                <h2>当前计数为{this.state.counter}</h2>
            </div>
        )
    }
}
```

函数组件：

```
export function Func (){
    return (
        <div>
            <span>
                我是function的组件：App组件
            </span>
        </div>
    )
}
```

### **4.2 类组件：**

- 组件的名称是大写字符开头（无论类组件还是函数组件）
- 类组件需要继承自 React.Component
- 类组件必须实现render函数

**函数组件：**

- 没有生命周期，也会被更新并挂载，但是没有生命周期函数；
- 没有this(组件实例）；
- 没有内部状态（state）；
- 我们来定义一个函数组件：

**render函数的返回**

- React 元素：

  通常通过 JSX 创建。例如，<div /> 会被 React 渲染为 DOM 节点，<MyComponent /> 会被 React 渲染为自定义组件；无论是 <div /> 还是 <MyComponent /> 均为 React 元素。

- 数组或 fragments：使得 render 方法可以返回多个元素。

- Portals：可以渲染子节点到不同的 DOM 子树中。

- 字符串或数值类型：它们在 DOM 中会被渲染为文本节点

- 布尔类型或 null：什么都不渲染。

### 4.3 高阶组件

高阶组件是参数为组件，返回值为新组件的函数；

- 高阶组件 本身不是一个组件，而是一个函数；
- 其次，这个函数的参数是一个组件，返回值也是一个组件；

```
import React from "react";

function App() {
  // 高阶组件
  function higherOrderComponents(WrapperComponent) {
    class NewComponent extends React.Component {
      render() {
        return <WrapperComponent />;
      }
    }
        // 函数组件
    function NewComponent(props){
      return <WrapperComponent {...props}/>
    }
    NewComponent.displayName = "jyx";//重新命名组件名称，所有组件都有，没有什么意义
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
```

### 4.4 高阶组件的应用

#### 1、props增强

当我们有多个组件的时候，我们想要统一添加一个属性，一个个添加十分麻烦，我们就可以使用高阶组件的props增强

**首先我们要创建一个高阶组件**：传入的是组件和添加的属性

```
function enhanceProps(WrapperComponent , otherProps){
    return props => <WrapperComponent  {...props}  {...otherProps}/> 
}
```

**然后我们可以写组件来共享高阶组件**

```
const HomeProps = enhanceProps(Home , { region: "中国" })
const AboutProps = enhanceProps(About , { region: "重庆" })
```

**最后使用就可以了**

注意：果你想在组件中显示 [region](vscode-file://vscode-app/d:/Microsoft%20VS%20Code/resources/app/out/vs/code/electron-sandbox/workbench/workbench.html)，需要在 [Home](vscode-file://vscode-app/d:/Microsoft%20VS%20Code/resources/app/out/vs/code/electron-sandbox/workbench/workbench.html) 和 [About](vscode-file://vscode-app/d:/Microsoft%20VS%20Code/resources/app/out/vs/code/electron-sandbox/workbench/workbench.html) 组件里加上：

```
render() {
    return (
      <div>
        <HomeProps nickname="jyx" level={90} ></HomeProps>
        <AboutProps nickname="hcy" level={80}></AboutProps>
        
      </div>
    )
  }
}
class Home extends PureComponent{
    render(){
        // 要使用region
            const {nickname , level , region} = this.props;
        return(
            <div>{`姓名：${nickname} ， 级别：${level} , 地区：${region}`}</div>
        )
    }
    
}
class About extends PureComponent{
    render(){
            const {nickname , level , region} = this.props;
        return(
            <div>{`姓名：${nickname} ， 级别：${level} , 地区：${region}`}</div>
        )
    }
    
}
```

**props曾庆数据来自context**

定义context:

```
import React, { createContext, PureComponent } from 'react'

export default class App extends PureComponent {
  render() {
    return (
      <div>
        {/* 4.使用组件,不必传入参数 */}
        <HomeProps ></HomeProps>
        <AboutProps ></AboutProps>
        
      </div>
    )
  }
}
class Home extends PureComponent{
    render(){
            const {nickname , level , region} = this.props;
        return(
            <div>{`姓名：${nickname} ， 级别：${level} , 地区：${region}`}</div>
        )
    }
    
}
class About extends PureComponent{
    render(){
            const {nickname , level , region} = this.props;
        return(
            <div>{`姓名：${nickname} ， 级别：${level} , 地区：${region}`}</div>
        )
    }
    
}
// 1.创建context对象
const UserContext = createContext({
    userbname:"jyx",
    level:90,
    region:"中国"
})
// 2.定义一个高阶组件
function withUser(WrapperComponent){
    return props => {
        return (
            <UserContext.Consumer>
               {
                // 在组件里面使用user
                user => <WrapperComponent  {...props} {...user}/>
               }
            </UserContext.Consumer>
        )
    }
    
}
// 3.定义组件
const HomeProps = withUser(Home)
const AboutProps = withUser(About)


```

#### **2、渲染判断鉴权**

- 在开发中，我们可能遇到这样的场景：
- - 某些页面是必须用户登录成功才能进行进入；
  - 如果用户没有登录成功，那么直接跳转到登录页面；
- 这个时候，我们就可以使用高阶组件来完成鉴权操作

```
import React, { PureComponent } from 'react'

export default class App extends PureComponent {
  render() {
    return (
      <div>
        <AuthPage isLogin={true}></AuthPage>
      </div>
    )
  }
}
// 1.定义一个高阶组件
function withLogin (WrappedComponent){
//    返回的是组件
return class extends PureComponent{
    render(){
         const {isLogin , props} = this.props;
    if(isLogin){
        // 如果成功登录
        return <WrappedComponent {...props} />
    }else {
        // 否则
        return <Login />
    }
    }
}
}
// 2.login
class Login extends PureComponent {
    render(){
        return (
            <div>
                请先登录
            </div>
        )
    }
  }
//   3.定义一个组件来使用高阶组件
class CartPage extends PureComponent{
    render(){
        return (
            <h2>我是购物车组件</h2>
        )
    }
}
const AuthPage = withLogin(CartPage);
```

#### 3、劫持生命周期

```
import React, { PureComponent } from 'react'

export default class App extends PureComponent {
  render() {
    return (
      <div>
        <HomeAuto />
      </div>
    )
  }
}
// 1.定义高阶组件
function WithRenderTime(WrappedComponent){
    return class extends PureComponent {
        // 获取开始渲染的时间
        componentWillMount(){
            this.beginTime = Date.now();
        }
        // 获取渲染结束时间
        componentDidMount(){
            this.endTime = Date.now();
            // 获取时长
            const during = this.endTime = this.beginTime;
            console.log(`${WrappedComponent.name} 渲染时间为: ${during}}`)
        }
        // 渲染\
        render(){
            return <WrappedComponent {...this.props}/>
        }
    }
}
// 2.使用
class Home extends PureComponent{
    render(){
        return (
            <div>home</div>
        )
    }
}
const HomeAuto = WithRenderTime(Home);


```

## 5、React的生命周期

**什么是生命周期：**

- 比如装载阶段（Mount），组件第一次在DOM树中被渲染的过程；
- 比如更新过程（Update），组件状态发生变化，重新更新渲染的过程；
- 比如卸载过程（Unmount），组件从DOM树中被移除的过程；

**生命周期函数：**

- 比如实现componentDidMount函数：组件已经挂载到DOM上时，就会回调；
- 比如实现componentDidUpdate函数：组件已经发生了更新时，就会回调；
- 比如实现componentWillUnmount函数：组件即将被移除时，就会回调；

![](D:\react\react\img\屏幕截图 2025-05-29 175900.png)

**详解生命周期函数：**

 **Constructor**
如果不初始化 state 或不进行方法绑定，则不需要为 React 组件实现构造函数。
constructor中通常只做两件事情：

- 通过给 this.state 赋值对象来初始化内部的state；
- 为事件绑定实例（this）；

**componentDidMount**
componentDidMount() 会在组件挂载后（插入 DOM 树中）立即调用。
componentDidMount中通常进行哪里操作呢？

- - 依赖于DOM的操作可以在这里进行；
  - 在此处发送网络请求就最好的地方；（官方建议）
  - 可以在此处添加一些订阅（会在componentWillUnmount取消订阅）；

 **componentDidUpdate**

- componentDidUpdate() 会在更新后会被立即调用，首次渲染不会执行此方法。
- 当组件更新后，可以在此处对 DOM 进行操作；
- 如果你对更新前后的 props 进行了比较，也可以选择在此处进行网络请求；（例如，当 props 未发生变化时，则不会执行网络请求）。

 **componentWillUnmount**

- componentWillUnmount() 会在组件卸载及销毁之前直接调用。
- 在此方法中执行必要的清理操作；例如，清除 timer，取消网络请求或清除，在 componentDidMount() 中创建的订阅等；

、**不常用的生命周期函数**

**getDerivedStateFromProps**

`getDerivedStateFromProps` 是 React 16.3 引入的一个静态生命周期方法，用于在组件接收到新的 `props` 时同步更新 `state`。

- **作用**：确保 `state` 与 `props` 保持同步，特别是当 `state` 的值完全依赖于 `props` 时。
- **调用时机**：在组件初始化、接收到新的 `props` 或父组件强制更新时被调用。
- **返回值**：返回一个对象，表示需要更新的 `state`，如果不需要更新则返回 `null`。

**getSnapshotBeforeUpdate**

`getSnapshotBeforeUpdate` 是在 React 更新 DOM 之前调用的一次性生命周期函数，用于获取 DOM 更新前的一些信息（如滚动位置）。

- **作用**：在组件更新之前捕获 DOM 的某些状态，以便在更新后使用这些信息。
- **调用时机**：在 `render` 方法之后、DOM 更新之前调用。
- **返回值**：返回值将作为 `componentDidUpdate` 的第三个参数传递。

**shouldComponentUpdate**

`shouldComponentUpdate` 是一个性能优化的生命周期函数，用于决定组件是否需要重新渲染。

- **作用**：通过返回 `true` 或 `false` 控制组件的更新，从而避免不必要的渲染。
- **调用时机**：在组件接收到新的 `props` 或 `state` 时，但在 `render` 之前调用。

## **6、组件之间进行数据传递**

### **6.1 父传子：**props传递属性

父组件：

```
 <div>
              <ChildCpn name="蒋乙菥" age="18" height="1,88" />
</div>
```

子组件：

```
export class ChildCpn extends React.Component{
    render(){
        const {name , age , height} = this.props
       return (
         <div>
            <h2>{"姓名" + name + "," + "年龄" + age + "身高" + height}</h2>
        </div>
       )
    }
    
}
```

### **6.2 子传父：**父组件定义函数，子组件调用函数

父组件：

```
  <BtnCpn addNum={this.addNum.bind(this)}/>
     addNum() {
        this.setState({
            num : this.state.num + 1
        })
    }
```

子组件：

```
import React from "react";

export class BtnCpn extends React.Component{
    render(){
        const { addNum } = this.props
        return (
            <div onClick={addNum}>
                +1
            </div>
        )
    }
}
```

但是我们也出现了this的绑定问题：

```
        子传父通信.js:22 
 Uncaught TypeError: Cannot read properties of undefined (reading 'setState')
    at addNum (子传父通信.js:22:1)
```

nind绑定

```
     <BtnCpn addNum={this.addNum.bind(this)}/>
```

箭头函数：

```
      addNumTwo = () =>  {
        this.setState({
            num : this.state.num + 1
        })//箭头函数
    }
```

### 6.3 阶段案例

由两部分组成：tabBar以及父组件

父组件传递数据给子组件，点击子组件，传递数据给父组件，切换内容

App.js

```
import React from "react";
import { TabBar } from "./tabBar";
export class App extends React.Component{
       constructor(){
        super();
        this.state =  {
            tabList : ["流行" , "新款" , "精选"],
            context : "流行",
            curIndex: 0
        }
    }
       render(){
        return (
          <div className="content">
              <TabBar 
              clickItem={this.handleTabClick}
              curIndex={this.state.curIndex}
              tabList={this.state.tabList} />

              <h2>{this.state.context}</h2>
          </div>
        )
        
       }
           handleTabClick = (index) => {
        this.setState({
            curIndex: index,
            context: this.state.tabList[index]
        });//更改的函数
    }

  
}
```

tabBar

```
import React from "react";
export class TabBar extends React.Component{
    render(){
        const {tabList  , curIndex , clickItem } = this.props;
        return (
            <ul className="tab">
                {
                    tabList.map((item, index) => (
                        <li
                            key={index}
                            className={`item${curIndex === index ? ' active' : ''}`}
                            onClick={() => clickItem(index)}
                        >{item}</li>
                    ))
                }
            </ul>
        )
    }
}
```

### 6.4 跨组件通信

context相关的api

1. `React.createContext`

用于创建一个 Context 对象。当 React 渲染一个订阅了这个 Context 的组件时，它会从组件树中最近的 Provider 中读取当前的 context 值。

2. `Context.Provider`

每个 Context 对象都会有一个 Provider React 组件，它允许消费组件订阅 context 的变化。

3. `Class.contextType`

用于 class 组件中订阅 Context，只有当组件中使用了 `contextType`，组件才会订阅 Context 的变化。

4. `Context.Consumer`

用于函数式组件中订阅 Context。它允许你订阅 context 的变化，并在 context 发生变化时重新渲染组件。

5. `useContext` Hook

用于函数式组件中订阅 Context。它接收一个 context 对象（从 `React.createContext` 创建）并返回该 context 的当前值。

实例：

```
import React, { createContext, useContext } from 'react';

// 创建一个 Context 对象
const ThemeContext = createContext('light');

// 一个函数式组件，使用 useContext 订阅 Context
function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button style={{ background: theme === 'dark' ? 'black' : 'white', color: theme === 'dark' ? 'white' : 'black' }}>
    I am styled by theme!
  </button>;
}

// 一个中间组件
function Toolbar() {
  return (
    <ThemedButton />
  );
}

// 应用程序的顶层组件
function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}

export default App;

```

## 7、slot插槽

其实也算是传参数叭，只是参数是html表达式

App.js

```
      <NavBar2 leftSlot={<span>aaa</span>} 
               centerSlot={<span>bbb</span>}
               rightSlot={<span>ccc</span>}
               />
```

NavBar2:

```
export class NavBar2 extends React.Component {
  render() {
    const {leftSlot , centerSlot , rightSlot } = this.props;
    return (
        <div className="main">
      <div className="bay-left">{leftSlot}</div>
      <div className="bay-mid">{centerSlot}</div>
      <div className="bay-right">{rightSlot}</div>
    </div>
    )
  }
}
```

## 8、setState

### **8.1 为什么要使用setState?**

- 开发中我们并不能直接通过修改state的值来让界面发生更新：
- 因为我们修改了state之后，希望React根据最新的State来重新渲染界面，但是这种方式的修改React并不知道数据发生了变化；
- React并没有实现类似于Vue2中的Object.defineProperty或者Vue3中的Proxy的方式来监听数据的变化；
- 我们必须通过setState来告知React数据已经发生了变化；

### 8.2 为什么可以直接this.setState

setState方法是从Component中继承过来的。

![](D:\react\react\img\屏幕截图 2025-06-02 151529.png)

### 8.3 为什么setState是异步的

- setState设计为异步，可以显著的提升性能；
- - 如果每次调用 setState都进行一次更新，那么意味着render函数会被频繁调用，界面重新渲染，这样效率是很低的；
  - 最好的办法应该是获取到多个更新，之后进行批量更新；
- 如果同步更新了state，但是还没有执行render函数，那么state和props不能保持同步；
- - ​    state和props不能保持一致性，会在开发中产生很多的问题；

### 8.4 setState一定是异步的吗

- 在组件生命周期或React合成事件中，setState是异步；
- 在setTimeout或者原生dom事件中，setState是同步

### 8.5 数据的合并

当this.state里面有两个属性：name、title

我们修改只修改name，那么title会不会受到影响呢？答案是**不会**

源码中其实是有对 原对象 和 新对象进行合并的：

```
Object.assign
```

setState可以传入参数或者是函数：

传入参数：数据会进行合并，多个setSEtate合并更新为1个

传入函数：数据不会进行合并

![](D:\react\react\img\屏幕截图 2025-06-02 162749.png)

最后会+3

## 9、React的更新流程

![](D:\react\react\img\屏幕截图 2025-06-02 164452.png)

**更新优化的方法：**

### 9.1 对比不同类型的元素

当节点为不同的元素，React会拆卸原有的树，并且建立起新的树：

- 当一个元素从 <a> 变成 <img>，从 <Article> 变成 <Comment>，或从 <Button> 变成 <div> 都会触发一个完整的重建流程；
- 当卸载一棵树时，对应的DOM节点也会被销毁，组件实例将执行 componentWillUnmount() 方法；
- 当建立一棵新的树时，对应的 DOM 节点会被创建以及插入到 DOM 中，组件实例将执行 componentWillMount() 方法，紧接着 componentDidMount() 方法；

### 9.2 对比同一类型的元素

当比对两个相同类型的 React 元素时，React 会保留 DOM 节点，仅比对及更新有改变的属性。

### 9.3 对子节点进行递归

 在默认条件下，当递归 DOM 节点的子元素时，React 会同时遍历两个子元素的列表；当产生差异时，生成一个
mutation。

**优化：加入一个key属性**

当子元素(这里的li)拥有 key 时，React 使用 key 来匹配原有树上的子元素以及最新树上的子元素：
在下面这种场景下，key为111和222的元素仅仅进行位移，不需要进行任何的修改；
将key为333的元素插入到最前面的位置即可；

 key的注意事项：

- key应该是唯一的；
- key不要使用随机数（随机数在下一次render时，会重新生成一个数字）；
- 使用index作为key，对性能是没有优化的(key无法匹配，还是会产生mutation)

### 9.4 shouldComponentUpdate

```

import React from 'react';
import './App.css';

class App extends React.Component {
 constructor(){
  super()
  this.state = {
    counter:0,
    message :"你好呀"
  }
 }
 render(){
  console.log("render正在被调用")
  return (
    <div>
      <h2>当前计数为:{this.state.counter}</h2>
      <button onClick={() => this.btnAdd()}>+1</button>
    </div>
  )

 }
 btnAdd(){
  this.setState({
        counter:this.state.counter+1
  })
 }
}

export default App;

```

每一次点击按钮都会重新调用render渲染，这是非常消耗性能的

我们可以使用shouldComponentUpdate提升性能

-  该方法有两个参数：
- - 参数一：nextProps 修改之后，最新的props属性
  - 参数二：nextState 修改之后，最新的state属性
-  该方法返回值是一个boolean类型
- - 返回值为true，那么就需要调用render方法；
  - 返回值为false，那么久不需要调用render方法；
  -  默认返回的是true，也就是只要state发生改变，就会调用render方法；

```

import React from 'react';
import './App.css';

class App extends React.Component {
 constructor(){
  super()
  this.state = {
    counter:0,
    message :"你好呀"
  }
 }
 shouldComponentUpdate(nextProps , nextState){
 if(this.state.counter !== nextState.counter){
  return true;

 }
 return false;

 }
 render(){
  console.log("render正在被调用")
  return (
    <div>
      <h2>当前计数为:{this.state.counter}</h2>
      <button onClick={() => this.btnAdd()}>+1</button>
      <h2>{this.state.message}</h2>
      <button onClick={() => this.changeText()}>改变文本</button>
      
    </div>
  )

 }
 btnAdd(){
  this.setState({
        counter:this.state.counter+1
  })
 }
 changeText(){
    this.setState({
        message:"蒋乙菥"
  })
 }
}

export default App;

```

-  如果所有的类，我们都需要手动来实现 shouldComponentUpdate，那么会给我们开发者增加非常多的工作量。
- - 我们来设想一下shouldComponentUpdate中的各种判断的目的是什么？
  - props或者state中的数据是否发生了改变，来决定shouldComponentUpdate返回true或者false；
- 事实上React已经考虑到了这一点，所以React已经默认帮我们实现好了，如何实现呢？
- - 将class继承自PureComponent（比较对象是否相等，依赖stte会发生改变）。

```
import React from 'react';
import './App.css';

class Pure extends React.PureComponent {
  constructor(){
    super();
    this.state = {
      counter: 0,
      message: "你好呀"
    }
  }

  btnAdd = () => {
    this.setState({
      counter: this.state.counter + 1
    })
  }

  changeText = () => {
    this.setState({
      message: "蒋乙菥"
    })
  }

  render(){
    console.log("render正在被调用")
    return (
      <div>
        <h2>当前计数为:{this.state.counter}</h2>
        <button onClick={this.btnAdd}>+1</button>
        <h2>{this.state.message}</h2>
        <button onClick={this.changeText}>改变文本</button>
      </div>
    )
  }
}

export default Pure;
```

### 9.5 memo

对函数组件做优化：在有改变的时候才进行渲染

### 9.6 不可变数据的力量

我们知道是不能够修改this.state里面的数据的

**举个例子**

```
export class App extends React.PureComponent{
    constructor(){
        super();
        this.state = {
            userList:[
                {name : "tom" , age : 18},
                {name : "lily" , age : 20},
                {name : "tiki" , age : 18},
            ]

        }
    }
    render(){
        const userList =this.state.userList
        return (
           <div>
             <ul>
               {
                userList.map((item , index , arr) => {
                    return (
                        <li key={index}>{item.name} + {item.age}</li>
                    )

                })
               }
            </ul>
            <button onClick={() => this.addNewUser()}>点击添加</button>
           </div>
        )
    }
```

**不推荐的做法：**

```
        const newData = {name : "hcy" , age : 19}
        this.state.userList.push(newData);
        this.setState({
            userList:this.state.userList
        })
```

因为我们修改了state里面的数据，但是这种方式直接修改原数组，**不符合 React 的不可变性原则**

我们的APP继承了PureComponent，它有shouldcomponnets方法，这个方法必须发生改变才会执行，但是我们这样的方法指向同一个地址(相同)所以是不会改变的

**推荐做法：**不要直接修改 state，应该用新数组。

```
    const newData = {name : "hcy" , age : 19}
        this.setState({
            userList:[...this.state.userList , newData]//不要直接修改 state，应该用新数组。
        })
```

### 9.7 全局事件传递events

开发中跨组件之间的事件传递，使用events

通过npm或者yarn来安装events

```
 npm add events
```

 events常用的API：

- 创建EventEmitter对象：eventBus对象；
- 发出事件：eventBus.emit("事件名称", 参数列表);
- 监听事件：eventBus.addListener("事件名称", 监听函数)；
- 移除事件：eventBus.removeListener("事件名称", 监听函数)；

**事件演练：**

```
import React, { PureComponent } from 'react'
import {EventEmitter} from 'events'
// 需求：点击profile中的按钮->进行跨组件之间的事件传递
// 1、创建EventEmitter对象：eventBus对象
const evebtBus = new EventEmitter();

export default class App extends PureComponent {
  render() {
    return (
      <div>
        <Header />
        <Profile/>
      </div>
    )
  }
}
class Header extends PureComponent{
    // 进行监听
    componentDidMount(){
        // 添加事件监听
        // 3、监听事件：eventBus.addListener("事件名称", 监听函数)；
        // (eventName: string | symbol, listener: (...args: any[]) => void):
        // this.handleSayHelloListener：没有括号，因为是函数
        evebtBus.addListener("sayHello" , this.handleSayHelloListener)
    }
    componentWillUnmount(){
        // 取消事件监听
        //  (...args: any[]) => void)
        // 4、 移除事件：eventBus.removeListener("事件名称", 监听函数)；
        evebtBus.removeListener("sayHello" ,this.handleSayHelloListener)
    }
    // ...args
    // 多个参数要写多个形参
    handleSayHelloListener(str , num){
        console.log(str + num);
    }
    render (){
       return (
         <div>
            Hello World
        </div>
       )
    }
}
class Profile extends PureComponent{
    render (){
      return(
          <div>
            Hello Profile
            <button onClick={() => this.emmitEvent()}>点击Profile</button>
        </div>
      )
    }
// 2、发出事件：eventBus.emit("事件名称", 参数列表);
    emmitEvent(){
        evebtBus.emit("sayHello" , "Hello Home" , 123)
    }
}
```

## 10、受控和非受控组件

### 10.1 refs的使用

- 方式一：传入一个对象
- - 对象是通过 React.createRef() 方式创建出来的；
  - 使用时获取到创建的对象其中有一个current属性就是对应的元素；
- 方式二：传入一个函数
- - 该函数会在DOM被挂载时进行回调，这个函数会传入一个 元素对象，我们可以自己保存；
  - 使用时，直接拿到之前保存的元素对象即可；

```
import React, { PureComponent } from 'react';
import Pure from './Pure';
export default class App extends PureComponent {
  constructor() {
    super();
    this.titleRef = React.createRef();
    this.titleEle = null;
  }

  render() {
    return (
      <div>
        {/* 1、React.createRef() */}
        <h2 ref={this.titleRef} >Hello World</h2>
        {/* 2、传入一个函数 */}
        <h2 ref={(args) => this.titleEle = args}>Hello World</h2>
        <button onClick={() => this.changeRef()}>点击切换</button>
      </div>
    );
  }

  changeRef() {
    this.titleRef.current.innerHTML = "Hello React";
    this.titleEle.innerHTML = "Hello React"
  }
  appAdd(){
    console.log(this.pureRef.current.btnAdd());
  }
}
```

### 10.2 ref的类型

ref 的值根据节点的类型而有所不同：

- 当 ref 属性用于 HTML 元素时，构造函数中使用 React.createRef() 创建的 ref 接收底层 DOM 元素作为其 current 属性；
- 当 ref 属性用于自定义 class 组件时，ref 对象接收组件的挂载实例作为其 current 属性；
- 你不能在函数组件上使用 ref 属性，因为他们没有实例；

**举一个组件上使用ref的例子：**

```
          // 组件的ref
    this.pureRef = React.createRef();
      {/* 3、当 ref 属性用于自定义 class 组件时，ref 对象接收组件的挂载实例作为其 current 属性； */}
        <Pure  ref={this.pureRef}/>
        <button onClick={() => this.appAdd()}>app+1</button>
```

### 10.3 受控组件

受控组件是单元素（如`<input>`、`<textarea>`等）的值由React的state进行“控制”，即**组件的状态（state）是唯一数据源**。

```
import React, { PureComponent } from 'react'

export default class App extends PureComponent {
    constructor(){
        super();
        this.state = {
            username:""
        }
    }
  render() {
    return (
      <div>
        <form>
            <input 
            type='text'
            value={this.state.username}
            onChange={(e) => this.handleChange(e)}
            />
             <input 
            type='submit'
            onClick={(e) => this.handleSubmit(e)}
            />
        </form>
      </div>
    )
    
  }
  handleSubmit(event){
    event.preventDefault();
    console.log("提交内容：",this.state.username)
  }
  handleChange(event){
   this.setState({
    username:event.target.value
   })

  }
}

```

`<input>` 的 `value` 属性绑定了 `this.state.username`，输入框的内容只能通过 `setState` 来改变。每当用户输入内容时，`onChange` 事件会触发 `handleChange`，进而更新 state，React 再把最新的 state 赋值给 input 的 value。

**总结：**  
受控组件的输入值受 React 组件的 state 控制，React 负责管理和同步表单数据，这就是“受控”的含义。

**其他受控通过组件：比如select**

```
import React, { PureComponent } from 'react'

export default class App extends PureComponent {
    constructor(){
        super();
        this.state = {
            fruit:"apple"//默认为苹果
        }
    }
  render() {
    return (
      <div>
        <form onSubmit={(e) => this.handleSubmit(e)}>
            {/* 选择器 */}
            <select 
            value={this.state.fruit}
            name='fruits'
            onChange={(e) => this.handleChange(e)}>
                <option value="apple">苹果</option>
                <option value="oringe">橘子</option>
                <option value="bannana">香蕉</option>
            </select>
        </form>
      </div>
    )
    
  }
  handleSubmit(event){
    event.preventDefault();
    console.log("提交内容：",this.state.fruit)
  }
  handleChange(event){
   this.setState({
    fruit:event.target.value
   })

  }
}

```

**受控组件---多输入**

要是不抽取代码就会很冗余

```
import React, { PureComponent } from 'react'

export default class App extends PureComponent {
    constructor(){
        super();
        this.state = {
            username:"",
            password:""
        }
    }
  render() {
    return (
      <div>
        <form>
            <input 
            type='text'
            name='username'
            value={this.state.username}
            onChange={(e) => this.handleChange(e)}
            />
             <input 
             name='password'
            type='password'
            value={this.state.password}
            onChange={(e) => this.handleChange(e)}
            />
             <input 
            type='submit'
            onClick={(e) => this.handleSubmit(e)}
            />
        </form>
      </div>
    )
    
  }
  handleSubmit(event){
    event.preventDefault();
    const {username , password } = this.state;
    console.log("提交内容：",username , password )
  }
//   handleusernameChange(event){
//    this.setState({
//     username:event.target.value
//    })

//   }
//    handlepasswordChange(event){
//    this.setState({
//     password:event.target.value
//    })

//   }
  handleChange(event){
    this.setState({
        [event.target.name] : event.target.value
    })

  }
//   我们可以把handleChange写为一个，因为她们的样式是都是：
//     handle{key}Change(event){
//    this.setState({
//     {key}:event.target.value
//    })

//   }
// 我们只需要动态更新key就好
// 1、input设置name
// 2、event.target.name得到不同的key
}

```

### 10.4 非受控组件的使用

 如果要使用非受控组件中的数据，那么我们需要使用 ref 来从DOM节点中获取表单数据。

在非受控组件中通常使用defaultValue来设置默认值；

```
import React, { createRef, PureComponent } from 'react'

export default class App extends PureComponent {
    constructor(){
        super();
        this.nameRef = createRef()//创建ref对象
    }
  render() {
    return (
      <div>
        <form>
            <input 
            type='text'
            ref={this.nameRef}//绑定ref
            />
             <input 
            type='submit'
            onClick={ this.handleSubmit}
            />
        </form>
      </div>
    )
    
  }
  handleSubmit = (event) => {
    event.preventDefault();
    console.log("提交内容：",this.nameRef.current.value)
  }//箭头函数
}

```

### 10.5 转发ref

- ref不能应用于函数式组件：因为函数式组件没有实例，所以不能获取到对应的组件对象
- 在开发中我们可能想要获取函数式组件中某个元素的DOM，这个时候我们应该如何操作呢？通过forwardRef高阶函数；

```
import React, { createRef, forwardRef, PureComponent } from 'react'

export default class App extends PureComponent {
    constructor(){
        super();
        // 3.创建一个ref
        this.profieRef = createRef();
    }
    handelClick = () => {
        console.log(this.profieRef.current)
    }
  render() {
    return (
      <div>
        {/* ref的转发:
        在开发中我们可能想要获取函数式组件中某个元素的DOM，这个时候我们应该如何操作呢？
        通过forwardRef高阶函数； */}
        {/* 2.使用 */}
        <Profile ref={this.profieRef}></Profile>
        <button onClick={this.handelClick}>点击获取ref</button>

      </div>
    )
  }
}
// 1.创建一个forwardRef
const Profile =forwardRef(
     function (props , ref){

    return <p ref={ref}>Profile</p>

})

```

### 10.6 Portal

某些情况下，我们希望渲染的内容独立于父组件，甚至是独立于当前挂载到的DOM元素中（默认都是挂载到id为root的DOM元素上的）。
Portal 提供了一种将子节点渲染到存在于父组件以外的 DOM 节点的优秀的方案：

- 第一个参数（child）是任何可渲染的 React 子元素，例如一个元素，字符串或 fragment；
- 第二个参数（container）是一个 DOM 元素；

通常来讲，当你从组件的 render 方法返回一个元素时，该元素将被挂载到 DOM 节点中离其最近的父节点：

```
class Model extends PureComponent {
  render() {
    return ReactDOM.createPortal(
      this.props.children,
      document.getElementById("modal")
    )
  }
}
```

## 11、css

### 11.1 styled的基本使用

CSS-in-JS的模式就是一种将样式（CSS）也写入到JavaScript中的方式，并且可以方便的使用JavaScript的状态；

```
npm add styled-components
```

```
const Title = styled.h1`
  font-size: 1.5em;
  text-align: center;
  color: palevioletred;
`;

```

```
        <Title>Hello World, this is my first styled component!</Title>
```

它支持类似于CSS预处理器一样的样式嵌套：

- 支持直接子代选择器或后代选择器，并且直接编写样式；
- 可以通过&符号获取当前元素；
- 直接伪类选择器、伪元素等；

```
const Wrapper = styled.section`
  padding: 4em;
  background: papayawhip;
  .banner{
  &,active{
  color:red;
  }
  &:hover {
  color:blue;}
  }
  &::after {
  content:"aaa"
  }
`;
```

### 11.2 props、attrs

**props:**props可以被传递给styled组件

- 获取props需要通过${}传入一个插值函数，props会作为该函数的参数；
- 这种方式可以有效的解决动态样式的问题；

传入数据：

```
   <HyRequest left="20px" />
```

在styled当中使用:

```
const HyRequest = styled.input.attrs(props => ({
  placeholder: "请填写文本",
  bcolor: "red",
  left: props.left || "20px"
}))
```

**attrs:**新建属性

```
const HyRequest = styled.input.attrs(props => ({
  placeholder: "请填写文本",
  bcolor: "red",
  left: props.left || "20px"
}))`
  border-color: red;
  border: 1px solid ${props => props.bcolor};
  padding-left: ${props => props.left};
`;
```

### 11.3 高级特性

**继承**

```
const HYButton = styled.button`
  padding: 10px 20px;
  border: 1px solid red;
  color: ${props => props.theme.themeColor};
  background: ${props => props.theme.themeColor};
  cursor: pointer;
`;
// 继承btn
const HYPrimaryButton = styled(HYButton)`
background: blue;
`
```

**设置主题**

先引入：

```
import styled, { ThemeProvider } from 'styled-components';
```

添加主题：

```
      <ThemeProvider theme={{themeColor:"yellow" , fontSize:"18px"}}>
      
        <HyRequest left="20px" />
        <HYButton />
        <HYPrimaryButton />
        <Title>Hello World, this is my first styled component!</Title>
        <div className="banner">我是轮播图</div>
      </ThemeProvider>
```

使用：

```
const HYButton = styled.button`
  padding: 10px 20px;
  border: 1px solid red;
  color: ${props => props.theme.themeColor};
  background: ${props => props.theme.themeColor};
  cursor: pointer;
`;
```

## 12、axios的封装

```
// 开发环境的基础URL
const devBaseURL = 'https://httpbin.org';
// 生产环境的基础URL
const proBaseURL = 'https://production.org';

// 根据当前环境变量，动态导出基础URL
export const BASE_URL = process.env.NODE_ENV === 'development' ? devBaseURL : proBaseURL;

// 请求超时时间（毫秒）
export const TIMEOUT = 5000;

import axios from 'axios';

// 创建 axios 实例
const instance = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
});

// 请求拦截器
instance.interceptors.request.use(
  config => {
    // 可以在这里添加 token 或其他请求头
    // config.headers.Authorization = 'Bearer token';
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// 响应拦截器
instance.interceptors.response.use(
  response => {
    // 可以在这里统一处理响应数据
    return response.data;
  },
  error => {
    // 统一错误处理
    return Promise.reject(error);
  }
);

export default instance;
```

## 13、react-transition-group

```
npm install react-transition-group --save
```

### 13.1 CssTransition 

它是CssTransition组件上写classname，搭配一个.css的文件

**文件里面对应的一些节点名称：**

它们有三种状态，需要定义对应的CSS样式：

- 第一类，开始状态：对于的类是-appear、-enter、exit；
- 第二类：执行动画：对应的类是-appear-active、-enter-active、-exit-active；
- 第三类：执行结束：对应的类是-appear-done、-enter-done、-exit-done；

**常见的一些属性：**

- in：触发进入或者退出状态
- - 如果添加了unmountOnExit={true}，那么该组件会在执行退出动画结束后被移除掉；
  - 当in为true时，触发进入状态，会添加-enter、-enter-acitve的class开始执行动画，当动画执行结束后，会移除两个class，并且添加-enter-done的class；
  - 当in为false时，触发退出状态，会添加-exit、-exit-active的class开始执行动画，当动画执行结束后，会移除两个class，并且添加-enter-done的class；
- classNames：动画class的名称
- - 决定了在编写css时，对应的class名称：比如card-enter、card-enter-active、card-enter-done；
- timeout：
- - 过渡动画的时间
- appear：
- - 是否在初次进入添加动画（需要和in同时为true）
- unmountOnExit：退出后卸载组件

CSSTransition对应的钩子函数：主要为了检测动画的执行过程，来完成一些JavaScript的操作

- onEnter：在进入动画之前被触发；
- onEntering：在应用进入动画时被触发；
- onEntered：在应用进入动画结束后被触发；

**一个小案例 ：**

```
 render() {
    const { isShow } = this.state;
    return (
      <div>
        <CSSTransition in={isShow} classNames="h2" timeout={500}>
          {(state) => (
            <h2
              style={{
                width: "200px",
                height: "300px",
                background: "red",
                transition: "all 0.5s",
              }}
            >
              我是一个动画
            </h2>
          )}
        </CSSTransition>
        <button onClick={() => this.setState({ isShow: !this.state.isShow })}>
          点击
        </button>
      </div>
    );
  }
```

注意CssTransition里面的写法

**Css:**

```
.h2-enter {
    opacity: 0.6;
}
.h2-enter-active {
    opacity: 1;
    transition: opacity 0.5s;
}
.h2-enter-done {
    opacity: 1;
}
.h2-exit {
    opacity: 1;
}
.h2-exit-active {
    opacity: 0.6;
    transition: opacity 0.5s;
}
.h2-exit-done {
    opacity: 0;
}
```

注意css名称的写法

### 13.2 SwitchTransition

SwitchTransition中主要有一个属性：mode，有两个值

- on-out：表示新组件先进入，旧组件再移除；
- out-in：表示就组件先移除，新组建再进入；

如何使用SwitchTransition呢？

- SwitchTransition组件里面要有CSSTransition或者Transition组件，不能直接包裹你想要切换的组件；
- SwitchTransition里面的CSSTransition或Transition组件不再像以前那样接受in属性来判断元素是何种状态，取而代之的是key属性；

```
import React, { PureComponent } from 'react'
import { SwitchTransition, CSSTransition } from 'react-transition-group'

export default class SwitchTransitionDemo extends PureComponent {
  constructor() {
    super();
    this.state = {
      isOn: true
    }
  }
  render() {
    const { isOn } = this.state;
    return (
      <div>
        <SwitchTransition mode="out-in">
          <CSSTransition
            key={isOn ? "on" : "off"}
            classNames="fade"
            timeout={300}
          >
            <button onClick={() => this.setState({ isOn: !isOn })}>
              {isOn ? "ON" : "OFF"}
            </button>
          </CSSTransition>
        </SwitchTransition>
      </div>
    )
  }
}
```

```
.fade-enter {
  opacity: 0;
}
.fade-enter-active {
  opacity: 1;
  transition: opacity 300ms;
}
.fade-exit {
  opacity: 1;
}
.fade-exit-active {
  opacity: 0;
  transition: opacity 300ms;
}
```

### 13.3 TransitionGroup

 当我们有一组动画时，需要将这些CSSTransition放入到一个TransitionGroup中来完成动画：

```
import React, { PureComponent } from 'react'
import { TransitionGroup, CSSTransition } from 'react-transition-group'

export default class TransitionGroupDemo extends PureComponent {
  constructor() {
    super();
    this.state = {
      items: [1, 2, 3]
    }
  }

  addItem = () => {
    this.setState((state) => ({
      items: [...state.items, state.items.length + 1]
    }));
  }

  removeItem = (id) => {
    this.setState((state) => ({
      items: state.items.filter(item => item !== id)
    }));
  }

  render() {
    return (
      <div>
        <button onClick={this.addItem}>添加</button>
        <TransitionGroup>
          {this.state.items.map(item => (
            <CSSTransition
              key={item}
              classNames="fade"
              timeout={300}
            >
              <div style={{ margin: 8, display: 'inline-block' }}>
                {item}
                <button onClick={() => this.removeItem(item)} style={{ marginLeft: 8 }}>删除</button>
              </div>
            </CSSTransition>
          ))}
        </TransitionGroup>
      </div>
    )
  }
}
```

```
.fade-enter {
  opacity: 0;
  transform: scale(0.9);
}
.fade-enter-active {
  opacity: 1;
  transform: scale(1);
  transition: all 300ms;
}
.fade-exit {
  opacity: 1;
  transform: scale(1);
}
.fade-exit-active {
  opacity: 0;
  transform: scale(0.9);
  transition: all 300ms;
}
```

## 14、Redux

### 14.1 什么是redux

Redux 是一个用于 JavaScript 应用程序的状态管理库，主要用于解决复杂应用中的状态管理问题。它的核心思想是提供一种可预测的状态管理机制，通过集中式存储（Store）来管理应用的所有状态，从而简化状态更新和组件间的数据共享。

Redux 的设计围绕四个核心概念展开：**Store**、**State**、**Action** 和 **Reducer**。

1. **Store（存储）**
   - Store 是 Redux 中的全局唯一对象，用于保存应用的所有状态。
   - 它提供了几个重要方法：
     - `getState()`：获取当前状态。
     - `dispatch(action)`：发送 Action 以触发状态更新。
     - `subscribe(listener)`：注册监听器，当状态变化时触发回调13。
2. **State（状态）**
   - State 是应用的状态树，表示应用的当前状态。
   - 它是不可变的，只能通过 Action 来修改。
3. **Action（动作）**
   - Action 是一个普通 JavaScript 对象，用于描述发生了什么。
   - 每个 Action 至少包含一个 `type` 属性（标识动作类型），还可以携带额外的数据（如 `payload`）。
   - 例如：`{ type: 'ADD_TODO', payload: { text: 'Learn Redux' } }`37。
4. **Reducer（规约器）**
   - Reducer 是一个纯函数，接收当前 State 和 Action 作为参数，并返回新的 State。
   - 它负责描述 Action 如何改变 State，且必须是无副作用的37。

### 14.2 redux的工作流程

Redux 的状态更新遵循以下流程：

1. **触发 Action**：用户操作（如点击按钮）会触发一个 Action。
2. **分发 Action**：通过 `dispatch(action)` 将 Action 发送到 Store。
3. **Reducer 处理**：Store 调用 Reducer，传入当前 State 和 Action，Reducer 根据逻辑返回新的 State。
4. **更新 State**：新的 State 被保存到 Store 中，所有订阅的组件会收到通知并更新视图


代码：

```
// 使用redux
const redux = require('redux')

// 数据
const initialState = {
    counter: 0
}

// reducer
function reducer(state = initialState, action) {
    switch (action.type) {
        case "INCREMENT":
            return { ...state, counter: state.counter + 1 };
        case "DECREMENT":
            return { ...state, counter: state.counter - 1 };
        case "ADD_NUMBER":
            return { ...state, counter: state.counter + action.num };
        default:
            return state;
    }
}

// 创建store
const store = redux.createStore(reducer)

// actions
const action1 = { type: "INCREMENT" }
const action2 = { type: "DECREMENT" }
const action3 = { type: "ADD_NUMBER", num: 5 }

// 派发action
store.dispatch(action1)
store.dispatch(action2)
store.dispatch(action3)

// 查看结果
console.log(store.getState())
```

将代码进行拆分：

- 创建store/index.js文件：创造store

  ```
  import { legacy_createStore } from 'redux';
  import reducer from './reducer.js';

  const store = legacy_createStore(reducer);
  export default store;
  ```

- 创建store/reducer.js文件：执行action

  ```
   function reducer(state = defaultState , action){

        switch(action.type){

            case ADD_NUMBER :

                return {...state,counter:state.counter + action.num}

            default :

            return state;
    }
      }

    export default reducer;import { ADD_NUMBER } from "./constans.js";
  const defaultState = {
      counter : 0
  }

  ```


- 创建store/actionCreators.js文件：action定义

```
  import {ADD_NUMBER} from './constans.js'



  export const   addAction = (num) => {

      return {

          type: ADD_NUMBER,

          num:5

      }

  }

```

- 创建store/constants.js文件：常量

  ```
   export const ADD_NUMBER = "ADD_NUMBER"
  ```


### 14.3 react当中的redux
```
import React, { PureComponent } from 'react'

import { addAction } from '../store/actionCreators'

import store from '../store'

export default class Home extends PureComponent {

    // 构造函数，初始化组件状态

    constructor() {

        super();

        // 设置初始状态，从store中获取counter的值

        this.state = {

            num: store.getState().counter

        }

    }

    // 组件挂载后，订阅store的变化

    componentDidMount() {

        // 订阅store的变化，当store中的状态发生变化时，更新组件状态

        this.unsubscribe = store.subscribe(() => {

            this.setState({

                num: store.getState().counter

            })

        })

    }

    // 组件卸载前，取消订阅

    componentWillUnmount() {

        // 取消订阅，避免内存泄漏

        this.unsubscribe && this.unsubscribe();

    }

    // 渲染组件

    render() {

        return (

            <div>

                <h2>Home</h2>

                {/* 显示当前num的值 */}

                <h3>Num: {this.state.num}</h3>

                {/* 点击按钮，dispatch一个action，增加num的值 */}

                <button onClick={() => store.dispatch(addAction(6))}>+6</button>

            </div>

        )

    }

}

```

### 14.4 react-redux第三方库

**store**：

我们在使用异步的时候理应是要使用中间件的，但是[configureStore](vscode-file://vscode-app/d:/Microsoft%20VS%20Code/resources/app/out/vs/code/electron-sandbox/workbench/workbench.html) 已经自动集成了 redux-thunk，注意action里面要返回函数

```
import { configureStore } from '@reduxjs/toolkit';//Redux Toolkit 推荐的创建 store 的方法，自动集成了开发工具和中间件。
import rootReducer from './reducer/reducer.js'//项目中所有 reducer 的集合
//configureStore 已经自动集成了 redux-thunk
const store = configureStore({ reducer: rootReducer });
export default store;

```

**action**：

```
import { CHANGE_BANNERS } from './constant.js'   // 导入 action 类型常量
import axios from 'axios'                        // 导入 axios 用于发起 HTTP 请求

// 普通 action creator，返回一个 action 对象
export const changeBannersAction = (data) => ({
  type: CHANGE_BANNERS,      // action 类型
  payload: data              // 传递的数据
});
```

**reducer：**我们是先写了一个总的reducer,合并多个 reducer，生成根 reducer 并导出，用于 Redux 的全局状态管理。

```
import { combineReducers } from 'redux';
import bannerReducer from './bannerReducer';

const rootReducer = combineReducers({
 banner : bannerReducer
});

export default rootReducer;

```

分reducer:**bannerReducer**：

```
import { CHANGE_BANNERS } from "../constant"
// 初始化状态
const initailState = {
    banner : []
}
// 据不同的 action 类型决定如何更新 state。
const bannerReducer = (state = initailState , action) => {
    switch(action.type){
            default:
                return state;
    }

}

export default bannerReducer;
```

constant:

定义一些常量

**引入store:**

```
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import store from './store';
// 引用provider将store进行传递
import { Provider } from 'react-redux';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);

```

为什么要使用中间件？？？因为reducer必须是纯函数，这意味着它不能直接处理异步操作，异步操作必须在action之后的中间件处理之后**生成原始的action，这样，reducer函数就能处理相应的action，从而改变state，更新UI。**

thunk有什么缺点：

- Redux Thunk 在处理异步操作时，通常需要编写大量的样板代码。
- Redux Thunk 将异步逻辑与 Redux 的 action 紧密耦合在一起。这意味着 action creator 不仅需要定义 action 类型，还需要处理异步逻辑。

saga:

引入：创建中间件，应用中间件，run中间件

```
import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import mySaga from './saga';
import rootReducer from './reducer';
// 创建saga中间件
const sagaMiddleware = createSagaMiddleware();
// 定义store:reducer+中间件
const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(sagaMiddleware)
});
// 使用中间件
sagaMiddleware.run(mySaga);

export default store;
```

saga.js中监听actionTyp然后执行逻辑代码


## 15、react-route

主要是提供了一些组件：

###  15.1 Route：

Route用于路径的匹配；

- path属性：用于设置匹配到的路径；
- omponent属性：设置匹配到路径后，渲染的组件；
- exact：精准匹配，只有精准匹配到完全一致的路径，才会渲染对应的组件

### 15.2 Link以及NavLink

- 通常路径的跳转是使用Link组件，最终会被渲染成a元素；

- NavLink是在Link基础之上增加了一些样式属性；

  添加自定义样式activeClassName已经被放弃了，现在是动态添加class

   className={({ isActive }) => (isActive ? "link-active" : "")}

  exact：是否精准匹配，在 React Router v6 及以上版本已经不再使用

- to属性：Link中最重要的属性，用于设置跳转到的路径；

### 15.3 Routes

react-router中只要是路径被匹配到的Route对应的组件都会被渲染；

- 匹配当前 URL，只渲染第一个匹配的 `<Route>`。
- 替代了 v5 里的 `<Switch>`，并且只能包裹 `<Route>` 或 `<React.Fragment>`。
- 让路由跳转和嵌套路由更简单、性能更好。

### 15.4 Navigate

`<Navigate />` 是 React Router v6 及以上版本中用于**重定向**的组件。

- 当组件渲染 `<Navigate to="/login" />` 时，页面会自动跳转到 `/login` 路由。

举个例子：user页面如果登录了就显示用户名字，如果没有就要跳转到登录界面

```
export default class User extends PureComponent {

  constructor(props) {

    super(props);

    this.state = {

      username: 'Guest',

      isLogin: true

    };

  }

  render() {

    // 重定向的应用：如果是登录状态，则显示用户名，否则重定向到登录页

    return this.state.isLogin ? (

      <div>

        <h2>User Page</h2>

        <p>Username: {this.state.username}</p>

        <p>Status: {this.state.isLogin ? 'Logged In' : 'Logged Out'}</p>

      </div>

    ) : <Navigate to="/login" />;

  }

}

```


### 15.5 路由的嵌套

举个例子：关于下面的子路由

![](D:\react\react\img\屏幕截图 2025-06-10 142144.png)

主要步骤：

1、父组件配置子路由：

```
 <Route path="/about/*" element={<About />} />
/*:配置子路由

2、NavLink：
 <NavLink

          to="/about"

          end

          className={({ isActive }) => (isActive ? "about-link" : "")}

        >

          企业历史

        </NavLink>

        <NavLink

          to="/about/culture"

          className={({ isActive }) => (isActive ? "about-link" : "")}

        >

          企业文化

        </NavLink>

        <NavLink

          to="/about/contact"

          className={({ isActive }) => (isActive ? "about-link" : "")}

        >

          联系我们

        </NavLink>

- 这里使用的是绝对路径，使用相对路径会出现路径的叠加
- 默认路由要添加end，因为我们使用的是绝对路径，不添加end就是模糊匹配了，这样的话默认路由一直有样式。`end` 属性的作用是：只有当前路径**完全等于** [to](vscode-file://vscode-app/d:/Microsoft%20VS%20Code/resources/app/out/vs/code/electron-sandbox/workbench/workbench.html) 的值时才激活该链接。

3、配置Routes
 <Routes>

            {/* 默认子路由填写index */}

            {/* 使用相对路径 */}

          <Route index element={<History />} />

          <Route path="culture" element={<Culture />} />

          <Route path="contact" element={<Contact />} />

        </Routes>
        这里要使用相对路径了

默认路由添加index，index用于设置父路由下的默认子页面。

```

### 15.6 参数传递

动态路由的方式:

NavLink:拼接字符串，注意是路径参数/about/bcd/name=${name}

     <NavLink to={`/about/bcd/name=${name}`} state={{ from: "about" }} replace>
          bcd
        </NavLink>
```

Route:     :name
 <Route path="bcd/:name" element={<Bcd />} />
```
```

获取参数：
import { useParams } from "react-router-dom";

export default function Bcd() {

    console.log("Bcd组件渲染");

  const { name } = useParams(); // 正确获取路由参数

  console.log(name);

  return <h2>Detail页面，name: {name}</h2>;

}

```
个人觉得函数组件获取要方便一点，获取参数更简单、代码更现代。

### 15.7 v6 推荐的路由配置方式

1. **直接用 <Routes> 和 <Route> 组件（你现在的写法就是 v6 推荐方式）**

2. **或者用 useRoutes 实现配置式路由**

   编写routes/index.js

   ```
   import Login from "../Login"
   import About from "../About"
   import Bcd from "../Bcd"   
   import User from "../User"

   const routes =  [
     {
       path: '/',
       element: <Login />
     },
     {
       path: '/about',
       element: <About />,
       children: [
         { index: true, element: <Bcd /> }, // 默认子路由
         { path: 'user', element: <User /> } // 子路由
       ]
     }
   ]
   export default routes;
   ```

   使用:App.js

   ```
   function App() {
     const element = useRoutes(routes);
     return element;
   }

   export default App;
   ```

   APP用BrowserRouter包裹

   ```
   const root = ReactDOM.createRoot(document.getElementById('root'));
   root.render(
     <BrowserRouter>
       <App />
     </BrowserRouter>
   );
   ```

## 16、Hooks

解决代码很复杂的问题，函数式组件结合hooks让整个代码变得非常简洁，并且再也不用考虑this相关的问题；

一个示例：

```
// 函数式 + hooks

import { useState } from "react"


export default function UseCounter(){
    const [count, setCount] = useState(0);
    return (
        <div>
            <h2>{count}</h2>
           <button onClick={() => setCount(count + 1)}>+1</button>
        </div>
    )

}
```

oh!我直接惊叹，真的太棒了，我爱hooks

**多数据：**

```
import { useState } from "react";


export default function MoreState(){
    // 多个状态
    const [count, setCount] = useState(0);
    const [name, setName] = useState("张三");
    const [friends , setFriends] = useState(["李四", "王五"]);
    const [userInfo , setUserInfo] = useState([
        {
            name: "张三",
            age: 18
        },
        {
            name: "李四",
            age: 20
        }
    ])
    return (
        <div>
            <h2>{count}</h2>
            <button onClick={() => setCount(count + 1)}>+1</button>
            <h2>{name}</h2>
            <button onClick={() => setName("李四")}>改名</button>
            <h2>好友列表</h2>
            <ul>
                {friends.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
            <button onClick={() => setFriends([...friends, "赵六"])}>添加好友</button>
            <div>
                用户信息
            </div>
            <ul>
                {
                    userInfo.map((item , index) => {
                        return (
                            <div>
                                <div>姓名:{item.name}</div>
                            <div>年龄:{item.age}</div>
                            </div>
                        )

                    })
                }
            </ul>
        </div>
    )
}
```

和ref一样啊，好评！！

### 16.1 useEffect

Effect Hook 可以让你来完成一些类似于class中生命周期的功能；

- 事实上，类似于网络请求、手动更新DOM、一些事件的监听，都是React更新DOM的一些副作用（Side Effects）；
- 所以对于完成这些功能的Hook被称之为 Effect Hook；

```
import React, { useState, useEffect } from 'react';

function UseEffectDemo() {
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    document.title = "Counter" + counter;
  });
  return (
    <div>
      <h1>Counter: {counter}</h1>
      <button onClick={() => setCounter(counter + 1)}>Increment</button>
    </div>
  );
}

export default UseEffectDemo;
```

useEffect的清除：

在class组件的编写过程中，某些副作用的代码，我们需要在componentWillUnmount中进行清除：

- 比如我们之前的事件总线或Redux中手动调用subscribe；
- 都需要在componentWillUnmount有对应的取消订阅；
- Effect Hook通过什么方式来模拟componentWillUnmount呢？

useEffect传入的回调函数A本身可以有一个返回值，这个返回值是另外一个回调函数B：
为什么要在 effect 中返回一个函数？
这是 effect 可选的清除机制。每个 effect 都可以返回一个清除函数；

- 如此可以将添加和移除订阅的逻辑放在一起；
- 它们都属于 effect 的一部分；

 React 何时清除 effect？

-  React 会在组件更新和卸载的时候执行清除操作；
- 正如之前学到的，effect 在每次渲染的时候都会执行；

useEffect实际上有两个参数：

- 参数一：执行的回调函数；
- 参数二：该useEffect在哪些state发生变化时，才重新执行；（受谁的影响）

### 16.2 useContext

 Context Hook允许我们通过Hook来直接获取某个Context的值；

App.js定义共享

```
export const userContext = createContext();
export const ThemContext = createContext();
```

App.js还是需要包裹

```
function App() {
  return (
    <div className="App">
      {/* <UseCounter />
      <MoreState /> */}
      {/* <UseEffectDemo /> */}
      <userContext.Provider value={{ name: "里斯" }}>
        <ThemContext.Provider value={{ theme: "dark" }}>
          <UserContextDemo />
        </ThemContext.Provider>
      </userContext.Provider>
      
    </div>
  );
}
```

使用(超简单)

```
import React, { useContext } from 'react'
import { userContext } from './App'

export default function UserContextDemo() {
  const { name } = useContext(userContext);
  return <div>用户名：{name}</div>
}
```

### 16.3 useReducer

 useReducer仅仅是useState的一种替代方案：

- 在某些场景下，如果state的处理逻辑比较复杂，我们可以通过useReducer来对其进行拆分；
- 或者这次修改的state需要依赖之前的state时，也可以使用；

使用计数来举个例子：

```
import React, { PureComponent, useReducer } from 'react'

// 定义reducer函数，接收state和action，根据action.type返回新的state
function reducer(state, action) {
    switch (action.type) {
        case 'INCRESE': // 增加
            return { count: state.count + 1 };
        case 'DECRESE': // 减少
            return { count: state.count - 1 };
        default:
            throw new Error(); // 未知action抛出错误
    }
}

export default function UseReducer() {
    // 定义初始状态
    const initialState = {
        count: 0
    }
    // useReducer返回当前state和dispatch方法
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div>
            {/* 显示当前count */}
            <h2>number{state.count}</h2>
            {/* 点击按钮派发INCRESE和DECRESE action */}
            <button onClick={() => dispatch({ type: 'INCRESE' })}> + 1</button>
            <button onClick={() => dispatch({ type: 'DECRESE' })}> - 1</button>
        </div>
    )
}
```

### 16.4 useCallBack

useCallback实际的目的是为了进行性能的优化。
如何进行性能的优化呢？

1. useCallback会返回一个**函数**的 memoized（记忆的） 值；
2. 在依赖不变的情况下，多次定义的时候，返回的值是相同的；

### 16.5 useMemo

useMemo返回的也是一个 memoized（记忆的） **值**；
在依赖不变的情况下，多次定义的时候，返回的值是相同的；

