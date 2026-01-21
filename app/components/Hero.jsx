"use client"

import { useRef } from "react"
import Button from "./Button"
import Section from "./Section"
import {BackgroundCircles, BottomLine, Gradient} from "./design/Hero"
import { ScrollParallax } from "react-just-parallax"
import CompanyLogos from "./CompanyLogos"

const Hero = () => {
    const parallaxref = useRef(null);
    return (
        <Section 
            className="pt-[12rem] -mt-[5.25rem]"
            crosses
            crossesOffset="lg:translate-y-[6.5rem]"
            customPadding
            id="hero"
        >
            <div className="container relative" ref={parallaxref}>
                <div className="relative z-1 max-w-[62rem] mx-auto text-center mb-[4rem] md:mb-20 lg:mb-[6rem]">
                    <h1 className="h1 mb-6">
                        Өсөлттэй Даланзадгад хот – Шинэ Эхлэл &nbsp;
                        <span className="inline-block relative uppercase">
                            smart city <img src="/curve.png" className="absolute top-full left-0 w-full xl:-mt-2"/>
                        </span>
                    </h1>
                    <p className="body-1 max-w-3xl mx-auto mb-6 text-n-2 lg:mb-8">
                        Хиймэл оюунд суурилсан зөвлөгөө, мэдээлэл болон шийдлийг Даланзадгад хотын иргэдэд хүргэнэ.
                    </p>
                    <Button href="#" white>
                        AI-тэй ярилцах
                    </Button>
                </div>
                <div className="relative max-w-[23rem] mx-auto md:max-w-5xl xl:mb-24">
                    <div className="relative z-1 p-0.5 rounded-2xl bg-gradient-conic">
                        <div className="relative bg-n-8 rounded-[1rem]">
                            <div className="h-[1.4rem] bg-n-10 rounded-t-[0.9rem]" />
                            <div className="h-[7rem] md:h-[15rem] rounded-b-[0.9rem] overflow-hidden">
                                <img src="/hero.png" className="w-full -translate-y-[48%]" width={1024} height={600}/>
                                <ScrollParallax isAbsolutelyPositioned>
                                    <ul></ul>
                                </ScrollParallax>
                            </div>
                        </div>
                    </div>
                    <div className="absolute -top-[100%] md:-top-[110%] lg:-top-[130%] xl:-top-[140%]">
                        <img src="/gradient.png" className="absolute z-0 -top-[90%] opacity-25" width={1440}/>
                        <img src="/hero-bg.png" className="w-full z-10 opacity-40" width={1440}/>
                    </div>
                    <BackgroundCircles/>
                </div>
                <CompanyLogos className="hidden relative z-10 mt-20 lg:block"/>
            </div>
        </Section>
    )
}

export default Hero
