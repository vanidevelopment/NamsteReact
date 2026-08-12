import React from "react";
import ReactDOM from "react-dom/client";

const heading = React.createElement(
    "h1",
    { id: "heading", xyz: "abc" },
    "Hello React"
);

console.log(heading); //this is object - react element

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

// if nested structure/sibilings/childrens is lengthy createelement is not good option so JSX came
// ReactElement(Object) => HTML(Browser Understands)

//JSX: overcome create element issue

//<div id="root">test</div> inside root div will be replaced by whatever we pass inside root.render; react have control over this root and will be replaced not append

// element above root / below root --> stays the same; react working only in id root

// library - react can be applied to portion of the page;
// framework - which comes too many things
