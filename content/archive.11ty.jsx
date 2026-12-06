import React from 'react';

export const data = {
    layout: 'layouts/base.njk',
    permalink: '/blog/archive/',
    eleventyNavigation: {
        key: 'Archive2',
        order: 1,
    },
};

export default function Archive({ collections }) {
    let posts = (collections.posts ?? [])
        .filter((post) => post.data.metadata?.postType !== 'page')
        .slice()
        .sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );
    let postsByYear = new Map();

    for (let post of posts) {
        let year = new Date(post.date).getUTCFullYear();
        let yearPosts = postsByYear.get(year) ?? [];
        yearPosts.push(post);
        postsByYear.set(year, yearPosts);
    }

    return (
        <>
            <h1 className="heading-1">Archive</h1>
            {Array.from(postsByYear, ([year, yearPosts]) => (
                <React.Fragment key={year}>
                    <h2 className="heading-2">{year}</h2>
                    <ul className="archive-list">
                        {yearPosts.map((post) => (
                            <li key={post.url}>
                                {/* <a href={new URL(post.url, 'https://cbateman.com').href}> */}
                                <a href={post.url}>
                                    {post.data.title || post.url}
                                </a>
                            </li>
                        ))}
                    </ul>
                </React.Fragment>
            ))}
        </>
    );
}
