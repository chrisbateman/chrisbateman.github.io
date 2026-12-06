import 'tsx/esm';
import path from 'node:path';
import fs from 'node:fs';
import { RenderPlugin } from '@11ty/eleventy';
import { feedPlugin } from '@11ty/eleventy-plugin-rss';
import pluginNavigation from '@11ty/eleventy-navigation';
import { renderToStaticMarkup } from 'react-dom/server';
import pluginFilters from './src/filters.js';

export const config = {
    dir: {
        input: 'content',
        includes: '../src',
    },
};

export default async function (eleventyConfig) {
    eleventyConfig.addExtension('11ty.jsx', {
        key: '11ty.js',
        compile() {
            return async function (data) {
                let content = await this.defaultRenderer(data);
                return renderToStaticMarkup(content);
            };
        },
    });
    eleventyConfig.addTemplateFormats('11ty.jsx');

    eleventyConfig.addPlugin(RenderPlugin);
    eleventyConfig.addPlugin(pluginFilters);
    eleventyConfig.addPlugin(pluginNavigation);

    eleventyConfig.addShortcode('currentYear', () => new Date().getFullYear());

    eleventyConfig.addBundle('css', {
        toFileDirectory: 'dist',
        bundleHtmlContentFromSelector: 'style',
    });

    eleventyConfig.addBundle('js', {
        toFileDirectory: 'dist',
        bundleHtmlContentFromSelector: 'script',
    });

    eleventyConfig.addTransform('doctype', function (content) {
        if (/^\s*<html(?:\s|>)/i.test(content)) {
            return `<!doctype html>\n${content}`;
        }
        return content;
    });

    eleventyConfig.addPassthroughCopy({
        assets: 'assets',
        'assets/favicon.ico': 'favicon.ico',
        'css/base.css': 'css/base.css',
        'content/blog/uploads/': 'assets/blog/',
        'content-static/': '.',
    });

    eleventyConfig.setServerOptions({
        onRequest: {
            '/*.mp3': function ({ url }) {
                const filePath = path.join('_site', url.pathname);
                if (fs.existsSync(filePath)) {
                    return {
                        status: 200,
                        headers: {
                            'Content-Type': 'audio/mpeg',
                        },
                        body: fs.readFileSync(filePath),
                    };
                }
            },
        },
    });

    eleventyConfig.addWatchTarget('css/**/*.css');

    let feedConfig = {
        templateData: {
            eleventyNavigation: {
                key: 'Feed',
                order: 4,
            },
        },
        collection: {
            name: 'posts',
            limit: 10,
        },
        metadata: {
            language: 'en',
            title: 'Chris Bateman',
            subtitle:
                'Chris Bateman is a software engineer living in Utah. This is where he used to write about JavaScript, the Web, etc.',
            base: 'https://cbateman.com/',
            author: {
                name: 'Chris Bateman',
            },
        },
    };

    eleventyConfig.addPlugin(feedPlugin, {
        ...feedConfig,
        type: 'atom',
        outputPath: '/blog/feed/atom.xml',
    });

    eleventyConfig.addPlugin(feedPlugin, {
        ...feedConfig,
        type: 'rss',
        outputPath: '/blog/feed/feed.xml',
    });
}
