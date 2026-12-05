import React from 'react';
import { motion } from 'framer-motion';
import rootImage from '@/assets/images/sponsorship/image.png';
import light1 from '@/assets/images/sponsorship/Ellipse 1.png';
import light2 from '@/assets/images/sponsorship/Tolong 16.png';
import light3 from '@/assets/images/sponsorship/Ellipse 4.png';

const FRAME_ASSET = 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482396/Group_1000004940.png';

const DECOR_ASSETS = {
    rootLeft: 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482396/Tolong_22.png',
    rootRight: 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482397/Tolong_23.png',
};

const SPONSOR_ROWS = [
    {
        src: 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482396/Pupuk_Indonesia_1.png',
        alt: 'Pupuk Indonesia Holding Company',
        className: 'w-[48%] sm:w-[44%] md:w-[40%] lg:w-[38%] max-w-[440px]',
    },
    {
        src: 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482396/Frame_1000004201.png',
        alt: 'PLN, Petrokimia Gresik, Pelindo, BTN, Unilever',
        className: 'w-[92%] max-w-[920px]',
    },
    {
        src: 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482396/Frame_1000004200.png',
        alt: 'Rexona, Cleo, DNA Production, Ayam Buah Bibir, The Capital',
        className: 'w-[92%] max-w-[920px]',
    },
    {
        src: 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482396/Frame_1000004199.png',
        alt: "Euterria, Closeup, Ethnic'a",
        className: 'w-[70%] sm:w-[68%] md:w-[66%] max-w-[700px]',
    },
    {
        src: 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482395/Frame_1000004198.png',
        alt: 'Ekspresin, Yup, GT, Surabaya Card',
        className: 'w-[74%] sm:w-[72%] md:w-[70%] max-w-[740px]',
    },
];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export default function SponsorsSection() {
    return (
        <section className="relative w-full flex flex-col items-center justify-start pt-10 pb-16 px-4 sm:px-6 md:pt-20 md:pb-24 md:px-10 lg:pt-28 lg:pb-32 z-10 overflow-hidden">
            {/* Top Root Silhouette */}
            <div
                className="absolute -top-6 sm:-top-12 md:-top-32 lg:-top-48 left-0 w-full h-[115%] pointer-events-none z-0 opacity-90"
                style={{
                    backgroundImage: `url(${rootImage})`,
                    backgroundSize: '100% auto',
                    backgroundPosition: 'center top',
                    backgroundRepeat: 'no-repeat',
                }}
            />

            {/* Ambient Background Lights & Warm Glows */}
            <div className="absolute top-10 md:top-20 left-1/2 -translate-x-1/2 w-[320px] h-[180px] sm:w-[540px] sm:h-[260px] md:w-[820px] md:h-[360px] lg:w-[1100px] lg:h-[420px] bg-[#985A27]/45 rounded-full blur-[70px] md:blur-[100px] pointer-events-none z-0" />
            <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -rotate-12 w-[300px] h-[160px] sm:w-[560px] sm:h-[240px] md:w-[840px] md:h-[340px] lg:w-[1100px] lg:h-[400px] bg-[#F6EBE7]/15 rounded-full blur-[80px] md:blur-[100px] pointer-events-none z-0" />

            <img
                src={light1}
                alt=""
                aria-hidden="true"
                className="absolute top-[30%] left-0 w-full h-auto pointer-events-none z-0 opacity-75"
            />
            <img
                src={light2}
                alt=""
                aria-hidden="true"
                className="absolute -top-4 left-1/2 -translate-x-1/2 w-[75%] sm:w-[65%] md:w-[55%] max-w-none opacity-65 mix-blend-screen pointer-events-none z-10"
            />
            <img
                src={light3}
                alt=""
                aria-hidden="true"
                className="absolute top-[38%] left-0 w-full h-auto pointer-events-none z-0 opacity-75"
            />

            {/* Left & Right Page-Edge Roots */}
            <img
                src={DECOR_ASSETS.rootRight}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute left-0 bottom-[26%] sm:bottom-[28%] md:bottom-[30%] lg:bottom-[32%] w-20 sm:w-28 md:w-40 lg:w-56 xl:w-64 h-auto z-30 opacity-90"
            />
            <img
                src={DECOR_ASSETS.rootLeft}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-0 bottom-[6%] sm:bottom-[8%] md:bottom-[10%] lg:bottom-[12%] w-20 sm:w-28 md:w-40 lg:w-56 xl:w-64 h-auto z-30 opacity-90"
            />

            {/* Section Title: SPONSORS */}
            <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                className="relative z-20 mt-4 mb-8 sm:mt-8 sm:mb-10 md:mt-12 md:mb-14 lg:mt-14 lg:mb-16 font-swung text-[#FEF8E0] text-center uppercase select-none leading-[0.88] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
            >
                <span className="text-[92px] sm:text-[128px] md:text-[160px] lg:text-[200px] xl:text-[240px] inline-block align-baseline">
                    S
                </span>
                <span className="text-[60px] sm:text-[84px] md:text-[106px] lg:text-[132px] xl:text-[156px] inline-block align-baseline">
                    PONSORS
                </span>
            </motion.h2>

            {/* Sponsors Card Wrapper with Decorative Branches */}
            <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                className="relative z-20 w-full max-w-[380px] sm:max-w-[600px] md:max-w-[820px] lg:max-w-[1120px] xl:max-w-[1280px]"
            >
                {/* Frame Asset + 5 Sponsor Rows */}
                <img
                    src={FRAME_ASSET}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-auto block pointer-events-none select-none"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-[11%] py-[10%] gap-1.5 sm:gap-2.5 md:gap-3.5 lg:gap-4">
                    {SPONSOR_ROWS.map((row) => (
                        <div key={row.alt} className="w-full flex items-center justify-center">
                            <img
                                src={row.src}
                                alt={row.alt}
                                loading="lazy"
                                className={`${row.className} h-auto object-contain select-none`}
                            />
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
