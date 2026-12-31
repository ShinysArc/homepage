
# My personal homepage

I needed a homepage for my projects portfolio, so here it is.  
https://www.stephanegelibert.com/


## Stack

- [Next.js](https://nextjs.org/) - A React framework with hybrid static & server rendering, and route pre-fetching, etc.
- [Chakra UI](https://chakra-ui.com/) - A simple, modular and accessible component library for React
- [Framer Motion](https://www.framer.com/motion/) - An animation library for React

## Project structure

```
$PROJECT_ROOT
│   # Page files
├── pages
│   # React component files
├── components
│   # Non-react modules
├── lib
│   # Static files for images and documents
└── public
```

## Nix

```
nix build
PORT=3000 ./result/bin/homepage
```

`nix develop` opens a shell with Node.js and Chromium. When running as a systemd service, set `CacheDirectory=homepage` so optimized images are cached in `/var/cache/homepage`.

## Credits

Followed this tutorial by Takuya Matsuyama: https://www.youtube.com/watch?v=bSMZgXzC9AA  
His website: https://www.craftz.dog  
His GitHub page: https://github.com/craftzdog

