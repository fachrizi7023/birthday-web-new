"use client";

import { useEffect, useRef, useState } from "react";

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.2,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "active" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="container">

      {/* OPENING */}

      {!opened && (
        <section className="openingScreen">

          <div className="openingOverlay"></div>

          <div
            className="letterWrapper"
            onClick={() => setOpened(true)}
          >

            <div className="letter">

              <div className="letterTop"></div>

              <div className="letterBody">

                <div className="heart">
                  ❤
                </div>

              </div>

            </div>

          </div>

        </section>
      )}

      {/* WEBSITE */}

      <div
        className={`websiteContent ${
          opened ? "showWebsite" : ""
        }`}
      >

        {/* HERO */}

        <Reveal className="heroReveal">

          <section className="hero">

            <div className="overlay"></div>

            <div className="heroSplit">

              <div className="leftHero">

                <p className="topText">
                  SPECIAL DAY
                </p>

                <h1>
                  Happy <br />
                  Birthday
                </h1>

              </div>

              <div className="rightHero">

                <h2>
                  17<span>th</span>
                </h2>

              </div>

            </div>

          </section>

        </Reveal>

        {/* COLLAGE */}

        <Reveal>

          <section className="section">

            <div className="textBox">

              <h2>
                Every Moment <br />
                Feels Different
              </h2>

              <p>
                Some people come quietly into our lives,
                but somehow change the atmosphere around us.
              </p>

            </div>

            <div className="collage">

              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop"
                className="collage1"
                alt=""
              />

              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop"
                className="collage2"
                alt=""
              />

              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop"
                className="collage3"
                alt=""
              />

              <img
                src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1200&auto=format&fit=crop"
                className="collage4"
                alt=""
              />

              <img
                src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop"
                className="collage5"
                alt=""
              />

              <img
                src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1200&auto=format&fit=crop"
                className="collage6"
                alt=""
              />

              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
                className="collage7"
                alt=""
              />

            </div>

          </section>

        </Reveal>

        {/* SECTION 3 */}

        <Reveal>

          <section className="section">

            <div className="imageBox">

              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1600&auto=format&fit=crop"
                alt=""
              />

            </div>

            <div className="textBox">

              <h2>
                Smooth. <br />
                Cinematic. <br />
                Elegant.
              </h2>

              <p>
                Smooth cinematic scrolling with blur reveal
                animations inspired by modern storytelling websites.
              </p>

            </div>

          </section>

        </Reveal>

        {/* VIDEO */}

        <Reveal>

          <section className="videoSection">

            <h2>One More Thing</h2>

            <p>
              a little video made specially for you
            </p>

            <a
              href="LINK_GDRIVE_VIDEO"
              target="_blank"
              className="videoButton"
            >
              Watch Video
            </a>

          </section>

        </Reveal>

      </div>

    </main>
  );
}