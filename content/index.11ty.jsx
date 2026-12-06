import React from 'react';

export const data = {
    layout: 'layouts/base.njk',
};

const numberOfLatestPostsToShow = 5;

export default function Index({ collections, page }) {
    let posts = collections.posts ?? [];
    let postsCount = posts.length;
    let latestPosts = posts.slice(-numberOfLatestPostsToShow).reverse();
    let morePosts = postsCount - numberOfLatestPostsToShow;

    return (
        <>
            <ul className="post-index">
                {latestPosts.map((post) => {
                    let excerpt =
                        post.content
                            ?.replace(/<[^>]+>/g, '')
                            .slice(0, 350)
                            .trim() ?? '';

                    excerpt += '...';

                    return (
                        <li>
                            <strong>
                                <a href={post.url}>{post.data.title}</a>
                            </strong>
                            <time dateTime={post.date.toISOString()}>
                                {post.date.toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric',
                                })}
                            </time>
                            <p dangerouslySetInnerHTML={{ __html: excerpt }} />
                        </li>
                    );
                })}
            </ul>

            {morePosts > 0 && (
                <a className="next" href="/blog/archive">
                    More posts in the archive »
                </a>
            )}
        </>
    );
}
