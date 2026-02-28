require('dotenv').config()

const express =require('express');
const app=express();
const port=process.env.PORT;
const githubData={
  "login": "Stormdealer",
  "id": 249918964,
  "node_id": "U_kgDODuV19A",
  "avatar_url": "https://avatars.githubusercontent.com/u/249918964?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Stormdealer",
  "html_url": "https://github.com/Stormdealer",
  "followers_url": "https://api.github.com/users/Stormdealer/followers",
  "following_url": "https://api.github.com/users/Stormdealer/following{/other_user}",
  "gists_url": "https://api.github.com/users/Stormdealer/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Stormdealer/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Stormdealer/subscriptions",
  "organizations_url": "https://api.github.com/users/Stormdealer/orgs",
  "repos_url": "https://api.github.com/users/Stormdealer/repos",
  "events_url": "https://api.github.com/users/Stormdealer/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Stormdealer/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Mohit Gupta",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 1,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2025-12-16T09:50:03Z",
  "updated_at": "2026-02-28T11:37:05Z"
}
app.get('/',(req,res)=>{
    res.send('Hello world')
})

app.get('/twitter',(req,res)=>{
    res.send('Mohitdotcom')
});
app.get('/login',(req,res)=>{
    res.send('<h1> please login at chai aur code</h1>');
});
app.get('/github',(req,res)=>{
    res.json(githubData);
})
app.listen(port,()=>{
    console.log(`example app listening on port${port}`);
});