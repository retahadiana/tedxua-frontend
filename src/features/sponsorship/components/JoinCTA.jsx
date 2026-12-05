import React, { useState } from 'react';
import tedxTitleImage from '@/assets/images/sponsorship/Group 1000004927.png';
import mushroomImage from '@/assets/images/sponsorship/Group 1000004926.png';
import fireflies8 from '@/assets/images/sponsorship/RIE_FIREFLIES 8.png';
import objectImage from '@/assets/images/sponsorship/Object.png';
import tolong21Image from '@/assets/images/sponsorship/Tolong 21.png';

export default function JoinCTA() {
    const [emailHovered, setEmailHovered] = useState(false);

    return (
        <section className="relative w-full z-20 pt-8 sm:pt-12 md:pt-16 lg:pt-20">
            <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-10 lg:px-16">
                {/* Row 1: "Join The" + TEDx Universitas Airlangga logo */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6 md:mb-8">
                    <div className="relative flex items-center">
                        {/* RIE_FIREFLIES 8 — absolut di samping kiri Join The */}
                        <img
                            src={fireflies8}
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none select-none absolute right-full mr-1.5 sm:mr-2.5 -top-3 sm:-top-5 md:-top-7 w-9 sm:w-14 md:w-20 lg:w-24 h-auto z-10"
                        />
                        <span className="font-essays font-semibold text-[#FEF8E0] text-[22px] sm:text-[34px] md:text-[44px] lg:text-[56px] xl:text-[60px] leading-none whitespace-nowrap">
                            Join The
                        </span>
                    </div>

                    <img
                        src={tedxTitleImage}
                        alt="TEDx Universitas Airlangga"
                        className="h-11 sm:h-16 md:h-24 lg:h-32 xl:h-[150px] w-auto max-w-[62%] sm:max-w-none object-contain pointer-events-none select-none -translate-y-1 sm:-translate-y-2 md:-translate-y-4 lg:-translate-y-6"
                    />
                </div>

                {/* Body text combined */}
                <p className="font-essays font-normal text-[#F6EBE7] text-[15px] sm:text-[20px] md:text-[26px] lg:text-[34px] xl:text-[40px] leading-relaxed md:leading-[1.4] text-center mb-10 sm:mb-14 md:mb-20 lg:mb-24 break-words">
                    Let&apos;s collaborate Sponsor or partner with TEDxUniversitasAirlangga by contacting us at{' '}
                    <a
                        href="mailto:financetedxunair@gmail.com"
                        className="inline-block break-all sm:break-words transition-all"
                        style={{
                            background: emailHovered ? 'none' : 'linear-gradient(to right, #680202ff 0%, #FF2B06 70%)',
                            WebkitBackgroundClip: emailHovered ? 'border-box' : 'text',
                            WebkitTextFillColor: emailHovered ? 'initial' : 'transparent',
                            color: emailHovered ? '#F6EBE7' : '#FF2B06',
                            textDecoration: emailHovered ? 'underline' : 'none',
                        }}
                        onMouseEnter={() => setEmailHovered(true)}
                        onMouseLeave={() => setEmailHovered(false)}
                    >
                        financetedxunair@gmail.com
                    </a>
                </p>
            </div>

            {/* Object Decoration (Pojok Kiri Bawah) */}
            <img
                src={objectImage}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute left-0 bottom-[10%] sm:bottom-[14%] md:bottom-[18%] lg:bottom-[240px] w-12 sm:w-20 md:w-28 lg:w-36 h-auto -z-10"
            />

            {/* Tolong 21 Decoration (Pojok Kanan Bawah) */}
            <img
                src={tolong21Image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-0 bottom-[10%] sm:bottom-[14%] md:bottom-[18%] lg:bottom-[280px] w-24 sm:w-40 md:w-56 lg:w-80 xl:w-[400px] h-auto z-10"
            />

            {/* Mushroom / grass decoration — negative bottom margin menarik footer ke atas menimpa gambar ini */}
            <div className="relative w-full mt-2 mb-[-18%] sm:mb-[-16%] md:mb-[-15%] lg:mb-[-17%] -z-10">
                <img
                    src={mushroomImage}
                    alt=""
                    aria-hidden="true"
                    className="w-full block pointer-events-none select-none"
                    style={{
                        WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
                        maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
                    }}
                />
            </div>
        </section>
    );
}
