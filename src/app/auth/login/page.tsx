'use client'
import LoginForm from "@/components/auth/LoginForm";
import LoginFormOtp from "@/components/auth/LoginFormOtp";
import { useState } from "react";

export default function LoginPage() {

    const [page, setPage] = useState(1)

    return (
        <section className="vh-100 d-flex align-items-center justify-content-center login-bg">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="card shadow-lg border-0 rounded-4">
                            <div className="card-body p-4">
                                <h4 className="text-center mb-4 fw-bold text-primary">
                                    ورود به حساب کاربری
                                </h4>
                                {page === 1 && <LoginForm setPage={setPage} />}
                                {page === 2 && <LoginFormOtp />}
                            </div>
                        </div>
                        <p className="text-center text-white-30 mt-3">
                            با ورود شما شرایط استفاده را می‌پذیرید
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
