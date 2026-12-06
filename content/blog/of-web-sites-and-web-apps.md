---
title: Of Web Sites and Web Apps
authors:
  - name: Chris
    slug: chrisb
date: 2012-04-16T12:59:05.000Z
metadata:
  id: 443
  slug: of-web-sites-and-web-apps
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blog/?p=443
  type: wordpressxml
  url: https://cbateman.com/blog/of-web-sites-and-web-apps/
  importHash: 5fd7b7ac2ccd787c
---
The web was supposed to work like this:

You start with carefully and semantically marked-up content. Everybody can consume this: search engines, screen readers, feature phones, text browsers, etc.

Next you layer on the styles. They don't need to look the same in every browser; you can add cool stuff for newer browsers, and the older ones will never know what they're missing.

Finally you add some [JavaScript](http://en.wikipedia.org/wiki/Unobtrusive_JavaScript) for rich functionality and engaging interactions.

[![Layers of a peanut m&m](/assets/blog/2012/m-m.jpg)](http://www.alistapart.com/articles/understandingprogressiveenhancement/)

This strategy has been guiding our web development practices for quite a while now. [Progressive enhancement](http://www.alistapart.com/articles/understandingprogressiveenhancement/) for the win, right?

Maybe. Something new has been growing the past few years.

## Web Apps and Client-side MVC

The difference between a web app and a web site might not be obvious to the average user, but to a web developer, it's huge. Web apps are definitely in the minority, but they're growing rapidly, and we now have more JavaScript MVC frameworks [out](http://documentcloud.github.com/backbone/) [there](http://emberjs.com/) [than](http://knockoutjs.com/) [you](http://javascriptmvc.com/) [could](http://yuilibrary.com/yui/docs/app/) [possibly](http://angularjs.org) [shake](http://sammyjs.org/) [a](http://sproutcore.com/) [stick](http://batmanjs.org/) [at](http://spinejs.com/).

A new application framework called Meteor was recently released, and the first of their [core principles](http://docs.meteor.com/) neatly sums up what makes a web app different from a web site:

> _Data on the Wire_. Don't send HTML over the network. Send data and let the client decide how to render it.

There's something pretty compelling about about this kind of approach. It makes richer interactions possible, and if you're building a sophisticated application it might be the only way to stay scalable.  But it's a decidedly far cry from progressive enhancement.

## What to Do

As usual, there's never one right answer for every situation. You'll need to think about who your audience is, how they'll best accomplish their goals, and where you want to go with it. If you want to build the cutting-edge new hotness, an app will be perfect. If you want a site that works on as [many devices](http://blog.responsivenews.co.uk/post/20004971477/v1-0) as possible, progressive enhancement is probably a better [approach](http://blog.responsivenews.co.uk/post/18948466399/cutting-the-mustard).

In any case, front-end development continues to [evolve](http://rmurphey.com/blog/2012/04/12/a-baseline-for-front-end-developers/) as more coding moves from the back-end to the front. Keeping up with it all is tough, so your best bet is to get out there and start building some COOL STUFF.
