# How to Edit This Portfolio

## Contact info

Edit:

```txt
src/data/profile.js
```

Change:

```js
email
discordUser
discordInvite
roblox
```

Current contact info:

```txt
Discord: dumdumsmart
Email: abj404040@gmail.com
Roblox: https://www.roblox.com/users/522553861/profile
```

## Videos / project showcases

Edit:

```txt
src/data/projects.js
```

For a YouTube video, use the video ID only.

Example:

```js
{
  id: "Lf4T1-Oeoqs",
  title: "Movement System",
  category: "Scripting",
  featured: false,
  badge: "Second Best Video",
  description: "A polished Roblox movement system...",
  tags: ["Movement", "Controls", "Luau"]
}
```

## Reviews

Edit:

```txt
src/data/reviews.js
```

Add a new review like this:

```js
{
  name: "Client Name",
  project: "Movement System",
  stars: 5,
  text: "Review text goes here.",
}
```

## Pricing

Edit:

```txt
src/components/Quote.jsx
```

Current pricing text:

```txt
$10-$20 per hour, or a base project price can be agreed before work starts.
Always open to negotiations.
```

## Deploying

Upload the project files to GitHub, then redeploy on Vercel.

Vercel settings:

```txt
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
Root Directory: leave blank
```


## Credits / attribution

To add a clickable credit under a project video, edit `src/data/projects.js` and add:

```js
credit: "Animations by seekxchrist",
creditUrl: "https://discord.gg/ZcGD8ruB6a",
```

The credit will show under the project description and open the Discord server in a new tab.
