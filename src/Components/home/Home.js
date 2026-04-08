import React from 'react';
import "./home.css";
import Data from './Data';
import ProfileImage from './ProfileImage';


const Home = () => {
    return (
        <section className="home section" id="home">
            <div className="home_container container grid">
                <div className="home_content">
                    <ProfileImage />
                    <Data />
                </div>
            </div>
        </section>
    )
}

export default Home
