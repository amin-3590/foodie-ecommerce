'use client'

import Image from "next/image";
import Link from "next/link";
import heroImage from '../../../public/images/hero-bg.jpg'
import { usePathname } from "next/navigation";
import { useContext } from "react";
import authContext from "@/context/AuthContext";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function Header() {

    const pathName = usePathname()
    const { user } = useContext(authContext)
    const cart = useSelector((state: RootState) => state.shoppingCart.cart)

    return (
        <>
            {pathName.startsWith('/auth') ? (
                ''
            ) : (
                <div className={pathName === '/' ? '' : 'sub_page'}>
                    <div className="hero_area">
                        <div className="bg-box">
                            <Image priority src={heroImage} alt="heroImage" />
                        </div>
                        <header className="header_section">
                            <div className="container">
                                <nav className="navbar navbar-expand-lg custom_nav-container">
                                    <Link className="navbar-brand" href="/">
                                        <span>
                                            Foodie
                                        </span>
                                    </Link>

                                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                                        aria-expanded="false" aria-label="Toggle navigation">
                                        <span className="navbar-toggler-icon"></span>
                                    </button>

                                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                                        <ul className="navbar-nav mx-auto">
                                            <li className={pathName === '/' ? 'nav-item active' : 'nav-item'}>
                                                <Link className="nav-link" href="/">صفحه اصلی</Link>
                                            </li>
                                            <li className={pathName === '/menu' ? 'nav-item active' : 'nav-item'}>
                                                <Link className="nav-link" href="/menu">منو</Link>
                                            </li>
                                            <li className={pathName === '/about' ? 'nav-item active' : 'nav-item'}>
                                                <Link className="nav-link" href="/about">درباره ما</Link>
                                            </li>
                                            <li className={pathName === '/contact' ? 'nav-item active' : 'nav-item'}>
                                                <Link className="nav-link" href="/contact">تماس باما</Link>
                                            </li>
                                        </ul>
                                        <div className="user_option">
                                            <Link className="cart_link position-relative" href="/cart">
                                                <i className="bi bi-cart-fill text-white fs-5"></i>
                                                <span className="position-absolute top-0 translate-middle badge rounded-pill">
                                                    {cart.length}
                                                </span>
                                            </Link>
                                            {user ? (
                                                <Link href="/profile" className="btn-auth">
                                                    پروفایل
                                                </Link>
                                            ) : (
                                                <Link href="/auth/login" className="btn-auth">
                                                    ورود
                                                </Link>
                                            )}

                                        </div>
                                    </div>
                                </nav>
                            </div>
                        </header>
                        {pathName === '/' && <section className="slider_section" data-bs-ride="carousel">
                            <div id="customCarousel1" className="carousel slide">
                                <div className="carousel-inner">
                                    <div className="carousel-item active">
                                        <div className="container">
                                            <div className="row">
                                                <div className="col-md-7 col-lg-6">
                                                    <div className="detail-box">
                                                        <h2 className="mb-3 fw-bold text-warning">
                                                            لورم ایپسوم متن ساختگی
                                                        </h2>
                                                        <p>
                                                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
                                                            از
                                                            طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و
                                                            سطرآنچنان که
                                                            لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف
                                                            بهبود
                                                            ابزارهای کاربردی می باشد.
                                                        </p>
                                                        <div className="btn-box">
                                                            <Link href="/cart" className="btn1">
                                                                سفارش
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="carousel-item">
                                        <div className="container">
                                            <div className="row">
                                                <div className="col-md-7 col-lg-6">
                                                    <div className="detail-box">
                                                        <h2 className="mb-3 fw-bold text-warning">
                                                            لورم ایپسوم متن ساختگی
                                                        </h2>
                                                        <p>
                                                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
                                                            از
                                                            طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و
                                                            سطرآنچنان که
                                                            لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف
                                                            بهبود
                                                            ابزارهای کاربردی می باشد.
                                                        </p>
                                                        <div className="btn-box">
                                                            <Link href="/cart" className="btn1">
                                                                سفارش
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="carousel-item">
                                        <div className="container">
                                            <div className="row">
                                                <div className="col-md-7 col-lg-6">
                                                    <div className="detail-box">
                                                        <h2 className="mb-3 fw-bold text-warning">
                                                            لورم ایپسوم متن ساختگی
                                                        </h2>
                                                        <p>
                                                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
                                                            از
                                                            طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و
                                                            سطرآنچنان که
                                                            لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف
                                                            بهبود
                                                            ابزارهای کاربردی می باشد.
                                                        </p>
                                                        <div className="btn-box">
                                                            <Link href="/cart" className="btn1">
                                                                سفارش
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="container">
                                    <div className="carousel-indicators">
                                        <button type="button" data-bs-target="#customCarousel1" data-bs-slide-to="0" className="active"></button>
                                        <button type="button" data-bs-target="#customCarousel1" data-bs-slide-to="1"></button>
                                        <button type="button" data-bs-target="#customCarousel1" data-bs-slide-to="2"></button>
                                    </div>
                                </div>
                            </div>

                        </section>}
                    </div>
                </div >
            )
            }

        </>


    );
}