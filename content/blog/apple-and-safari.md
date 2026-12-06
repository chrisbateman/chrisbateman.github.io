---
title: Apple and Safari
authors:
  - name: Chris
    slug: chrisb
date: 2015-07-08T03:38:29.000Z
metadata:
  id: 1627
  slug: apple-and-safari
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blog/?p=1627
  type: wordpressxml
  url: https://cbateman.com/blog/apple-and-safari/
  importHash: 8b0c9f68d451e41a
---
Last week, Nolan Lawson wrote [Safari is the New IE](http://nolanlawson.com/2015/06/30/safari-is-the-new-ie/) (and a [follow-up](http://nolanlawson.com/2015/07/05/safari-is-the-new-ie-2-revenge-of-the-linkbait/)), and it received quite a lot of attention. Nolan admitted that the title is linkbaity, and several folks have pointed out how the comparison doesn't really work. But the fact remains that the general sentiment resonates with web developers. Something about Safari just feels familiar.

Now, I want to be clear about a couple things. **First:** Safari is a great browser. For years it's been the leader in performance and battery life on mobile (and desktop too). A few years ago I made a silly HTML canvas app, and while iOS Safari could run it at 60fps, a contemporary Android device struggled to hit double digits.

**Second:** the people that make Safari are really terrific. They love the web and they want to make it — and Safari — great. They've probably had a discouraging week, and they don't deserve it.

The problem doesn't lie with the WebKit and Safari engineers; the problem lies with Apple. I think there are two primary issues.

## Communication

Apple prohibits WebKit/Safari devs from talking about their plans.

I've found that WebKit/Safari devs are very helpful and responsive when it comes to talking about what's happening in WebKit. And don't forget - WebKit is [open source](https://github.com/WebKit/webkit), so you can see exactly what's happening.

**However**, just because a feature is in WebKit, that doesn't mean it's available or enabled in Safari. Remember wondering if _WebGL_ would ever be enabled on iOS?

For a current example, consider _Web Notifications_ and the _Fullscreen API_. Both of these specifications have been available in desktop Safari for at least three years now. Will they ever come to iOS Safari? Are they being worked on, but just aren't ready yet? Are they even on the table? Should I plan on these things being dead forever to the cross-browser websites I build? Did a higher-up at Apple nix these native-encroaching featues?

We'll never know, because when you ask about future plans for something other than pure WebKit (and sometimes even then), the answer is always the same: "Sorry, Apple [doesn't](https://twitter.com/grorgwork/status/580472909673684992) [comment](https://twitter.com/hober/status/466367976204435456) on [future](https://twitter.com/xeenon/status/558668299781681152) [releases](https://twitter.com/ryosukeniwa/status/594218686166077440)."

I don't think this policy makes sense for the developer-facing features of a _web browser_, but Apple certainly doesn't care what I think. We can only hope that things change in the future. I'm hopeful:

<blockquote class="twitter-tweet" data-conversation="none" lang="en"><p lang="en" dir="ltr"><a href="https://twitter.com/batemanchris">@batemanchris</a> <a href="https://twitter.com/b_sted">@b_sted</a> Yes, we know that is needed. Stay tuned.</p>— Timothy Hatcher (@xeenon) <a href="https://twitter.com/xeenon/status/616253078036086784">July 1, 2015</a></blockquote>
<script async src="https://platform.twitter.com/widgets.js"></script>

## Resources

Apple doesn't devote enough resources to let Safari keep up with other browsers, nor to maintain good relations with web developers.

Everyone seems to agree that it's only natural for Apple to devote more resources to the native app ecosystem. Apple makes money off of native apps, and they also believe native apps allow for better user experiences (and they're right about that, in many cases). The pressure to improve native app development even filters down to WebKit developers.

<blockquote class="twitter-tweet" data-conversation="none" lang="en"><p lang="en" dir="ltr"><a href="https://twitter.com/jaffathecake">@jaffathecake</a> <a href="https://twitter.com/sgalineau">@sgalineau</a> The trouble is nobody file radars for that. Developers want Swift-Swift-Swift and Storyboards. Even your colleagues</p>— Benjamin Poulain (@awfulben) <a href="https://twitter.com/awfulben/status/613171575831920640">June 23, 2015</a></blockquote>

Safari has to do the best they can with what they have. Which is less than other browser makers have.

<blockquote class="twitter-tweet" lang="en"><p lang="en" dir="ltr"><a href="https://twitter.com/KingstonTime">@KingstonTime</a> <a href="https://twitter.com/sgalineau">@sgalineau</a> <a href="https://twitter.com/bahmutov">@bahmutov</a> <a href="https://twitter.com/nolanlawson">@nolanlawson</a> <a href="https://twitter.com/rcabanier">@rcabanier</a> that's because they have a lot more engineers and evangelists/dev-rel than Apple.</p>— R. Niwa (@ryosukeniwa) <a href="https://twitter.com/ryosukeniwa/status/617380169662107652">July 4, 2015</a></blockquote>

When resources are limited, you have to focus. And it's only natural that more focus lands on [the user](http://www.imore.com/safari-isnt-new-ie-its-user-centric-web) than on experimenting with new features or on developer outreach. Most of Safari's developer relations are done by the actual engineers. They managed to cobble together a [status page](https://www.webkit.org/status.html) for WebKit a few months ago - despite being really busy with their usual jobs (building Safari!).

On the bright side, they managed to hire a single evangelist just four months ago (I'm sure he's been having a great week too).

## Conclusion

Ultimately, the commotion over Nolan's articles demonstrates the alienation that web developers feel from Apple. This is what the sentiment of "being the new IE" is really about.

Internet Explorer today – like Safari – is lagging on the implementation of some of the shiniest web APIs. But we don't feel alienated from Microsoft like we used to, because they pulled off a massive turnaround in their [developer relations](http://blog.reybango.com/2015/05/14/measuring-success-in-developer-relations/). They talk to us about their plans and aspirations for IE, and that makes a huge difference.

I hope that Apple will give the WebKit/Safari teams the resources and the freedom they need. They deserve it. And Safari deserves to be great – not just for users, but for developers as well.
