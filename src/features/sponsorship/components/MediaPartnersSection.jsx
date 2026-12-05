import React from 'react';
import { motion } from 'framer-motion';
import titleImage from '@/assets/images/sponsorship/Group 1000004929.png';
import mascotImage from '@/assets/images/sponsorship/Group 1000004920.png';
import fireflies6 from '@/assets/images/sponsorship/RIE_FIREFLIES 6.png';
import akarImage from '@/assets/images/sponsorship/Group 1000004928.png';
import tolong7Image from '@/assets/images/sponsorship/Tolong 7.png';
import tolong16Image from '@/assets/images/sponsorship/Tolong 16.png';

const FRAME_ASSET = 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482395/Group_1000004942.png';

const MEDIA_PARTNER_ROWS = [
    {
        src: 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482397/Frame_1000004202.png',
        alt: 'BEM FTEIC, BEM FH, BEM FISIP UNAIR, TRANS 7, GAK',
        className: 'w-[96%] max-w-[900px]',
    },
    {
        src: 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482396/Frame_1000004206.png',
        alt: 'Amgala Foundation, YouthGrowth Ventures, SRE ITS, AIESEC, Olimnesia',
        className: 'w-[92%] max-w-[860px]',
    },
    {
        src: 'https://res.cloudinary.com/a6uhs66q/image/upload/v1796482396/Frame_1000004207.png',
        alt: 'Klik 100.3 FM, Marketeers',
        className: 'w-[64%] max-w-[600px]',
    },
];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

function MediaPartnerTitle() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="relative z-20 w-full flex justify-center pt-16 sm:pt-20 md:pt-28"
        >
            <div className="relative inline-block w-[62%] sm:w-[54%] md:w-[48%] lg:w-[46%] max-w-[560px]">
                {/* Mascot — proporsional di pojok kiri atas agar tidak menabrak title di semua device */}
                <img
                    src={mascotImage}
                    alt="Media Partner mascot"
                    className="absolute w-[72%] sm:w-[70%] md:w-[68%] -top-[46%] sm:-top-[48%] md:-top-[50%] -left-[30%] sm:-left-[32%] md:-left-[34%] z-10 pointer-events-none select-none"
                />

                <img
                    src={fireflies6}
                    alt=""
                    aria-hidden="true"
                    className="absolute w-[20%] sm:w-[18%] md:w-[18%] top-[46%] -right-[22%] sm:-right-[26%] md:-right-[30%] z-10 pointer-events-none select-none"
                />

                {/* Judul sebagai gambar asset */}
                <img
                    src={titleImage}
                    alt="Media Partner"
                    className="relative z-20 block w-full h-auto pointer-events-none select-none"
                />
            </div>
        </motion.div>
    );
}

function MediaPartnersFrame() {
    return (
        <div className="relative w-full flex flex-col items-center mt-6 sm:mt-8 md:mt-10 lg:mt-12">
            {/* Tolong 16 Decoration (Di Tengah, Belakang Akar) */}
            <img
                src={tolong16Image}
                alt=""
                aria-hidden="true"
                className="absolute w-[120%] md:w-[1200px] lg:w-[1500px] left-[60%] top-0 -translate-x-1/2 -translate-y-1/3 -z-10 pointer-events-none select-none"
            />

            {/* Akar image (absolute di belakang title & bagian atas frame) */}
            <img
                src={akarImage}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-20 sm:-top-32 md:-top-48 lg:-top-64 left-1/2 -translate-x-1/2 z-0 w-[95%] sm:w-[88%] md:w-[82%] max-w-[960px]"
            />

            {/* Frame + Logo Rows */}
            <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                className="relative z-20 w-full max-w-[340px] sm:max-w-[540px] md:max-w-[720px] lg:max-w-[940px] xl:max-w-[1060px]"
            >
                <img
                    src={FRAME_ASSET}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-auto block pointer-events-none select-none"
                />

                <div className="absolute inset-0 flex flex-col items-center justify-center px-[7%] py-[6%] gap-2 sm:gap-3 md:gap-4 lg:gap-5">
                    {MEDIA_PARTNER_ROWS.map((row) => (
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
        </div>
    );
}

export default function MediaPartnersSection() {
    return (
        <section className="relative z-10 flex w-full flex-col items-center justify-center px-4 sm:px-6 md:px-10 pt-14 pb-16 sm:pb-20 md:pt-24 md:pb-24 lg:pt-32 lg:pb-32 overflow-hidden">
            {/* Tolong 7 Decoration (Pojok Kiri Section) */}
            <img
                src={tolong7Image}
                alt=""
                aria-hidden="true"
                className="absolute left-0 top-0 z-0 w-[18%] sm:w-[15%] md:w-[160px] lg:w-[200px] pointer-events-none select-none"
            />

            <div className="relative flex w-full flex-col items-center">
                <MediaPartnerTitle />
                <MediaPartnersFrame />
            </div>
        </section>
    );
}
