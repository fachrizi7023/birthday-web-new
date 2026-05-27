"use client";

import { useEffect, useRef, useState } from "react";

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      {
        threshold: 0.15,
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

      {/* OPENING LETTER */}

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

                <p>click to open</p>

                <h1>FOR FIZHAH</h1>

              </div>

            </div>

          </div>

        </section>
      )}

      {/* WEBSITE CONTENT */}

      <div
        className={`websiteContent ${
          opened ? "showWebsite" : ""
        }`}
      >

        {/* HERO */}

        <section className="hero">

          <div className="overlay"></div>

          <div className="heroContent">

            <p className="topText">
              A CINEMATIC EXPERIENCE
            </p>

            <h1>
              FOR <br />
              FIZHAH
            </h1>

            <p className="bottomText">
              scroll slowly ↓
            </p>

          </div>

        </section>

        {/* SECTION 1 */}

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

            <div className="imageBox">

              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1400&auto=format&fit=crop"
                alt=""
              />

            </div>

          </section>

        </Reveal>

        {/* SECTION 2 */}

        <Reveal className="delay-1">

          <section className="section reverse">

            <div className="imageBox">

              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1400&auto=format&fit=crop"
                alt=""
              />

            </div>

            <div className="textBox">

              <h2>
                Not Just <br />
                Another Story
              </h2>

              <p>
                Smooth cinematic scrolling with blur reveal
                animations inspired by modern storytelling websites.
              </p>

            </div>

          </section>

        </Reveal>

        {/* FULL IMAGE */}

        <Reveal className="delay-2">

          <section className="fullImage">

            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1600&auto=format&fit=crop"
              alt=""
            />

            <div className="darkOverlay"></div>

            <div className="centerText">

              <h2>
                Smooth. <br />
                Cinematic. <br />
                Elegant.
              </h2>

            </div>

          </section>

        </Reveal>

        {/* END */}

        <Reveal className="delay-3">

          <section className="endSection">

            <h2>THE END</h2>

            <p>
              made with next.js cinematic scrolling
            </p>

          </section>

        </Reveal>

      </div>

    </main>
  );
}