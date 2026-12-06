import React from 'react';

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <section>
                <h1>Projects, Apps, Demos</h1>
                <ul>
                    <li>
                        <a href="http://chrisbateman.github.io/impetus/">
                            Impetus.js
                        </a>
                    </li>
                    <li>
                        <a href="/demos/AudioTrackr/">Audio Trackr</a>
                    </li>
                    <li>
                        <a href="https://experiments.withgoogle.com/chrome/head-coupled-3d-transforms">
                            Head-Coupled 3D Transforms (Chrome Experiment)
                        </a>
                    </li>
                    <li>
                        <a href="/apps/brightlights/">Bright Lights</a>
                    </li>
                    <li>
                        <a href="/blog/a-simple-web-app-for-toddlers/">
                            Color Swap
                        </a>
                    </li>
                </ul>
            </section>
            <section>
                <h1>Articles</h1>
                <ul>
                    <li>
                        <a href="/articles/great-artists-steal">
                            Great Artists Steal
                        </a>
                    </li>
                    <li>
                        <a href="/articles/usability/">Usability Testing</a>
                    </li>
                    <li>
                        <a href="/articles/musical-self-plagiarism/">
                            Musical Self-Plagiarism
                        </a>
                    </li>
                </ul>
            </section>
            <section>
                <h1>Etc</h1>
                <ul>
                    <li>
                        <a href="/blog/archive/">Blog Archive</a>
                    </li>
                    <li>
                        <a href="/quotes/">Quotes</a>
                    </li>
                    <li>
                        <a href="/blog/feed/feed.xml">Subscribe – RSS</a>
                    </li>
                    <li>
                        <a href="/blog/feed/atom.xml">Subscribe – Atom</a>
                    </li>
                </ul>
            </section>
        </aside>
    );
}
