import express from "express";
import bodyParser from "body-parser";
import ejs from "ejs";
import _ from "lodash";

const app=express();
const port=3000;

const homeStartingContent = "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos."
const aboutContent="Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos."
const contactContent="Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos."

app.set('view engine','ejs');

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"));

let posts=[];

app.get("/", (req, res)=>{
    res.render("home.ejs", {startingContent: homeStartingContent, posts: posts });
});

app.get("/about",(req, res)=>{
    res.render("about.ejs", {aboutPara: aboutContent});
});

app.get("/contact",(req, res)=>{
    res.render("contact.ejs", {contactPara: contactContent});
});

app.get("/compose", (req, res)=>{
    res.render("compose.ejs")
});

app.get("/posts/:postName", (req, res)=>{
    const requestedTitle=_.lowerCase(req.params.postName);
    posts.forEach(post => {
        const storedTitle=_.lowerCase(post.postTitle);

        if (requestedTitle===storedTitle) {
            res.render("post.ejs", {title:post.postTitle, content:post.postContent});
            
        }
    });
});

app.post("/compose", (req, res)=>{
    const post={
        postTitle: req.body.postTitle,
        postContent: req.body.postContent
    };
    posts.push(post);
    res.redirect("/");
});

app.listen(port, function(){
    console.log(`Server started running on port ${port}`);
});