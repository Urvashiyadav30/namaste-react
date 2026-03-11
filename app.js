
/**
 * ReactElement(Object) => HTML (Browser Understands)
 * 
 * While rendering object converts itself into html and put up in DOM
 * 
 * 
 * <div id="parent">
 *      <div id="child">
 *          <h1>im h1 tag></h1>
 *          <h2>im h2 tag></h2>
 *      </div>
 * </div>
 *
 * 
 */

const  parent = React.createElement(
    "div",
    {id: "parent"},
    [React.createElement(
        "div",
        {id: "child"},[
            React.createElement("h1",{},"I'm an h1 tag"), 
            React.createElement("h2",{},"I'm an h2 tag"), 
        ]),React.createElement(
        "div",
        {id: "child2"},[
            React.createElement("h1",{},"I'm an h1 tag"), 
            React.createElement("h2",{},"I'm an h2 tag"), 
        ])
    ]);


// const heading = React.createElement("h1",{id:"heading"},"hello world from react"); 

console.log(parent); //returns object

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);