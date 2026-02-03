import React from "react";
import s from "./ProfileOnePager.module.css";

// Usage example (somewhere in App.jsx):
// <ProfileOnePager
//   firstName="Heru"
//   major="CompSci"
//   homeTown="New York City"
//   webDevYears={9}
//   softwareDevYears={4}
//   favoriteRestaurantName="Abe Japanese Restaurant"
//   favoriteRestaurantUrl="https://example.com"
//   logo={<YourLogoSvg />}
//   portraitSrc={portraitImg}
//   favoritePlaceImageSrc={nycImg}
// />

export default function ProfileOnePager({
                                            firstName = "Heru",
                                            major = "CompSci",
                                            homeTown = "New York City",
                                            webDevYears = 9,
                                            softwareDevYears = 4,
                                            favoriteRestaurantName = "Abe Japanese Restaurant",
                                            favoriteRestaurantUrl = "#",
                                            logo = null,
                                            portraitSrc,
                                            favoritePlaceImageSrc,
                                            reasonWhy
                                        }) {
    return (
        <section className={s.card}>
            {/* Top banner */}
            <header className={s.banner}>
                <div className={s.bannerInner}>
                    <div className={s.brand}>
                        <div className={s.logoWrap} aria-hidden="true">
                            {logo ? (
                                logo
                            ) : (
                                <div className={s.logoPlaceholder} />
                            )}
                        </div>
                    </div>

                    {
                        portraitSrc &&
                        <div className={s.portraitWrap}>
                            {portraitSrc }
                        </div>
                    }
                </div>
                <div className={s.rule} />
            </header>

            {/* Middle info grid */}
            <div className={s.info}>
                <div className={s.infoGrid}>
                    {/* Left column */}
                    <div className={s.leftCol}>
                        <InfoBlock label="First Name" value={firstName} />
                        <InfoBlock label="My Major" value={major} />
                        <InfoBlock label="Home Town" value={homeTown} />
                    </div>

                    <div className={s.vDivider} aria-hidden="true" />

                    {/* Right column */}
                    <div className={s.rightCol}>
                        <div className={s.sectionTitle}>Web Dev Experience</div>

                        <ul className={s.bullets}>
                            <li>{webDevYears} years experience</li>
                            <li>Professional experience</li>
                            <li>Building functional prototypes</li>
                        </ul>

                        <div className={s.spacer} />

                        <div className={s.sectionTitle}>Software Dev Experience</div>

                        <ul className={s.bullets}>
                            <li>{softwareDevYears} years experience</li>
                            <li>Mobile App Development</li>
                        </ul>

                        <div className={s.spacer} />

                        <div className={s.sectionTitle}>Favorite Restaurant</div>
                        <ul className={s.bullets}>
                            <a className={s.link} href={favoriteRestaurantUrl} target="_blank" rel="noreferrer">
                                {favoriteRestaurantName}

                                    <span className={s.external} aria-hidden="true">↗</span>
                            </a>
                        </ul>
                    </div>
                </div>

                <div className={s.rule} />
            </div>
            {
                reasonWhy && (
                    <div>
                        {reasonWhy }
                    </div>
                )
            }


            {/* Favorite place */}
            <div className={s.favoritePlace}>

                    <div className={s.favoritePlaceTitle}>Favorite Place</div>


                {
                    favoritePlaceImageSrc &&
                    <div className={s.photoFrame}>
                        {favoritePlaceImageSrc}
                    </div>
                }
            </div>
        </section>
    );
}

function InfoBlock({ label, value }) {
    return (
        <div className={s.infoBlock}>
            <div className={s.label}>{label}</div>
            <div className={s.value}>{value}</div>
        </div>
    );
}
