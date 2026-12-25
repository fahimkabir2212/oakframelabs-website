---
title: Why Is My Website Slow? Core Web Vitals Explained and How to Fix Them
slug: why-is-my-website-slow-core-web-vitals
summary: A slow website loses visitors, sales and search visibility. This guide explains Google’s Core Web Vitals in plain language, shows you how to measure your site, and lists the fixes that make the biggest difference.
topic: Web development
imageAlt: A laptop with a web page streaming forward as blue light trails under a glowing speedometer, beside the title Why is my website slow?
seoTitle: Why Is My Website Slow? Core Web Vitals and How to Fix Them
seoDescription: Learn what LCP, INP and CLS mean, the target scores Google uses, how to test your site for free, and the practical fixes that make a slow website fast.
---

You open your own website on your phone and wait. And wait. If it feels slow to you, it feels slower to a customer who has never heard of you and has three competitors one tap away.

Speed is not just about patience. It affects how many visitors stay, how many buy, and how visible your site is in search. The good news is that most slow sites have a handful of common causes, and they can be fixed.

## What are Core Web Vitals?

Core Web Vitals are three measurements Google uses to judge the real-world experience of a web page. They are measured from actual visitors using the Chrome browser, and Google looks at the 75th percentile, which means three out of four visits should meet the target.

### 1. Largest Contentful Paint (LCP): how fast does the main content appear?

LCP measures how long it takes for the biggest visible element, usually a hero image, banner or headline, to show up.

- **Good:** 2.5 seconds or less
- **Needs improvement:** 2.5 to 4 seconds
- **Poor:** more than 4 seconds

### 2. Interaction to Next Paint (INP): how quickly does the page respond?

INP measures the delay between a visitor’s action, such as tapping a button or opening a menu, and the page visibly responding. It replaced an older metric, First Input Delay, in March 2024.

- **Good:** 200 milliseconds or less
- **Needs improvement:** 200 to 500 milliseconds
- **Poor:** more than 500 milliseconds

### 3. Cumulative Layout Shift (CLS): does the page jump around?

CLS measures unexpected movement of content while the page loads, like a button that moves just as you go to tap it because an image or ad loaded above it.

- **Good:** 0.1 or less
- **Needs improvement:** 0.1 to 0.25
- **Poor:** more than 0.25

## How to test your website for free

- **PageSpeed Insights** (from Google): enter your URL to see both real-user data (when your site has enough traffic) and a lab test with specific suggestions.
- **Google Search Console:** the Core Web Vitals report shows which groups of pages pass or fail across your whole site.
- **Lighthouse** in Chrome’s developer tools: a detailed lab audit you can run on any page.

Test your most important pages, such as your home page, key service or product pages, and checkout, and always check the mobile results. Mobile is where most sites struggle.

## The most common causes of a slow site, and the fixes

### Huge images

This is the number one cause. A photo straight from a camera or stock site can be several megabytes.

**Fix:** resize images to the size they are actually displayed, compress them, and use modern formats such as WebP or AVIF. Lazy-load images below the fold, but never lazy-load the main hero image, because that delays LCP.

### Too much JavaScript

Sliders, chat widgets, tracking pixels, heavy themes and page builders all add scripts that the browser must download and run. This hurts INP the most.

**Fix:** remove what you do not use, defer non-essential scripts so they load after the main content, and question every third-party tag. Each one should earn its place.

### Slow hosting and no caching

Cheap shared hosting and pages built from scratch on every visit make the server slow to respond before anything else can happen.

**Fix:** use quality hosting close to your audience, turn on page caching, and serve your site through a content delivery network (CDN) so visitors load files from a nearby location.

### Web fonts

Several font families in many weights can delay text from appearing.

**Fix:** limit fonts to one or two families and the weights you actually use, host them yourself where possible, and use font-display settings so text shows immediately.

### Layout shifts from missing sizes

Images, videos, embeds and ads without reserved space push content around as they load.

**Fix:** always set width and height (or an aspect ratio) on images and embeds, and reserve space for banners and ads.

### Bloated plugins and themes

Many content management sites run dozens of plugins, each adding code to every page.

**Fix:** audit plugins, remove overlaps, and replace heavy multipurpose themes with lean ones.

## Does speed really affect SEO?

Yes, but with nuance. Core Web Vitals are part of Google’s page experience signals. Great content still matters most, and a fast page will not outrank a far more relevant one. But between similar pages, speed can tip the balance, and it strongly affects what happens after the click: whether visitors stay, read and convert.

## When a quick fix is not enough

Some sites are slow because of how they were built: an overloaded page builder, a theme that loads everything on every page, or an app that does too much work in the visitor’s browser. In those cases, compressing images only helps so much. A rebuild with a lighter, modern stack can turn a site that scores poorly into one that passes comfortably, and makes it cheaper to maintain.

## Frequently asked questions

**What is a good page load time?**

Aim for your main content to appear in under 2.5 seconds on a typical mobile connection, which is Google’s “good” threshold for LCP.

**Why does my site score well on desktop but badly on mobile?**

Phones have slower processors and often slower connections, so heavy images and scripts hurt much more. Always optimise for mobile first.

**Will a CDN make my site faster?**

Usually, especially for visitors far from your server. It works best combined with caching and optimised images.

**How often should I check my site speed?**

After every significant change, and at least monthly using Search Console.

## The bottom line

A slow website is rarely a mystery. It is usually oversized images, too many scripts, weak hosting or a heavy theme. Measure with free tools, fix the biggest problems first, and keep checking as your site grows.

If your site fails Core Web Vitals and you are not sure why, the Oakframe Labs team can audit it and tell you exactly what is slowing it down.
