import React from "react";
import "./pages.css";
import photographer from "./img/photographer.png";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const Home = () => {
    const portfolioRef = useRef(null);
const navigate =useNavigate();
    const scrollToPortfolio = () => {
      portfolioRef.current?.scrollIntoView({ behavior: "smooth" });
    };

  const navigatecontact=()=>{
    navigate("/contact")
  }
   const [gallery, setGallery] = useState([]);

   useEffect(() => {
     const fetchGallery = async () => {
       const data = await getDocs(collection(db, "gallery"));
       const items = data.docs.map((doc) => ({
         ...doc.data(),
         id: doc.id,
       }));
       setGallery(items);
     };

     fetchGallery();
   }, []);

   const currentYear = new Date().getFullYear();

   const recent = gallery.filter((item) => {
     const year = new Date(item.date).getFullYear();
     return year === currentYear;
   });

   const older = gallery.filter((item) => {
     const year = new Date(item.date).getFullYear();
     return year < currentYear;
   });
  return (
    <>
      <div className="herosection">
        <div className="herotext">
          <h1 style={{ fontSize: "50px" }}>Boundless Moment Photography</h1>
          <h2>"Capturing emotions, one frame at a time."</h2>
          <div className="herobtn">
            <button onClick={scrollToPortfolio}>View portfolio</button>
            <button onClick={navigatecontact}>Book a section</button>
          </div>
        </div>
      </div>
      <div className="services">
        <h2>
          <u>Services we offer</u>
        </h2>
        <p>
          At Boundless Moments Photography, we turn your special moments into
          lifelong memories. Whether it's an intimate portrait or a vibrant
          celebration, we bring creativity, passion, and professionalism to
          every frame.
        </p>
        <div className="serviceSection">
          <div className="ser">
            <h3>1. Wedding Photography</h3>
            <p>
              From intimate ceremonies to grand celebrations, we specialize in
              capturing the love, emotion, and elegance of your wedding day. Our
              candid and creative style ensures each frame tells your unique
              story - beautifully and timelessly.
            </p>
          </div>
          <div className="ser">
            <h3>2. Portrait Sessions</h3>
            <p>
              Whether it's individual portraits, couples, family sessions, or
              professional headshots, we create natural and expressive
              photographs that bring out the best in you. Our sessions are
              relaxed, personal, and tailored to your style.
            </p>
          </div>
          <div className="ser">
            <h3>3. Event Photography</h3>
            <p>
              We provide professional coverage for birthdays, anniversaries,
              private parties, and corporate events. Every smile, speech, and
              spontaneous moment is documented with precision so you can relive
              your event forever.
            </p>
          </div>
          <div className="ser">
            <h3>4. Travel & Landscape Photography</h3>
            <p>
              Explore Nepal and beyond through our lens. We capture breathtaking
              landscapes, cultural stories, and the essence of travel
              destinations — ideal for tourism boards, magazines, blogs, and
              personal collections.
            </p>
          </div>
          <div className="ser">
            <h3>5. Product & Branding Photography</h3>
            <p>
              We help businesses build their visual identity through crisp,
              compelling product photos and brand visuals. From food and fashion
              to handmade crafts, our shots are perfect for websites, catalogs,
              and social media.
            </p>
          </div>
          <div className="ser">
            <h3>6. Photo Editing & Retouching</h3>
            <p>
              Our post-processing services enhance your images with professional
              retouching, color correction, and artistic effects - all while
              keeping the original authenticity of each moment intact.
            </p>
          </div>
        </div>
      </div>
      <div className="team">
        <h2>
          <u>About Our Team</u>
        </h2>
        <div className="teams">
          <div className="teamcard">
            <div className="circle">
              <img
                src="https://media.licdn.com/dms/image/v2/D4D03AQG8tbOchR4e1A/profile-displayphoto-crop_800_800/B4DZhKY2v6G8AM-/0/1753594687178?e=1756944000&v=beta&t=aSIihe6Vd8zlNN2IrhSXSljWqe7T1umRcbie7oy79Us"
                alt=""
              />
            </div>
            <div className="teamdesp">
              <p>Markosh Prajapati</p>
              <p>
                <b>Main Photographer</b>
              </p>
            </div>
          </div>
          <div className="teamcard">
            <div className="circle">
              <img src={photographer} alt="" />
            </div>
            <div className="teamdesp">
              <p>Yunika Poudel</p>
              <p>
                <b>Event Photographer</b>
              </p>
            </div>
          </div>
          <div className="teamcard">
            <div className="circle">
              <img
                src="https://media.licdn.com/dms/image/v2/D4D03AQEZ_f69CeCM9Q/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1720593962169?e=1756944000&v=beta&t=R2sqKNHmE6TtN1O9roiHJ1nN656_YdNX2sYLqEGlGvY"
                alt=""
              />
            </div>
            <div className="teamdesp">
              <p>Rojina Tamang</p>
              <p>
                <b>Junior Photographer</b>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div ref={portfolioRef}>
        <div className="portfolio-container">
       
          <section className="portfolio-section">
            <h2>Recent Projects ({currentYear})</h2>
            {recent.length === 0 ? (
              <p>No projects for the current year yet.</p>
            ) : (
              <Swiper
                modules={[Navigation]}
                navigation
                spaceBetween={20}
                slidesPerView={3}
                breakpoints={{
                  320: { slidesPerView: 1 },
                  768: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                }}
              >
                {recent.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="portfolio-card">
                      <img src={item.imageUrl} alt={item.title} />
                      <p className="portfolio-caption">{item.title}</p>
                      <small>{new Date(item.date).toLocaleDateString()}</small>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </section>

          {/* Older Projects */}
          <section className="portfolio-section">
            <h2>Older Projects</h2>
            {older.length === 0 ? (
              <p>No older projects found.</p>
            ) : (
              <Swiper
                modules={[Navigation]}
                navigation
                spaceBetween={20}
                slidesPerView={3}
                breakpoints={{
                  320: { slidesPerView: 1 },
                  768: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                }}
              >
                {older.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="portfolio-card">
                      <img src={item.imageUrl} alt={item.title} />
                      <p className="portfolio-caption">{item.title}</p>
                      <small>{new Date(item.date).toLocaleDateString()}</small>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </section>
        </div>
      </div>
    </>
  );
};

export default Home;
