'use client'

import Image from "next/image";
import aboutImg from '../../public/images/about-img.png'
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function About() {

    const pathName = usePathname()

    return (
        <section className={pathName === '/about' ? 'about_section layout_padding bg-white' : 'about_section layout_padding'}>
            <div className="container">

                <div className="row">
                    <div className="col-md-6 ">
                        <div className="img-box">
                            <Image src={aboutImg} width={445} height={608} priority alt="about-img" />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className={pathName === '/about' ? "detail-box text-black" : 'detail-box'}>
                            <div className="heading_container">
                                <h2>
                                    لورم ایپسوم متن
                                </h2>
                            </div>
                            <p>
                                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
                                چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی
                                تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در
                                شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها
                                شناخت
                            </p>
                            <Link href='/about' className={pathName === '/about' ? "d-none" : ''}>
                                مشاهده بیشتر
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}