import React from 'react';

export let data = {
    layout: 'layouts/base.njk',
    isPost: true,
};

export default function Post({ title, tags, content, page, collections }) {
    return (
        <article>
            <header>
                <h1>
                    <a href={page.url}>{title}</a>
                </h1>
                <time dateTime={page.date.toISOString()}>
                    {page.date.toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                    })}
                </time>
            </header>
            <div dangerouslySetInnerHTML={{ __html: content }} />

            <div className="article-cta">
                <a href="https://twitter.com/batemanchris">
                    Tell me what you think: @batemanchris
                </a>
            </div>
        </article>
    );
}
