---
title: Font-Face Awesomeness
authors:
  - name: Chris
    slug: chrisb
date: 2011-07-21T03:16:41.000Z
metadata:
  id: 14
  slug: font-face-awesomeness
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blogtest/?p=14
  type: wordpressxml
  url: https://cbateman.com/blog/font-face-awesomeness/
  importHash: d328d3e9a9607d1d
---
I still see [Cufon](http://cufon.shoqolate.com/generate/) used pretty frequently (which surprises me), and even worse, there must be people still trying to use [sIFR](http://www.mikeindustries.com/blog/sifr), because they [tweeted this](http://twitter.com/#!/sifr/status/85044106488848385) a couple weeks ago:

> To whomever is still reading this, it's 2011. Have a look at @typekit or @fontdeck or the likes, sIFR has gone unsupported for years.

Fortunately, we now have [@font-face](https://developer.mozilla.org/en/css/@font-face) to put almost any font on a web page. There are two basic ways to accomplish this: 1. Serve your own font files from your own server, or 2. Use a service like [TypeKit](http://typekit.com) or [Google Web Fonts](http://www.google.com/webfonts).

Typekit has gotten pretty popular, but I've been pretty skeptical about those kind of services - why not just buy the fonts you need and serve them yourself? You don't have to pay recurring costs, you don't have to worry about exceeding pageview limits, you don't have to worry about the service going down, and you can use as many fonts on as many sites as you like.

When I built this site, I included five embedded fonts (mostly variants of one typeface). I was feeling pretty good about it until I took a look at the 'Net' tab in Firebug. My five fonts were about 90KB spread across five HTTP requests. Not fantastic - especially for mobile devices and other slow connections. And this is where Typekit and Google have come up with something that _might_ be worth paying for.

A neat CSS trick is that you can embed files right within the style sheet wherever you have a url property, like this:

```css
background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIA...);
```

You can do this with fonts as well - which means that I can encode all five of my fonts and stick them into one style sheet - removing five HTTP requests. Awesome!

But unfortunately, it's a bit more complicated than that.

If you want your fonts to work in most browsers and in older versions of iOS, you need to include four different types of font files ([like so](http://www.fontspring.com/blog/the-new-bulletproof-font-face-syntax)), and the browser will download the first compatible font file. If I include all four versions encoded into in a single style sheet - I'm going to quadruple the size of the style sheet. Less HTTP requests, but much more data. Bummer.

What Typekit and Google Web Fonts do is dynamically send each browser _only_ the compatible file type for that browser. Pretty cool. No matter how many fonts you have, they're downloaded in a single, optimized style sheet.

It would be interesting to try to set up something like this, but as far as I know, there's no straightforward way to determine font compatibility in JavaScript (though I'm sure you could hack up something) - so you'd have to check the user agent. And that doesn't sound like _tons_ of fun.

On the bright side, [WOFF](http://en.wikipedia.org/wiki/Woff) is gaining widespread [support](http://caniuse.com/woff): IE9+, FF 3.6+, Chrome, Safari 5.1+, Opera 11.1+, and iOS 5+. So if you can do with supporting just those browsers - encode your WOFF files into a single style sheet and rock on.

Also, note that Typekit definitely has other benefits besides performance - it's just that most of them aren't particularly valuable to me.
